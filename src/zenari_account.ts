// Zenari account: one login for web, desktop and Android.
// Auth runs on Firebase (identitytoolkit REST) so it works from the Tauri
// webview on every platform without an SDK bundle or authorized-domain tricks.
// The profile document lives in the same Firestore the website uses, so an
// account created on zenari.web.app signs in here unchanged.

const FIREBASE_API_KEY = "AIzaSyBsvPRQZevK-fFho7cPopfmmIKB57Egh58";
const PROJECT_ID = "o-and-d-studio";
const SESSION_KEY = "zenari_account_session_v1";

const AUTH_BASE = "https://identitytoolkit.googleapis.com/v1/accounts";
const TOKEN_URL = "https://securetoken.googleapis.com/v1/token";
const FS_DOC = (uid: string) =>
  `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/profiles/${uid}`;

interface ZenariSession {
  localId: string;
  idToken: string;
  refreshToken: string;
  email: string;
  expiresAt: number;
}

interface ZenariProfile {
  first?: string;
  last?: string;
  username?: string;
  phone?: string;
  email?: string;
  method?: string;
}

function loadSession(): ZenariSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    const parsed = raw ? (JSON.parse(raw) as ZenariSession) : null;
    return parsed && parsed.localId && parsed.refreshToken ? parsed : null;
  } catch {
    return null;
  }
}

function persistSession(next: ZenariSession | null): void {
  session = next;
  try {
    if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
  }
}

let session: ZenariSession | null = loadSession();
let signupMode = false;
let busy = false;
let notice: { kind: "error" | "info"; text: string } | null = null;
let profile: ZenariProfile | null = null;
let profileLoaded = false;
let verifyingEmailSent = false;

function authPost(op: string, body: Record<string, unknown>): Promise<any> {
  return fetch(`${AUTH_BASE}:${op}?key=${FIREBASE_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then(async (res) => {
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const code = data?.error?.message ?? "";
      const err = new Error(humanAuthError(code)) as Error & { authCode?: string };
      err.authCode = code;
      throw err;
    }
    return data;
  });
}

export function humanAuthError(raw: string): string {
  const code = String(raw).split(":")[0].trim();
  switch (code) {
    case "EMAIL_EXISTS": return "That email already has a Zenari account. Try signing in instead.";
    case "EMAIL_NOT_FOUND":
    case "INVALID_LOGIN_CREDENTIALS":
    case "INVALID_PASSWORD": return "That email and password don't match an account.";
    case "WEAK_PASSWORD": return "Passwords need at least 6 characters.";
    case "TOO_MANY_ATTEMPTS_TRY_LATER": return "Too many tries just now. Wait a little, then retry.";
    case "USER_DISABLED": return "This account has been disabled.";
    case "INVALID_EMAIL": return "That email address doesn't look right.";
    case "NETWORK_REQUEST_FAILED": return "Couldn't reach the account service. Check your connection.";
    default: return code ? `Sign-in failed (${code}).` : "Sign-in failed. Try again in a moment.";
  }
}

async function ensureToken(): Promise<string | null> {
  if (!session) return null;
  if (session.idToken && Date.now() < session.expiresAt - 60_000) return session.idToken;
  try {
    const res = await fetch(`${TOKEN_URL}?key=${FIREBASE_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grant_type: "refresh_token", refresh_token: session.refreshToken }),
    });
    const data = await res.json();
    if (!res.ok) {
      persistSession(null);
      return null;
    }
    const next: ZenariSession = {
      localId: data.user_id,
      idToken: data.id_token,
      refreshToken: data.refresh_token,
      email: data.email ?? session.email,
      expiresAt: Date.now() + Number(data.expires_in ?? 3600) * 1000,
    };
    persistSession(next);
    return next.idToken;
  } catch {
    return session.idToken || null;
  }
}

export async function getZenariIdToken(): Promise<string | null> {
  return ensureToken();
}

export function getZenariSession(): Readonly<ZenariSession> | null {
  return session;
}

function fsFieldsOf(profile: ZenariProfile): Record<string, { stringValue: string }> {
  const out: Record<string, { stringValue: string }> = {};
  for (const [key, value] of Object.entries(profile)) {
    out[key] = { stringValue: String(value ?? "") };
  }
  return out;
}

function fsParseProfile(doc: any): ZenariProfile {
  const fields = doc?.fields ?? {};
  const read = (key: string) => (fields[key]?.stringValue ?? "").toString();
  return {
    first: read("first"),
    last: read("last"),
    username: read("username"),
    phone: read("phone"),
    email: read("email"),
    method: read("method"),
  };
}

async function fetchProfile(): Promise<void> {
  profileLoaded = false;
  profile = null;
  const token = await ensureToken();
  if (!token || !session) return;
  try {
    const res = await fetch(FS_DOC(session.localId), { headers: { Authorization: `Bearer ${token}` } });
    if (res.status === 404) {
      profileLoaded = true;
      return;
    }
    const data = await res.json();
    if (!res.ok) throw new Error("profile read failed");
    profile = fsParseProfile(data);
    profileLoaded = true;
  } catch {
    profileLoaded = true;
  }
}

async function saveProfileFields(fields: { first?: string; username?: string; phone?: string }): Promise<void> {
  const token = await ensureToken();
  if (!token || !session) throw new Error("Not signed in.");
  const merged: ZenariProfile = {
    first: fields.first ?? profile?.first ?? "",
    last: profile?.last ?? "",
    username: fields.username ?? profile?.username ?? "",
    phone: fields.phone ?? profile?.phone ?? "",
    email: session.email,
    method: profile?.method || "password",
  };
  const res = await fetch(FS_DOC(session.localId), {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ fields: fsFieldsOf(merged) }),
  });
  if (!res.ok) throw new Error("Saving your profile didn't go through. Try again.");
  profile = merged;
  profileLoaded = true;
}

function bindSession(auth: any): void {
  persistSession({
    localId: auth.localId,
    idToken: auth.idToken,
    refreshToken: auth.refreshToken,
    email: auth.email,
    expiresAt: Date.now() + Number(auth.expiresIn ?? 3600) * 1000,
  });
}

async function submitAccountForm(): Promise<void> {
  const emailEl = document.querySelector<HTMLInputElement>("#zenari-account-email");
  const passEl = document.querySelector<HTMLInputElement>("#zenari-account-password");
  const nameEl = document.querySelector<HTMLInputElement>("#zenari-account-name");
  const email = (emailEl?.value ?? "").trim();
  const password = passEl?.value ?? "";
  const name = (nameEl?.value ?? "").trim();
  if (!email || !password) {
    notice = { kind: "error", text: "Enter your email and a password first." };
    rerenderRoot();
    return;
  }
  if (signupMode && password.length < 6) {
    notice = { kind: "error", text: "Passwords need at least 6 characters." };
    rerenderRoot();
    return;
  }
  busy = true;
  notice = null;
  rerenderRoot();
  try {
    if (signupMode) {
      const created = await authPost("signUp", { email, password, returnSecureToken: true });
      bindSession(created);
      if (name) {
        profile = { first: name.split(/\s+/)[0] ?? "", last: name.split(/\s+/).slice(1).join(" "), email, method: "password" };
        await saveProfileFields({}).catch(() => {});
      }
      try {
        await authPost("sendOobCode", { requestType: "VERIFY_EMAIL", idToken: session?.idToken ?? "" });
        verifyingEmailSent = true;
      } catch {
      }
      notice = verifyingEmailSent
        ? { kind: "info", text: "Account created. Check your inbox for a confirmation link, then continue using Zenari as usual." }
        : { kind: "info", text: "Account created." };
    } else {
      const auth = await authPost("signInWithPassword", { email, password, returnSecureToken: true });
      bindSession(auth);
      await fetchProfile();
      notice = null;
    }
    busy = false;
    rerenderRoot();
  } catch (err: any) {
    busy = false;
    notice = { kind: "error", text: err?.message ?? "Something went wrong. Try again." };
    rerenderRoot();
  }
}

async function submitProfileForm(): Promise<void> {
  const firstEl = document.querySelector<HTMLInputElement>("#zenari-profile-first");
  const userEl = document.querySelector<HTMLInputElement>("#zenari-profile-username");
  const phoneEl = document.querySelector<HTMLInputElement>("#zenari-profile-phone");
  busy = true;
  notice = null;
  rerenderRoot();
  try {
    await saveProfileFields({
      first: (firstEl?.value ?? "").trim(),
      username: (userEl?.value ?? "").trim(),
      phone: (phoneEl?.value ?? "").trim(),
    });
    busy = false;
    notice = { kind: "info", text: "Profile saved. This is the same profile the website shows." };
    rerenderRoot();
  } catch (err: any) {
    busy = false;
    notice = { kind: "error", text: err?.message ?? "Saving didn't go through. Try again." };
    rerenderRoot();
  }
}

async function signOutZenari(): Promise<void> {
  persistSession(null);
  profile = null;
  profileLoaded = false;
  notice = { kind: "info", text: "Signed out." };
  rerenderRoot();
}

function rerenderRoot(): void {
  const root = document.getElementById("zenari-account-root");
  if (root) root.innerHTML = accountBodyHtml();
  void wireAccountRoot();
}

function esc(value: string): string {
  const el = document.createElement("div");
  el.textContent = value ?? "";
  return el.innerHTML;
}

function accountBodyHtml(): string {
  if (!session) {
    const toggle = signupMode ? "Sign in instead" : "New here? Create an account";
    return `
      <div class="appearance-section">
        <div class="appearance-row-head">
          <div>
            <div class="appearance-title">One account everywhere</div>
            <div class="appearance-sub">Sign in once and your Zenari setup follows you across the website, desktop and Android. Accounts made on zenari.web.app work here too.</div>
          </div>
        </div>
        <form id="zenari-account-form" autocomplete="on">
          ${signupMode ? `
          <label class="setting-row" for="zenari-account-name">
            <span class="setting-label">Display name</span>
            <input id="zenari-account-name" class="modal-input" type="text" placeholder="Osman" autocomplete="name" />
          </label>` : ""}
          <label class="setting-row" for="zenari-account-email">
            <span class="setting-label">Email</span>
            <input id="zenari-account-email" class="modal-input" type="email" placeholder="you@example.com" autocomplete="email" required />
          </label>
          <label class="setting-row" for="zenari-account-password">
            <span class="setting-label">Password</span>
            <input id="zenari-account-password" class="modal-input" type="password" placeholder="${signupMode ? "At least 6 characters" : "Your password"}" autocomplete="${signupMode ? "new-password" : "current-password"}" required />
          </label>
          <div style="display:flex;align-items:center;gap:10px;padding:10px 0 2px;">
            <button id="zenari-account-submit" class="btn primary" type="submit" ${busy ? "disabled" : ""}>${busy ? "Working…" : signupMode ? "Create account" : "Sign in"}</button>
            <button id="zenari-mode-toggle" class="btn" type="button">${toggle}</button>
          </div>
        </form>
        <div class="modal-hint" style="margin-top:8px;">Google sign-in inside the app arrives in the next update; the website already supports it.</div>
      </div>
      ${notice ? `<div class="update-error-box" role="alert" style="${notice.kind === "info" ? "border-color:var(--wx-ok,#8fe0c3);color:inherit;" : ""}">${esc(notice.text)}</div>` : ""}
    `;
  }
  const verifiedNote = verifyingEmailSent
    ? `<div class="appearance-sub" style="margin-top:6px;">A confirmation link was sent to ${esc(session.email)}. Open it once to finish verifying; Zenari keeps working meanwhile.</div>`
    : "";
  const prof = profile ?? {};
  if (!profileLoaded) {
    return `<div class="appearance-section"><div class="appearance-title">Loading your account…</div></div>`;
  }
  return `
    <div class="appearance-section">
      <div class="appearance-row-head">
        <div>
          <div class="appearance-title">${esc(prof.first || session.email.split("@")[0] || "You")}</div>
          <div class="appearance-sub">${esc(session.email)} · signed in on this device</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button id="zenari-sign-out" class="btn" type="button">Sign out</button>
        </div>
      </div>
      ${verifiedNote}
      <form id="zenari-profile-form">
        <label class="setting-row" for="zenari-profile-first">
          <span class="setting-label">Name</span>
          <input id="zenari-profile-first" class="modal-input" type="text" value="${esc(prof.first ?? "")}" placeholder="Your name" />
        </label>
        <label class="setting-row" for="zenari-profile-username">
          <span class="setting-label">Username</span>
          <input id="zenari-profile-username" class="modal-input" type="text" value="${esc(prof.username ?? "")}" placeholder="e.g. osman" />
        </label>
        <label class="setting-row" for="zenari-profile-phone">
          <span class="setting-label">Phone</span>
          <input id="zenari-profile-phone" class="modal-input" type="text" value="${esc(prof.phone ?? "")}" placeholder="e.g. +880 1630 825110" />
        </label>
        <div style="padding:10px 0 2px;">
          <button id="zenari-profile-save" class="btn primary" type="submit" ${busy ? "disabled" : ""}>${busy ? "Saving…" : "Save profile"}</button>
        </div>
      </form>
      <div class="modal-hint" style="margin-top:8px;">This is the same account that signs in on zenari.web.app. Your synced data setup comes with the next update.</div>
    </div>
    ${notice ? `<div class="update-error-box" role="alert" style="${notice.kind === "info" ? "border-color:var(--wx-ok,#8fe0c3);color:inherit;" : ""}">${esc(notice.text)}</div>` : ""}
  `;
}

async function wireAccountRoot(): Promise<void> {
  if (!session || !profileLoaded) return;
  // nothing async needed here today; kept for future sync hooks
}

export function renderZenariAccountTab(): string {
  return `<div id="zenari-account-root">${accountBodyHtml()}</div>`;
}

// Restore an existing session quietly at startup.
void (async () => {
  if (!session) return;
  await ensureToken();
  if (!session) return;
  await fetchProfile();
  rerenderRoot();
})();

document.addEventListener("submit", (ev) => {
  const form = ev.target as HTMLFormElement;
  if (!form || !(form instanceof HTMLFormElement)) return;
  if (form.id === "zenari-account-form") {
    ev.preventDefault();
    void submitAccountForm();
  } else if (form.id === "zenari-profile-form") {
    ev.preventDefault();
    void submitProfileForm();
  }
}, true);

document.addEventListener("click", (ev) => {
  const target = ev.target as HTMLElement | null;
  if (!target) return;
  if (target.closest("#zenari-mode-toggle")) {
    ev.preventDefault();
    signupMode = !signupMode;
    notice = null;
    rerenderRoot();
    const emailEl = document.querySelector<HTMLInputElement>("#zenari-account-email");
    if (emailEl) emailEl.focus();
  } else if (target.closest("#zenari-sign-out")) {
    ev.preventDefault();
    void signOutZenari();
  }
}, true);
