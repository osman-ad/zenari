# MusePrime Custom Edition — ফর্ক নোট (২৭ ডিসেম্বর ২০২৬)

## ভিত্তি
- আপস্ট্রিম: https://github.com/shihabx01/museprime (Apache-2.0)
- ফর্কে হিস্ট্রিসহ ফুল কোড রাখা আছে (main ব্রাঞ্চ)।

## এই ফর্কে যা যোগ/পরিবর্তন হয়েছে
- `src/main.ts` → `CUSTOM_SITE_PRESETS`-এ ৪টি নতুন প্রিসেট: **Copilot, Mistral, Qwen, Poe**
  (আগে ছিল: Muse, ChatGPT, Claude, Gemini, DeepSeek, Manus, Perplexity, Kimi, Grok)।
  "কাস্টম আইসোলেটেড ওয়েব সাইট" মোডালে প্রিসেট চিপ হিসেবে দেখাবে, এক ক্লিকে নাম/URL বসে যাবে।
- এই ফাইল (FORK_NOTES.md)। অন্য কোনো কোড পরিবর্তন হয়নি।

## আপনার চাওয়া ফিচারগুলো কোথায় আছে (আগে থেকেই বিল্ট-ইন)
- আনলিমিটেড অ্যাকাউন্ট/উইন্ডো সাইড বাই সাইড — Unlimited Multi-AI Hub
- ডাইরেক্ট অ্যাকাউন্ট লগইন (API key ছাড়া) — ChatGPT/Claude/Gemini/DeepSeek/Grok/Manus/Perplexity + কাস্টম সাইট, সব ওয়েবভিউ কুকি-আইসোলেশনে লগইন হয়
- API key দিয়ে এজেন্ট (অপশনাল) — BYOK API Studio (OpenAI, OpenRouter, Groq, DeepSeek, Gemini, Ollama)
- একই প্রম্পট একাধিক AI-তে — Broadcast & Compare
- প্রতি-অ্যাকাউন্ট প্রক্সি — Per-Account Proxies (HTTP/SOCKS5, টেমপ্লেট সাপোর্ট)
- মোবাইলে per-app VPN — sing-box (src-tauri/src/singbox_mobile.rs)
- PC-তে এক্সটেনশন — src-tauri/src/extensions.rs (ডেস্কটপ বিল্ডে)
- নোট, সিঙ্ক (WebDAV/GitHub Gist/self-hosted), প্রাইভেসি PIN — বিল্ট-ইন

## বিল্ড যাচাই
- Node v22.12.0 দিয়ে `npm ci` + `npm run build` = PASS; `dist/` ওয়েব বান্ডেল তৈরি হয়ে গেছে।
- ওয়েব বান্ডেল Tauri ফ্রন্টএন্ড; ব্রাউজারে সরাসরি খুললে অ্যাকাউন্ট উইন্ডো ইঞ্জিন কাজ করবে না — পুরো অভিজ্ঞতা PC/Android অ্যাপে।

## নিজের GitHub-এ পুশ + ডিপ্লয়
```
# লোকালে:
git init && git add . && git commit -m "MusePrime custom edition"
git remote add origin https://github.com/<আপনার-ইউজার>/museprime-custom.git
git push -u origin main
```
- রিপোর মধ্যেই `.github/workflows/release.yml` আছে: পুশ করলেই GitHub Actions Windows/macOS/Linux ইনস্টলার ও Android APK বিল্ড করে রিলিজ বানিয়ে দেবে।
- ওয়েব ডিপ্লয়: `dist/` ফোল্ডারটি GitHub Pages/Netlify-তে দিলে স্ট্যাটিক সাইট হিসেবে চলবে (সীমিত ফিচার)।

## বিল্ড কমান্ড (লোকালে)
```
npm install        # ডিপেন্ডেন্সি
npm run build      # ওয়েব বান্ডেল (dist/)
npm run tauri build          # Windows/macOS/Linux ইনস্টলার (Rust লাগবে)
npm run tauri android build  # Android APK (Android SDK লাগবে)
```

## লাইসেন্স
Apache-2.0: ফর্ক ও পরিবর্তন বৈধ, তবে `LICENSE` ফাইল ও কপিরাইট নোটিশ অপরিবর্তিত রাখতে হবে।
