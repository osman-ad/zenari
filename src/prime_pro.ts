import { invoke } from "@tauri-apps/api/core";
import type { ManagerSnapshot } from "./types";

// ---------------------------------------------------------------------------
// Zenari v0.9.14 Pro Suite:
//  1. BYOK API Studio (Direct Gemini / OpenAI / DeepSeek / OpenRouter / Groq / Custom + Continue Chat)
//  2. First-Launch Onboarding Wizard & Help/FAQ
//  3. Privacy & Security Trust Center
//  4. In-App Bug Report & Feature Request (GitHub Issue + Copy Diagnostics)
// ---------------------------------------------------------------------------

export type PrimeProModalKind = "byok" | "guide" | "security" | "bug" | null;

export interface ByokPreset {
  id: string;
  name: string;
  protocol: "openai" | "gemini";
  baseUrl: string;
  defaultModel: string;
  models: string[];
  hint: string;
  freeTier?: boolean;
}

export const BYOK_PRESETS: ByokPreset[] = [
  {
    id: "gemini",
    name: "Google Gemini",
    protocol: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com",
    defaultModel: "gemini-2.5-flash",
    models: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash"],
    hint: "Free API key from aistudio.google.com",
    freeTier: true,
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    protocol: "openai",
    baseUrl: "https://openrouter.ai/api/v1",
    defaultModel: "google/gemini-2.5-flash",
    models: [
      "google/gemini-2.5-flash",
      "anthropic/claude-3.7-sonnet",
      "openai/gpt-4o-mini",
      "deepseek/deepseek-chat-v3-0324:free",
      "meta-llama/llama-3.3-70b-instruct:free",
    ],
    hint: "200+ free & paid models with 1 key",
    freeTier: true,
  },
  {
    id: "groq",
    name: "Groq",
    protocol: "openai",
    baseUrl: "https://api.groq.com/openai/v1",
    defaultModel: "llama-3.3-70b-versatile",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "deepseek-r1-distill-llama-70b"],
    hint: "Ultra-fast free API tier (console.groq.com)",
    freeTier: true,
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    protocol: "openai",
    baseUrl: "https://api.deepseek.com/v1",
    defaultModel: "deepseek-chat",
    models: ["deepseek-chat", "deepseek-reasoner"],
    hint: "Official DeepSeek API (platform.deepseek.com)",
  },
  {
    id: "openai",
    name: "OpenAI",
    protocol: "openai",
    baseUrl: "https://api.openai.com/v1",
    defaultModel: "gpt-4o-mini",
    models: ["gpt-4o-mini", "gpt-4o", "o4-mini"],
    hint: "Official OpenAI API (platform.openai.com)",
  },
  {
    id: "custom",
    name: "Custom / Ollama",
    protocol: "openai",
    baseUrl: "http://localhost:11434/v1",
    defaultModel: "llama3.2",
    models: ["llama3.2", "qwen2.5", "deepseek-r1"],
    hint: "Any OpenAI-compatible URL or local Ollama",
  },
];

interface ByokMessage {
  role: "user" | "assistant";
  content: string;
  ts: number;
  model?: string;
  usageText?: string;
}

interface ByokThread {
  id: string;
  title: string;
  presetId: string;
  model: string;
  updatedAt: number;
  messages: ByokMessage[];
}

interface ByokConfig {
  presetId: string;
  keys: Record<string, string>;
  baseUrls: Record<string, string>;
  models: Record<string, string>;
  systemPrompt: string;
}

interface ByokRustResponse {
  content: string;
  model: string;
  usageText?: string | null;
}

export interface PrimeProCallbacks {
  rerender: () => void;
  showToast: (text: string) => void;
  openExternalUrl: (url: string) => void;
  saveToNotebook: (title: string, content: string) => Promise<void>;
  openPrivacyLock: () => void;
  openAddAccount: () => void;
  syncOverlay: () => void;
}

const STORAGE_ONBOARDED = "museprime_onboarded_v1";
const STORAGE_BYOK_CFG = "museprime_byok_config_v1";
const STORAGE_BYOK_THREADS = "museprime_byok_threads_v1";

let activeModal: PrimeProModalKind = null;
let guideStep = 0; // 0: Start Here, 1: VPN & Proxy, 2: Power Tools & FAQ
let byokConfigOpen = false;
let byokSending = false;
let byokDraft = "";
let byokError = "";
let byokActiveThreadId: string | null = null;
let byokConfig: ByokConfig = {
  presetId: "gemini",
  keys: {},
  baseUrls: {},
  models: {},
  systemPrompt: "",
};
let byokThreads: ByokThread[] = [];

// Bug report draft
let bugKind: "bug" | "feature" = "bug";
let bugTitle = "";
let bugDetails = "";

function escapeHtml(raw: string): string {
  return String(raw ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getPreset(id: string): ByokPreset {
  return BYOK_PRESETS.find((p) => p.id === id) ?? BYOK_PRESETS[0];
}

function saveByokState(): void {
  try {
    window.localStorage.setItem(STORAGE_BYOK_CFG, JSON.stringify(byokConfig));
    window.localStorage.setItem(STORAGE_BYOK_THREADS, JSON.stringify(byokThreads.slice(0, 30)));
  } catch {
    // ignore quota errors
  }
}

export function initPrimeProState(): void {
  try {
    const rawCfg = window.localStorage.getItem(STORAGE_BYOK_CFG);
    if (rawCfg) {
      const parsed = JSON.parse(rawCfg) as Partial<ByokConfig>;
      if (parsed && typeof parsed === "object") {
        byokConfig = {
          presetId: typeof parsed.presetId === "string" ? parsed.presetId : "gemini",
          keys: parsed.keys && typeof parsed.keys === "object" ? parsed.keys : {},
          baseUrls: parsed.baseUrls && typeof parsed.baseUrls === "object" ? parsed.baseUrls : {},
          models: parsed.models && typeof parsed.models === "object" ? parsed.models : {},
          systemPrompt: typeof parsed.systemPrompt === "string" ? parsed.systemPrompt : "",
        };
      }
    }
    const rawThreads = window.localStorage.getItem(STORAGE_BYOK_THREADS);
    if (rawThreads) {
      const parsed = JSON.parse(rawThreads) as ByokThread[];
      if (Array.isArray(parsed)) {
        byokThreads = parsed.slice(0, 30);
        if (byokThreads.length > 0 && !byokActiveThreadId) {
          byokActiveThreadId = byokThreads[0].id;
        }
      }
    }
    if (window.localStorage.getItem(STORAGE_ONBOARDED) !== "1") {
      activeModal = "guide";
      guideStep = 0;
    }
  } catch {
    // ignore storage errors
  }
}

export function isPrimeProModalOpen(): boolean {
  return activeModal !== null;
}

export function openPrimeProModal(kind: Exclude<PrimeProModalKind, null>): void {
  activeModal = kind;
  if (kind === "byok") {
    const preset = getPreset(byokConfig.presetId);
    const hasKey = Boolean((byokConfig.keys[preset.id] || "").trim()) || preset.id === "custom";
    byokConfigOpen = !hasKey;
  }
}

export function closePrimeProModal(): void {
  if (activeModal === "guide") {
    try {
      window.localStorage.setItem(STORAGE_ONBOARDED, "1");
    } catch {
      // ignore
    }
  }
  activeModal = null;
}

function getActiveByokThread(): ByokThread | null {
  if (!byokActiveThreadId) return null;
  return byokThreads.find((t) => t.id === byokActiveThreadId) ?? null;
}

function createByokThread(): ByokThread {
  const preset = getPreset(byokConfig.presetId);
  const model = (byokConfig.models[preset.id] || preset.defaultModel).trim();
  const thread: ByokThread = {
    id: `byok_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: "New API Chat",
    presetId: preset.id,
    model,
    updatedAt: Date.now(),
    messages: [],
  };
  byokThreads.unshift(thread);
  byokThreads = byokThreads.slice(0, 30);
  byokActiveThreadId = thread.id;
  saveByokState();
  return thread;
}

function formatAppDiagnostics(state: ManagerSnapshot): string {
  const appVer = "0.9.14";
  const plat = state.platform || navigator.platform || "unknown";
  const theme = document.documentElement.dataset.theme || "system";
  const lang = navigator.language || "en";
  const accCount = state.accounts.length;
  const provCount = state.providers.filter((p) => p.enabled).length;
  const vp = `${window.innerWidth}x${window.innerHeight}`;
  return [
    `App: Zenari v${appVer}`,
    `Platform: ${plat}`,
    `Accounts: ${accCount} (${provCount} platforms enabled)`,
    `Theme / Lang: ${theme} / ${lang}`,
    `Viewport: ${vp}`,
    `User-Agent: ${navigator.userAgent}`,
  ].join("\n");
}

function buildGithubIssueUrl(state: ManagerSnapshot): string {
  const isBug = bugKind === "bug";
  const titleText =
    bugTitle.trim() ||
    (isBug ? "[Bug] Issue in Zenari" : "[Feature] Suggestion for Zenari");
  const detailsText =
    bugDetails.trim() ||
    (isBug
      ? "Steps to reproduce:\n1. \n2. \n\nExpected behavior:\n\nActual behavior:\n"
      : "Describe the feature you would like to see:\n");
  const body = `${detailsText}\n\n---\n### Diagnostics (Auto-collected · No Private Data)\n\`\`\`\n${formatAppDiagnostics(state)}\n\`\`\`\n`;
  const labels = isBug ? "bug" : "enhancement";
  return `https://github.com/shihabx01/museprime/issues/new?labels=${encodeURIComponent(labels)}&title=${encodeURIComponent(titleText)}&body=${encodeURIComponent(body)}`;
}

// ---------------------------------------------------------------------------
// Renderers
// ---------------------------------------------------------------------------

function renderGuideModal(): string {
  const isFirstVisit = (() => {
    try {
      return window.localStorage.getItem(STORAGE_ONBOARDED) !== "1";
    } catch {
      return false;
    }
  })();

  const steps = [
    {
      tab: "1. Start Here",
      title: "Welcome to Zenari — 100% Free & Unlimited",
      body: `
        <div class="pp-callout pp-callout-blue">
          <strong>What Zenari IS:</strong> A free, open-source Multi-AI workspace that keeps <b>unlimited</b> accounts (Muse, ChatGPT, Gemini, Claude, DeepSeek, Grok, Manus, Perplexity) logged in inside isolated containers — switch in 1 tap when a free/paid limit ends.
        </div>
        <div class="pp-callout pp-callout-amber">
          <strong>Important Clarity:</strong> Zenari does <b>NOT</b> auto-create accounts and is <b>NOT</b> a paid subscription hack. You sign in with your own accounts — <b>no API Key required</b> for normal web AIs!
        </div>
        <div class="pp-steps-list">
          <div class="pp-step-row"><span class="pp-step-num">1</span><div><b>Tap "+ Add Account"</b> and pick Muse, ChatGPT, Gemini, Claude, DeepSeek, or Grok.</div></div>
          <div class="pp-step-row"><span class="pp-step-num">2</span><div><b>Sign in normally</b> — every account saves its own isolated cookies &amp; session.</div></div>
          <div class="pp-step-row"><span class="pp-step-num">3</span><div><b>Switch in 1 tap</b> anytime without logging out or juggling browser tabs!</div></div>
        </div>
      `,
    },
    {
      tab: "2. VPN & Proxy",
      title: "Country Block, VPN & Multi-Account IP Safety",
      body: `
        <div class="pp-callout pp-callout-blue">
          <strong>"Not available in your country" (e.g. Muse in Bangladesh)?</strong><br/>
          Turn on any regular VPN (ProtonVPN, Cloudflare WARP, etc.) <b>OR</b> assign a dedicated proxy inside Zenari — no separate VPN app needed!
        </div>
        <div class="pp-steps-list">
          <div class="pp-step-row"><span class="pp-step-num">1</span><div>Open <b>+ Add Account → Advanced options</b> (or edit an existing account).</div></div>
          <div class="pp-step-row"><span class="pp-step-num">2</span><div>Paste a per-account proxy: <code>http://user:pass@ip:port</code>, <code>socks5://ip:port</code>, or add VLESS/VMess/Trojan/Shadowsocks nodes in <b>Proxies</b>.</div></div>
          <div class="pp-step-row"><span class="pp-step-num">3</span><div>Optionally set a <b>Custom Timezone</b> (e.g. <code>America/New_York</code>) to match your proxy IP.</div></div>
          <div class="pp-step-row"><span class="pp-step-num">4</span><div><b>Session expired?</b> Tap the <b>↻ Reload</b> button on any account card to refresh &amp; re-login cleanly.</div></div>
        </div>
      `,
    },
    {
      tab: "3. Power Tools",
      title: "Pro Tools Built Right Into Zenari",
      body: `
        <div class="pp-feature-grid">
          <div class="pp-feature-item">
            <div class="pp-feature-title">📡 Broadcast &amp; Compare</div>
            <div class="pp-feature-desc">Send 1 prompt to multiple AI accounts simultaneously and compare answers side-by-side.</div>
          </div>
          <div class="pp-feature-item">
            <div class="pp-feature-title">⚡ BYOK API Studio</div>
            <div class="pp-feature-desc">Have your own Gemini, OpenAI, DeepSeek, Groq, or OpenRouter API key? Chat directly with full thread history &amp; Continue Chat!</div>
          </div>
          <div class="pp-feature-item">
            <div class="pp-feature-title">🔒 Privacy PIN Lock</div>
            <div class="pp-feature-desc">Protect all logged-in sessions with a local 4-digit SHA-256 PIN lock.</div>
          </div>
          <div class="pp-feature-item">
            <div class="pp-feature-title">🔄 Cross-Device Sync</div>
            <div class="pp-feature-desc">Sync encrypted sessions across Windows, Linux, macOS, Android &amp; iOS over LAN QR or WebDAV.</div>
          </div>
        </div>
      `,
    },
  ];
  const current = steps[guideStep] ?? steps[0];

  return `
    <div class="ph-modal-backdrop" data-pp-backdrop="1">
      <div class="ph-modal-card pp-modal-wide" role="dialog" aria-modal="true" aria-label="Zenari Guide & FAQ">
        <div class="pp-modal-head">
          <div class="pp-modal-brand">
            <img src="/museprime-logo-rounded.png" alt="Zenari" class="pp-mini-logo" />
            <div>
              <div class="ph-modal-title">${isFirstVisit ? "Welcome to Zenari" : "Quick Guide & FAQ"}</div>
              <div class="ph-modal-sub">Everything you need in 30 seconds</div>
            </div>
          </div>
          <button class="pp-close-btn" data-pp-close="1" aria-label="Close" type="button">✕</button>
        </div>

        <div class="pp-tabs-row">
          ${steps
            .map(
              (s, idx) => `
            <button class="pp-tab-btn ${guideStep === idx ? "active" : ""}" data-pp-guide-step="${idx}" type="button">${escapeHtml(s.tab)}</button>
          `
            )
            .join("")}
        </div>

        <div class="pp-modal-body">
          <h3 class="pp-step-heading">${escapeHtml(current.title)}</h3>
          ${current.body}
        </div>

        <div class="pp-modal-foot">
          <button class="ph-btn ph-btn-ghost" data-pp-open-modal="security" type="button">🔒 Privacy &amp; Trust</button>
          <div class="pp-foot-right">
            ${guideStep > 0 ? `<button class="ph-btn ph-btn-ghost" data-pp-guide-step="${guideStep - 1}" type="button">Back</button>` : ""}
            ${
              guideStep < steps.length - 1
                ? `<button class="ph-btn ph-btn-primary" data-pp-guide-step="${guideStep + 1}" type="button">Next →</button>`
                : `<button class="ph-btn ph-btn-primary" data-pp-finish-guide="1" type="button">Get Started 🚀</button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSecurityModal(state: ManagerSnapshot, pinEnabled: boolean): string {
  const totalAccounts = state.accounts.length;
  const savedKeysCount = Object.values(byokConfig.keys).filter((k) => Boolean(k?.trim())).length;

  return `
    <div class="ph-modal-backdrop" data-pp-backdrop="1">
      <div class="ph-modal-card pp-modal-wide" role="dialog" aria-modal="true" aria-label="Privacy & Security Center">
        <div class="pp-modal-head">
          <div class="pp-modal-brand">
            <span class="pp-shield-badge">🔒</span>
            <div>
              <div class="ph-modal-title">Privacy &amp; Security Trust Center</div>
              <div class="ph-modal-sub">Why your Gmail &amp; AI sessions stay 100% safe in Zenari</div>
            </div>
          </div>
          <button class="pp-close-btn" data-pp-close="1" aria-label="Close" type="button">✕</button>
        </div>

        <div class="pp-modal-body">
          <div class="pp-trust-banner">
            <div class="pp-trust-pill is-green">✓ 100% Local-First</div>
            <div class="pp-trust-pill is-green">✓ Zero Ads / Zero Tracking</div>
            <div class="pp-trust-pill is-blue">✓ Open Source (Apache-2.0)</div>
          </div>

          <div class="pp-check-card">
            <div class="pp-check-title">Your Device Security Status</div>
            <div class="pp-check-row">
              <span><b>Privacy PIN Lock</b> (protects open sessions)</span>
              <span class="pp-status-chip ${pinEnabled ? "is-ok" : "is-warn"}">${pinEnabled ? "Enabled" : "Off"}</span>
            </div>
            <div class="pp-check-row">
              <span><b>Isolated Account Containers</b> (OS sandboxed storage)</span>
              <span class="pp-status-chip is-ok">${totalAccounts} isolated</span>
            </div>
            <div class="pp-check-row">
              <span><b>BYOK API Keys</b> (stored strictly in local device storage)</span>
              <span class="pp-status-chip is-ok">${savedKeysCount} local key${savedKeysCount === 1 ? "" : "s"}</span>
            </div>
          </div>

          <div class="pp-steps-list">
            <div class="pp-step-row"><span class="pp-step-num">1</span><div><b>No Zenari Login Server:</b> Your Gmail, passwords, and session cookies NEVER touch any developer server. You log in directly on the official Google / Muse / OpenAI / Anthropic web page inside an OS-isolated WebView.</div></div>
            <div class="pp-step-row"><span class="pp-step-num">2</span><div><b>Real Container Isolation:</b> Every account uses its own separate WebView profile folder (WebView2 on Windows, WebKitGTK on Linux, WKWebView on macOS/iOS, MULTI_PROFILE on Android) — cookies never leak across accounts.</div></div>
            <div class="pp-step-row"><span class="pp-step-num">3</span><div><b>Publicly Verifiable Builds:</b> Every release APK, MSI, DEB, AppImage, DMG &amp; IPA is built transparently by GitHub Actions from public source code.</div></div>
          </div>

          <div class="pp-links-row">
            <button class="ph-btn ph-btn-ghost" data-pp-ext="https://github.com/shihabx01/museprime" type="button">Inspect Source Code ↗</button>
            <button class="ph-btn ph-btn-ghost" data-pp-ext="https://github.com/shihabx01/museprime/actions" type="button">GitHub Build Logs ↗</button>
            <button class="ph-btn ph-btn-ghost" data-pp-ext="https://github.com/shihabx01/museprime/blob/main/SECURITY.md" type="button">Security Policy ↗</button>
          </div>
        </div>

        <div class="pp-modal-foot">
          <button class="ph-btn ph-btn-ghost" data-pp-action-lock="1" type="button">${pinEnabled ? "Manage PIN Lock" : "Enable PIN Lock"}</button>
          <button class="ph-btn ph-btn-primary" data-pp-close="1" type="button">Got it</button>
        </div>
      </div>
    </div>
  `;
}

function renderBugModal(state: ManagerSnapshot): string {
  const diagPreview = formatAppDiagnostics(state);
  return `
    <div class="ph-modal-backdrop" data-pp-backdrop="1">
      <div class="ph-modal-card pp-modal-wide" role="dialog" aria-modal="true" aria-label="Report Bug or Request Feature">
        <div class="pp-modal-head">
          <div class="pp-modal-brand">
            <span class="pp-shield-badge">🐞</span>
            <div>
              <div class="ph-modal-title">Report a Bug / Request Feature</div>
              <div class="ph-modal-sub">Help us make Zenari even better — diagnostics auto-attached</div>
            </div>
          </div>
          <button class="pp-close-btn" data-pp-close="1" aria-label="Close" type="button">✕</button>
        </div>

        <div class="pp-modal-body">
          <div class="pp-tabs-row">
            <button class="pp-tab-btn ${bugKind === "bug" ? "active" : ""}" data-pp-bug-kind="bug" type="button">🐞 Bug Report</button>
            <button class="pp-tab-btn ${bugKind === "feature" ? "active" : ""}" data-pp-bug-kind="feature" type="button">✨ Feature Request</button>
          </div>

          <label class="pp-field">
            <span class="pp-field-label">Short Summary</span>
            <input id="pp-bug-title" class="pp-input" type="text" placeholder="${bugKind === "bug" ? "e.g. Account switch blank on Ubuntu / Session expired on Muse" : "e.g. Add custom keyboard shortcut or export PDF"}" value="${escapeHtml(bugTitle)}" />
          </label>

          <label class="pp-field">
            <span class="pp-field-label">Details (Steps to reproduce or idea)</span>
            <textarea id="pp-bug-details" class="pp-textarea" rows="4" placeholder="${bugKind === "bug" ? "Tell us what happened and what you expected..." : "Describe how this feature would help your workflow..."}">${escapeHtml(bugDetails)}</textarea>
          </label>

          <div class="pp-diag-box">
            <div class="pp-diag-head">Auto-attached Diagnostics (Zero passwords or private data)</div>
            <pre class="pp-diag-pre">${escapeHtml(diagPreview)}</pre>
          </div>
        </div>

        <div class="pp-modal-foot">
          <button class="ph-btn ph-btn-ghost" data-pp-bug-copy="1" type="button">📋 Copy for Messenger / Support</button>
          <button class="ph-btn ph-btn-primary" data-pp-bug-submit="1" type="button">Open GitHub Issue ↗</button>
        </div>
      </div>
    </div>
  `;
}

function renderByokModal(): string {
  const preset = getPreset(byokConfig.presetId);
  const currentKey = byokConfig.keys[preset.id] || "";
  const currentBase = byokConfig.baseUrls[preset.id] || preset.baseUrl;
  const currentModel = byokConfig.models[preset.id] || preset.defaultModel;
  const activeThread = getActiveByokThread();
  const messages = activeThread?.messages ?? [];

  return `
    <div class="ph-modal-backdrop" data-pp-backdrop="1">
      <div class="ph-modal-card pp-byok-shell" role="dialog" aria-modal="true" aria-label="BYOK API Studio">
        <div class="pp-modal-head">
          <div class="pp-modal-brand">
            <span class="pp-shield-badge">⚡</span>
            <div>
              <div class="ph-modal-title">BYOK API Studio</div>
              <div class="ph-modal-sub">Direct API chat with your own key · Local-only · Multi-thread Continue Chat</div>
            </div>
          </div>
          <div class="pp-head-actions">
            <button class="ph-btn ph-btn-ghost pp-btn-sm ${byokConfigOpen ? "is-active-chip" : ""}" data-pp-byok-toggle-cfg="1" type="button">🔑 API Setup</button>
            <button class="ph-btn ph-btn-ghost pp-btn-sm" data-pp-byok-new="1" type="button">+ New Chat</button>
            <button class="pp-close-btn" data-pp-close="1" aria-label="Close" type="button">✕</button>
          </div>
        </div>

        <div class="pp-byok-provider-bar">
          ${BYOK_PRESETS.map(
            (p) => `
            <button class="pp-provider-pill ${byokConfig.presetId === p.id ? "active" : ""}" data-pp-byok-preset="${escapeHtml(p.id)}" type="button">
              <span>${escapeHtml(p.name)}</span>
              ${p.freeTier ? `<span class="pp-free-dot">Free tier</span>` : ""}
            </button>
          `
          ).join("")}
        </div>

        ${
          byokConfigOpen
            ? `
          <div class="pp-byok-cfg-panel">
            <div class="pp-cfg-grid">
              <label class="pp-field">
                <span class="pp-field-label">${escapeHtml(preset.name)} API Key <span class="pp-hint">(${escapeHtml(preset.hint)})</span></span>
                <input id="pp-byok-key" class="pp-input" type="password" autocomplete="off" placeholder="${preset.id === "custom" ? "Optional for local Ollama" : "Paste your API key (saved locally only)"}" value="${escapeHtml(currentKey)}" />
              </label>
              <label class="pp-field">
                <span class="pp-field-label">Model ID</span>
                <input id="pp-byok-model" class="pp-input" type="text" list="pp-byok-model-list" placeholder="${escapeHtml(preset.defaultModel)}" value="${escapeHtml(currentModel)}" />
                <datalist id="pp-byok-model-list">
                  ${preset.models.map((m) => `<option value="${escapeHtml(m)}"></option>`).join("")}
                </datalist>
              </label>
              <label class="pp-field">
                <span class="pp-field-label">API Base URL</span>
                <input id="pp-byok-base" class="pp-input" type="text" value="${escapeHtml(currentBase)}" />
              </label>
              <label class="pp-field">
                <span class="pp-field-label">System Prompt (Optional)</span>
                <input id="pp-byok-sys" class="pp-input" type="text" placeholder="e.g. Answer concisely in Bangla or English" value="${escapeHtml(byokConfig.systemPrompt)}" />
              </label>
            </div>
            <div class="pp-cfg-foot">
              <span class="pp-cfg-note">🔒 Keys never leave your device — requests go straight from Zenari to ${escapeHtml(preset.name)}.</span>
              <button class="ph-btn ph-btn-primary pp-btn-sm" data-pp-byok-save-cfg="1" type="button">Save &amp; Ready</button>
            </div>
          </div>
        `
            : ""
        }

        <div class="pp-byok-main">
          ${
            byokThreads.length > 0
              ? `
            <div class="pp-byok-threads-strip">
              ${byokThreads
                .slice(0, 12)
                .map(
                  (th) => `
                <div class="pp-thread-chip ${activeThread?.id === th.id ? "active" : ""}">
                  <button class="pp-thread-open" data-pp-byok-thread="${escapeHtml(th.id)}" type="button" title="${escapeHtml(th.title)}">
                    <span class="pp-thread-title">${escapeHtml(th.title)}</span>
                    <span class="pp-thread-count">${th.messages.length}</span>
                  </button>
                  <button class="pp-thread-del" data-pp-byok-del-thread="${escapeHtml(th.id)}" title="Delete chat" type="button">×</button>
                </div>
              `
                )
                .join("")}
            </div>
          `
              : ""
          }

          <div class="pp-byok-messages" id="pp-byok-messages">
            ${
              messages.length === 0
                ? `
              <div class="pp-byok-empty">
                <div class="pp-byok-empty-title">Direct ${escapeHtml(preset.name)} (${escapeHtml(currentModel)})</div>
                <div class="pp-byok-empty-sub">
                  ${currentKey || preset.id === "custom" ? "Ready to chat! Your conversation saves automatically so you can continue anytime." : "Paste your free or paid API key in <b>🔑 API Setup</b> above to start chatting directly — zero rate-limit middleman."}
                </div>
                <div class="pp-quick-prompts">
                  <button class="pp-qp-chip" data-pp-byok-qp="Summarize this concept in 5 clear bullet points:" type="button">✨ 5-Point Summary</button>
                  <button class="pp-qp-chip" data-pp-byok-qp="Write a clean, engaging Facebook post caption in Bangla about:" type="button">📝 Bangla Caption</button>
                  <button class="pp-qp-chip" data-pp-byok-qp="Debug and optimize this code cleanly:" type="button">💻 Debug Code</button>
                </div>
              </div>
            `
                : messages
                    .map(
                      (m, idx) => `
                <div class="pp-msg pp-msg-${m.role}">
                  <div class="pp-msg-meta">
                    <span>${m.role === "user" ? "You" : escapeHtml(m.model || currentModel)}</span>
                    ${m.usageText ? `<span class="pp-msg-usage">${escapeHtml(m.usageText)}</span>` : ""}
                    ${
                      m.role === "assistant"
                        ? `<button class="pp-msg-copy" data-pp-byok-copy="${idx}" type="button">Copy</button>`
                        : ""
                    }
                  </div>
                  <div class="pp-msg-content">${escapeHtml(m.content)}</div>
                </div>
              `
                    )
                    .join("")
            }
            ${byokSending ? `<div class="pp-msg pp-msg-assistant is-loading"><div class="pp-msg-content">Thinking with ${escapeHtml(currentModel)}...</div></div>` : ""}
          </div>

          ${byokError ? `<div class="pp-error-banner">${escapeHtml(byokError)}</div>` : ""}

          <div class="pp-byok-composer">
            <textarea id="pp-byok-input" class="pp-composer-input" rows="2" placeholder="Ask ${escapeHtml(preset.name)} (${escapeHtml(currentModel)}) anything... (Ctrl+Enter to send)" ${byokSending ? "disabled" : ""}>${escapeHtml(byokDraft)}</textarea>
            <div class="pp-composer-actions">
              ${
                messages.length > 0
                  ? `<button class="ph-btn ph-btn-ghost pp-btn-sm" data-pp-byok-save-note="1" type="button">📒 Save to Notes</button>`
                  : `<span class="pp-model-pill">${escapeHtml(preset.name)} · ${escapeHtml(currentModel)}</span>`
              }
              <button class="ph-btn ph-btn-primary pp-btn-sm" data-pp-byok-send="1" type="button" ${byokSending ? "disabled" : ""}>${byokSending ? "Sending..." : "Send →"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderPrimeProModals(state: ManagerSnapshot, pinEnabled: boolean): string {
  if (!activeModal) return "";
  if (activeModal === "guide") return renderGuideModal();
  if (activeModal === "security") return renderSecurityModal(state, pinEnabled);
  if (activeModal === "bug") return renderBugModal(state);
  if (activeModal === "byok") return renderByokModal();
  return "";
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function bindPrimeProEvents(state: ManagerSnapshot, cb: PrimeProCallbacks): void {
  if (!activeModal) return;

  // Backdrop click to close
  const backdrop = document.querySelector<HTMLElement>("[data-pp-backdrop='1']");
  backdrop?.addEventListener("click", (ev) => {
    if (ev.target === backdrop) {
      closePrimeProModal();
      cb.syncOverlay();
      cb.rerender();
    }
  });

  document.querySelectorAll<HTMLElement>("[data-pp-close='1']").forEach((btn) => {
    btn.addEventListener("click", () => {
      closePrimeProModal();
      cb.syncOverlay();
      cb.rerender();
    });
  });

  document.querySelectorAll<HTMLElement>("[data-pp-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.ppOpenModal as Exclude<PrimeProModalKind, null> | undefined;
      if (next) {
        openPrimeProModal(next);
        cb.syncOverlay();
        cb.rerender();
      }
    });
  });

  document.querySelectorAll<HTMLElement>("[data-pp-ext]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.dataset.ppExt;
      if (url) cb.openExternalUrl(url);
    });
  });

  // Guide step switching
  document.querySelectorAll<HTMLElement>("[data-pp-guide-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.ppGuideStep ?? "0");
      guideStep = Number.isFinite(idx) ? Math.max(0, Math.min(2, idx)) : 0;
      cb.rerender();
    });
  });

  const finishGuide = document.querySelector<HTMLElement>("[data-pp-finish-guide='1']");
  finishGuide?.addEventListener("click", () => {
    closePrimeProModal();
    cb.syncOverlay();
    cb.rerender();
  });

  // Security -> PIN Lock
  const lockAction = document.querySelector<HTMLElement>("[data-pp-action-lock='1']");
  lockAction?.addEventListener("click", () => {
    closePrimeProModal();
    cb.openPrivacyLock();
    cb.syncOverlay();
    cb.rerender();
  });

  // Bug Report bindings
  document.querySelectorAll<HTMLElement>("[data-pp-bug-kind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.ppBugKind;
      if (k === "bug" || k === "feature") {
        bugKind = k;
        cb.rerender();
      }
    });
  });

  const titleInput = document.querySelector<HTMLInputElement>("#pp-bug-title");
  titleInput?.addEventListener("input", () => {
    bugTitle = titleInput.value;
  });

  const detailsInput = document.querySelector<HTMLTextAreaElement>("#pp-bug-details");
  detailsInput?.addEventListener("input", () => {
    bugDetails = detailsInput.value;
  });

  document.querySelector<HTMLElement>("[data-pp-bug-copy='1']")?.addEventListener("click", async () => {
    const summary = `[${bugKind === "bug" ? "Bug Report" : "Feature Request"}] ${bugTitle.trim() || "Zenari Feedback"}\n${bugDetails.trim() || "(No details provided)"}\n\n---\n${formatAppDiagnostics(state)}`;
    const ok = await copyText(summary);
    cb.showToast(ok ? "Diagnostics copied! Paste it in Messenger or GitHub." : "Copy failed");
  });

  document.querySelector<HTMLElement>("[data-pp-bug-submit='1']")?.addEventListener("click", () => {
    cb.openExternalUrl(buildGithubIssueUrl(state));
    cb.showToast("Opening pre-filled GitHub Issue...");
  });

  // BYOK API Studio bindings
  if (activeModal === "byok") {
    const msgsEl = document.querySelector<HTMLElement>("#pp-byok-messages");
    if (msgsEl) msgsEl.scrollTop = msgsEl.scrollHeight;

    document.querySelectorAll<HTMLElement>("[data-pp-byok-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.ppByokPreset;
        if (!pid) return;
        byokConfig.presetId = pid;
        byokError = "";
        if (!byokConfig.keys[pid]?.trim() && pid !== "custom") {
          byokConfigOpen = true;
        }
        saveByokState();
        cb.rerender();
      });
    });

    document.querySelector<HTMLElement>("[data-pp-byok-toggle-cfg='1']")?.addEventListener("click", () => {
      byokConfigOpen = !byokConfigOpen;
      cb.rerender();
    });

    document.querySelector<HTMLElement>("[data-pp-byok-save-cfg='1']")?.addEventListener("click", () => {
      const preset = getPreset(byokConfig.presetId);
      const keyVal = document.querySelector<HTMLInputElement>("#pp-byok-key")?.value ?? "";
      const modelVal = document.querySelector<HTMLInputElement>("#pp-byok-model")?.value ?? "";
      const baseVal = document.querySelector<HTMLInputElement>("#pp-byok-base")?.value ?? "";
      const sysVal = document.querySelector<HTMLInputElement>("#pp-byok-sys")?.value ?? "";
      byokConfig.keys[preset.id] = keyVal.trim();
      byokConfig.models[preset.id] = modelVal.trim() || preset.defaultModel;
      byokConfig.baseUrls[preset.id] = baseVal.trim() || preset.baseUrl;
      byokConfig.systemPrompt = sysVal.trim();
      byokConfigOpen = false;
      byokError = "";
      saveByokState();
      cb.showToast(`${preset.name} API settings saved locally`);
      cb.rerender();
    });

    document.querySelector<HTMLElement>("[data-pp-byok-new='1']")?.addEventListener("click", () => {
      createByokThread();
      byokError = "";
      cb.rerender();
    });

    document.querySelectorAll<HTMLElement>("[data-pp-byok-thread]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.ppByokThread;
        if (!tid) return;
        byokActiveThreadId = tid;
        const th = getActiveByokThread();
        if (th) {
          byokConfig.presetId = th.presetId;
          byokConfig.models[th.presetId] = th.model;
        }
        byokError = "";
        cb.rerender();
      });
    });

    document.querySelectorAll<HTMLElement>("[data-pp-byok-del-thread]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const tid = btn.dataset.ppByokDelThread;
        if (!tid) return;
        byokThreads = byokThreads.filter((t) => t.id !== tid);
        if (byokActiveThreadId === tid) {
          byokActiveThreadId = byokThreads[0]?.id ?? null;
        }
        saveByokState();
        cb.rerender();
      });
    });

    document.querySelectorAll<HTMLElement>("[data-pp-byok-qp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        byokDraft = (btn.dataset.ppByokQp ?? "") + " ";
        cb.rerender();
        const inp = document.querySelector<HTMLTextAreaElement>("#pp-byok-input");
        inp?.focus();
      });
    });

    document.querySelectorAll<HTMLElement>("[data-pp-byok-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.ppByokCopy ?? "-1");
        const msg = getActiveByokThread()?.messages[idx];
        if (!msg) return;
        const ok = await copyText(msg.content);
        cb.showToast(ok ? "Reply copied!" : "Copy failed");
      });
    });

    document.querySelector<HTMLElement>("[data-pp-byok-save-note='1']")?.addEventListener("click", async () => {
      const th = getActiveByokThread();
      if (!th || th.messages.length === 0) return;
      const md = th.messages
        .map((m) => `### ${m.role === "user" ? "You" : m.model || th.model}\n${m.content}`)
        .join("\n\n---\n\n");
      await cb.saveToNotebook(`API Chat: ${th.title}`, md);
      cb.showToast("Saved conversation to Global Notebook!");
    });

    const inputEl = document.querySelector<HTMLTextAreaElement>("#pp-byok-input");
    inputEl?.addEventListener("input", () => {
      byokDraft = inputEl.value;
    });

    const sendNow = async () => {
      if (byokSending) return;
      const text = byokDraft.trim();
      if (!text) return;

      // Capture unsaved config inputs if panel is open
      const preset = getPreset(byokConfig.presetId);
      if (byokConfigOpen) {
        const keyEl = document.querySelector<HTMLInputElement>("#pp-byok-key");
        const modelEl = document.querySelector<HTMLInputElement>("#pp-byok-model");
        const baseEl = document.querySelector<HTMLInputElement>("#pp-byok-base");
        const sysEl = document.querySelector<HTMLInputElement>("#pp-byok-sys");
        if (keyEl) byokConfig.keys[preset.id] = keyEl.value.trim();
        if (modelEl && modelEl.value.trim()) byokConfig.models[preset.id] = modelEl.value.trim();
        if (baseEl && baseEl.value.trim()) byokConfig.baseUrls[preset.id] = baseEl.value.trim();
        if (sysEl) byokConfig.systemPrompt = sysEl.value.trim();
      }

      const apiKey = (byokConfig.keys[preset.id] || "").trim();
      const baseUrl = (byokConfig.baseUrls[preset.id] || preset.baseUrl).trim();
      const model = (byokConfig.models[preset.id] || preset.defaultModel).trim();
      if (!apiKey && preset.id !== "custom") {
        byokConfigOpen = true;
        byokError = `Enter your ${preset.name} API key first (${preset.hint}).`;
        cb.rerender();
        return;
      }

      let thread = getActiveByokThread();
      if (!thread) thread = createByokThread();
      if (thread.messages.length === 0) {
        thread.title = text.slice(0, 36) + (text.length > 36 ? "…" : "");
      }
      thread.presetId = preset.id;
      thread.model = model;
      thread.updatedAt = Date.now();
      thread.messages.push({ role: "user", content: text, ts: Date.now() });

      byokDraft = "";
      byokError = "";
      byokSending = true;
      byokConfigOpen = false;
      saveByokState();
      cb.rerender();

      try {
        const resp = await invoke<ByokRustResponse>("byok_chat_completion", {
          req: {
            protocol: preset.protocol,
            baseUrl,
            apiKey,
            model,
            systemPrompt: byokConfig.systemPrompt || null,
            messages: thread.messages.slice(-24).map((m) => ({
              role: m.role,
              content: m.content,
            })),
            temperature: 0.7,
          },
        });
        thread.messages.push({
          role: "assistant",
          content: resp.content,
          ts: Date.now(),
          model: resp.model || model,
          usageText: resp.usageText || undefined,
        });
        thread.updatedAt = Date.now();
        saveByokState();
      } catch (err) {
        byokError = typeof err === "string" ? err : err instanceof Error ? err.message : String(err);
      } finally {
        byokSending = false;
        cb.rerender();
      }
    };

    inputEl?.addEventListener("keydown", (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
        ev.preventDefault();
        void sendNow();
      }
    });

    document.querySelector<HTMLElement>("[data-pp-byok-send='1']")?.addEventListener("click", () => {
      void sendNow();
    });
  }
}
