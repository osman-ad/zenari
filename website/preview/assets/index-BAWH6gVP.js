(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))l(c);new MutationObserver(c=>{for(const v of c)if(v.type==="childList")for(const m of v.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&l(m)}).observe(document,{childList:!0,subtree:!0});function s(c){const v={};return c.integrity&&(v.integrity=c.integrity),c.referrerPolicy&&(v.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?v.credentials="include":c.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function l(c){if(c.ep)return;c.ep=!0;const v=s(c);fetch(c.href,v)}})();const Ey="modulepreload",Py=function(e,n){return new URL(e,n).href},Eb={},Es=function(n,s,l){let c=Promise.resolve();if(s&&s.length>0){let m=function(k){return Promise.all(k.map(E=>Promise.resolve(E).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const f=document.getElementsByTagName("link"),$=document.querySelector("meta[property=csp-nonce]"),I=($==null?void 0:$.nonce)||($==null?void 0:$.getAttribute("nonce"));c=m(s.map(k=>{if(k=Py(k,l),k in Eb)return;Eb[k]=!0;const E=k.endsWith(".css"),y=E?'[rel="stylesheet"]':"";if(!!l)for(let D=f.length-1;D>=0;D--){const C=f[D];if(C.href===k&&(!E||C.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${k}"]${y}`))return;const w=document.createElement("link");if(w.rel=E?"stylesheet":Ey,E||(w.as="script"),w.crossOrigin="",w.href=k,I&&w.setAttribute("nonce",I),document.head.appendChild(w),E)return new Promise((D,C)=>{w.addEventListener("load",D),w.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${k}`)))})}))}function v(m){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=m,window.dispatchEvent(f),!f.defaultPrevented)throw m}return c.then(m=>{for(const f of m||[])f.status==="rejected"&&v(f.reason);return n().catch(v)})};function Dy(e,n=!1){return window.__TAURI_INTERNALS__.transformCallback(e,n)}async function O(e,n={},s){return window.__TAURI_INTERNALS__.invoke(e,n,s)}var Pb;(function(e){e.WINDOW_RESIZED="tauri://resize",e.WINDOW_MOVED="tauri://move",e.WINDOW_CLOSE_REQUESTED="tauri://close-requested",e.WINDOW_DESTROYED="tauri://destroyed",e.WINDOW_FOCUS="tauri://focus",e.WINDOW_BLUR="tauri://blur",e.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",e.WINDOW_THEME_CHANGED="tauri://theme-changed",e.WINDOW_CREATED="tauri://window-created",e.WINDOW_SUSPENDED="tauri://suspended",e.WINDOW_RESUMED="tauri://resumed",e.WEBVIEW_CREATED="tauri://webview-created",e.DRAG_ENTER="tauri://drag-enter",e.DRAG_OVER="tauri://drag-over",e.DRAG_DROP="tauri://drag-drop",e.DRAG_LEAVE="tauri://drag-leave"})(Pb||(Pb={}));async function Ly(e,n){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,n),await O("plugin:event|unlisten",{event:e,eventId:n})}async function Xa(e,n,s){var l;const c=typeof(s==null?void 0:s.target)=="string"?{kind:"AnyLabel",label:s.target}:(l=s==null?void 0:s.target)!==null&&l!==void 0?l:{kind:"Any"};return O("plugin:event|listen",{event:e,target:c,handler:Dy(n)}).then(v=>async()=>Ly(e,v))}const My={界面语言:"Language",跟随系统:"System default",纽约:"New York",洛杉矶:"Los Angeles",伦敦:"London",东京:"Tokyo",新加坡:"Singapore",上海:"Shanghai",极致简洁中文:"Concise Simplified Chinese","约束各成员直接给结论和关键点，禁止寒暄和铺垫。":"Ask every member to lead with the conclusion and key points, without introductions.",架构与风险评审:"Architecture and Risk Review","从稳定性、边界情况、安全性和性能四个维度输出意见。":"Review stability, edge cases, security, and performance.",交叉事实核查:"Cross-check Facts","要求先指出前序发言或前提中的漏洞，再补充新结论。":"Identify gaps in earlier replies or assumptions before adding new conclusions.","Ollama 本地":"Local Ollama",我:"Me",群聊:"Group chat",加载更早的消息:"Load earlier messages",历史消息读取不完整:"Could not load the complete message history",登录已失效:"Session expired","额度耗尽{0}":"Quota used up{0}",深色:"Dark",浅色:"Light",跟随:"System",关闭提示:"Dismiss notice",异常:"Error",需重登:"Sign in again",已限额:"At limit",偏低:"Low",在线可聊:"Available",待检测:"Not checked",限:"Limit",群:"G","发现新版本 v{0}（点击更新）":"Update available: v{0}",检查更新:"Check for updates",新版:"New",更新:"Update",托盘常驻与全局快捷键设置:"System tray and global shortcut settings","Zenari · AI 助手多账号工作台":"Zenari · AI Account Manager",主导航:"Main navigation",消息与对话:"Messages and conversations",消息:"Messages","通讯录（AI 平台与账号）":"AI platforms and accounts",通讯录:"Contacts",代理池路由:"Proxy pool routing",代理池:"Proxies",跨设备多端加密同步:"Encrypted sync across devices",同步:"Sync","外观主题：{0}（点击切换）":"Theme: {0} (click to change)","加入 AI 交流群 · QQ":"Join the AI community · QQ",交流群:"Community",设置:"Settings","拖拽缩放导航栏宽度（双击恢复默认，拖至最左收起）":"Drag to resize the navigation. Double-click to reset or drag fully left to collapse.",收起导航与设置栏:"Collapse navigation and settings",展开导航与设置栏:"Expand navigation and settings",收起账号与会话列表:"Collapse account and conversation list",展开账号与会话列表:"Expand account and conversation list",侧栏折叠控制:"Sidebar controls",导航:"Nav",列表:"List","新增 {0} 账号":"Add {0} account","发起多 AI 群聊":"Start a multi-AI chat","添加自定义 AI 站点":"Add a custom AI site","管理 API / CLI 成员":"Manage API / CLI agents",管理代理池:"Manage pools",多端加密同步:"Encrypted sync",全部:"All","{0}: [附件 {1}]":"{0}: [Attachment: {1}]","{0} 位成员协同":"Collaborating with {0}","{0} 个 AI 成员 · 点击进入协同":"AI members: {0} · Open chat",部分成员需重新认证:"Some members need to sign in again",取消置顶:"Unpin",置顶会话:"Pin conversation",已置顶:"Pinned",置顶:"Pin","群({0})":"Group ({0})","⚡ 轻量原生对话":"⚡ Lightweight chat",网页隔离会话:"Isolated web session","登录态失效，请重登":"Session expired. Sign in again.","已限额{0}":"At limit{0}","我: ":"Me: ","[附件 {0}]":"[Attachment: {0}]"," ⚡协议":" ⚡ Direct"," · 网页":" · Web",已达限额:"At quota limit","剩余额度 {0}%":"{0}% quota left","本地 CLI":"Local CLI","聊天记录 ({0})":"Chat history ({0})",当前分类下暂无匹配会话:"No conversations in this category",查看全部会话:"View all conversations",未找到匹配的会话或聊天记录:"No matching conversations or messages",暂无账号或群聊:"No accounts or group chats yet","+ 发起群聊":"+ New group chat","+ 添加账号":"+ Add account","删除自定义站点「{0}」":"Delete custom site “{0}”","点击添加第一个 {0} 账号":"Add your first {0} account","池:{0}·{1}":"Pool: {0} · {1}","池:{0}":"Pool: {0}",独立代理:"Dedicated proxy","⚡协议":"⚡ Direct",网页:"Web",点击打开会话:"Open conversation",编辑:"Edit",移除:"Remove","点击接入 OpenAI API 或本地 CLI":"Connect an OpenAI API or local CLI","API / CLI 智能体":"API / CLI agents","管理 API / CLI":"Manage API / CLI","点击发起第一个多 AI 群聊":"Start your first multi-AI chat","{0} 个成员 · {1} 条消息":"Members: {0} · Messages: {1}","多 AI 协同群聊":"Multi-AI group chats",发起新群聊:"Start a group chat","智能切到 {0} 最高额度账号":"Switch to the {0} account with the most quota left",智能切号:"Smart switch","按剩余额度降序排列 {0}":"Sort {0} by remaining quota",额度排序:"Sort by quota",刷新全平台可用额度:"Refresh quotas for all platforms",刷额度:"Refresh quotas",额度与登录态总览看板:"Quota and sign-in dashboard",总览:"Overview",添加自定义隔离网页站点:"Add a custom isolated web site",自定义站点:"Custom sites",未找到匹配的代理池:"No matching proxy pools",尚未创建代理池:"No proxy pools yet","+ 新建代理池":"+ New proxy pool"," · 含订阅":" · Sub","{0} 节点{1}":"{0} nodes{1}","时区: {0}":"TZ: {0}","已绑 {0} 账号":"{0} linked","独立代理账号 ({0})":"Dedicated proxies ({0})",全局代理池:"Global proxy pools","共 {0} 个代理池 · 自动健康检查与轮询隔离":"Pools: {0} · Health checks and automatic rotation","搜索会话、AI 或群聊...":"Search chats or agents…","搜索平台、账号、代理...":"Search contacts…","搜索代理池或节点...":"Search pools…",清除搜索:"Clear search","快速新建 / 管理":"Quick actions","拖拽缩放账号列表宽度（双击恢复默认，拖至最左收起）":"Drag to resize the list. Double-click to reset or drag fully left to collapse.",详情信息:"Details",收起详情:"Hide details",串行交叉评审:"Sequential review","接力协同 (A2A)":"A2A relay",并行广播:"Parallel broadcast",共享上下文:"Shared context",取消置顶群聊:"Unpin group chat",置顶该群聊:"Pin group chat",成员数量:"Members","{0} 个":"{0}",消息总数:"Messages","{0} 条":"{0}",共享技能:"Shared skills","{0} 启用":"{0} active","群成员 ({0})":"Group members ({0})","添加 / 调整群成员":"Add or edit group members",调整:"Manage",群操作:"Group actions",编辑群名与成员:"Edit group name and members",配置共享上下文与技能:"Configure shared context and skills","导出聊天记录 (MD)":"Export chat history (MD)",清空群聊记录:"Clear group chat history",删除群聊:"Delete group chat",模型:"Model",接口地址:"API endpoint",默认:"Default",命令:"Command",工作目录:"Working directory",智能体操作:"Agent actions",编辑直连配置:"Edit connection settings","管理全部 API / CLI":"Manage API / CLI agents","池 · {0} · {1} (固定)":"Pool · {0} · {1} (pinned)","池 · {0} (自动)":"Pool · {0} (auto)",直连网络:"Direct connection","⚡ 纯原生协议":"⚡ Direct protocol","⚡ 轻量原生协议":"⚡ Lightweight chat",网页隔离模式:"Isolated web mode",额度与套餐:"Quota and plan",可用额度:"Quota available",状态:"Status",置顶该账号:"Pin account",切换网页隔离模式:"Switch to isolated web mode",切换轻量原生对话:"Switch to lightweight chat","复制 Cookie":"Copy Cookie",重新授权登录:"Sign in again","粘贴 Token / Cookie":"Paste Token / Cookie",退出当前账号:"Sign out of this account",运行模式:"Mode",账号状态:"Account status",网络与环境隔离:"Network and isolation",代理路由:"Proxy route",伪装时区:"Time zone override",快捷操作:"Quick actions","编辑名称 / 代理 / Cookie":"Edit name, proxy, or Cookie",刷新账号页面:"Refresh account page",清理会话并重登:"Clear session and sign in again",移除该账号:"Remove this account",最小化:"Minimize","最大化 / 还原":"Maximize / Restore",最大化:"Maximize",关闭:"Close","代理池: {0} · {1}":"Proxy pool: {0} · {1}","代理池: {0}":"Proxy pool: {0}",对话模式切换:"Switch chat mode",切换到轻量原生协议对话:"Switch to lightweight chat","⚡ 协议":"⚡ Direct",网页隔离:"Isolated web","部分 Cookie 未写入 Windows 隔离资料":"Some cookies could not be saved in the isolated Windows profile.","当前账号已达限额，点击智能切到有余量的账号":"This account is at its limit. Switch to an account with quota left.","已限额{0} · 智能切号":"At limit{0} · Smart switch",收起详情面板:"Hide details panel",展开详情面板:"Show details panel",刷新网页:"Refresh page","昨天 {0}":"Yesterday {0}","{0}月{1}日 {2}":"{0}/{1} {2}","{0}年{1}月{2}日 {3}":"{1}/{2}/{0} {3}",日满:"Daily limit",月满:"Monthly limit",用尽:"Used up",用额外:"Using extra","{0}重置":"Resets {0}",月:"Monthly",额外:"Extra","{0} 100% · 已耗尽":"{0} 100% · Used up",额外额度:"Extra quota","Cookie 已过期":"Cookie expired","Cookie 已于 {0} 过期（需重新登录或刷新）":"Cookie expired on {0}. Sign in again or refresh.","Cookie 过期时间：{0}":"Cookie expires: {0}","Cookie 约 {0} 年":"Cookie: ~{0} yr left","Cookie 剩 {0} 天":"Cookie: {0} d left","Cookie 剩 {0} 小时":"Cookie: {0} hr left","Cookie 剩 {0} 分钟":"Cookie: {0} min left","{0} 天 {1} 小时":"{0}d {1}h","{0} 天":"{0}d","{0} 小时 {1} 分钟":"{0}h {1}m","{0} 分钟":"{0} min","Cookie 有效期至 {0}（剩余 {1}）":"Cookie valid until {0} ({1} left)","Cookie 有效期至 {0}":"Cookie valid until {0}",仅本次会话有效:"This session only","会话级 Cookie（关闭应用后可能需重新登录）":"Session cookie. You may need to sign in again after closing the app.","浏览器会话级 Cookie，未设置固定过期时间":"Browser session cookie without a fixed expiration",校验中:"Verifying",正在替换:"Replacing",完成:"Done",待授权:"Needs approval","正在准备下载...":"Preparing download...","发现新版本 v{0}":"Update available: v{0}","最新 v{0}":"Latest: v{0}","当前 v{0}":"Current: v{0}","正在连接 GitHub Releases 检查版本信息...":"Checking GitHub Releases for updates...","包含稳定性改进与问题修复。":"Stability improvements and bug fixes.","当前发布尚未包含本平台自动安装包，请点击「发布页」手动下载。":"No automatic installer is available for this platform. Download it from the release page.","当前已是最新版本。":"You're up to date.","更新中...":"Updating...","已授权，继续安装":"Permission granted. Continue installation","前往下载 IPA":"Download IPA",立即下载并更新:"Download and update","检查中...":"Checking...",重新检查:"Check again",发布页:"Release page","暂无可用成员，请先登录网页账号或添加 API / CLI 成员。":"No members are available. Sign into a web account or add an API or CLI agent.","已自动过滤 {0} 个未登录或登录失效网页账号（已选 {1}/30）。":"Skipped {0} signed-out or expired accounts ({1}/30 selected).","支持网页账号与 API / CLI 混合协同（已选 {0}/30）。":"Combine web accounts with API and CLI agents ({0}/30 selected).","正在获取最新交流群二维码…":"Loading community QR codes…","QQ 交流群":"QQ community","QQ 交流 1群":"QQ group 1","QQ 交流 2群":"QQ group 2",QQ交流群二维码:"QQ community QR code",微信交流群:"WeChat community","微信交流 1群":"WeChat group 1","微信交流 2群":"WeChat group 2",微信交流群二维码:"WeChat community QR code","加入「Zenari」AI交流群":"Join the Zenari AI community","问题反馈 · 许愿新 AI 平台适配 · 交流多账号玩法":"Report issues, request AI integrations, or share tips on managing multiple accounts.","可扫码加入 QQ 群（群号 ）或微信群，也可直接加入 Telegram 群组。":"Scan a code to join QQ (group ) or WeChat, or join the Telegram group directly.","1群已满可加2群：QQ 2群  / 1群 ，或扫码加入微信群 / Telegram 群组。":"Group 1 is full — join Group 2: QQ  / Group 1 , or scan WeChat / join Telegram.","更新时间：{0}":"Updated: {0}","刷新中...":"Refreshing...",刷新二维码:"Refresh QR code","QQ 群号：":"QQ group ID: ","QQ 1群：":"QQ 1: ","QQ 2群：":"QQ 2: ",复制群号:"Copy group ID","Telegram 群组：":"Telegram group:","打开 Telegram 群":"Open Telegram group",复制链接:"Copy link","GitHub 讨论区":"GitHub Discussions","全部 {0} 个":"All {0}","已选 {0} / {1} 个":"{0} of {1} selected",收起:"Collapse",选择账号:"Select accounts",已登录:"Signed in",未登录:"Signed out",全选:"Select all",清空:"Clear","同步 / 导出账号：{0}":"Sync or export accounts: {0}","上传密文中...":"Uploading encrypted data...",重新生成:"Regenerate",生成随机加密中转码:"Generate encrypted relay code","不收集任何用户数据：每次同步均在本地随机生成一次性 256-bit 密钥进行 AES-256-GCM 端到端加密，密钥仅包含在二维码/同步串中，绝不上传服务端；服务端仅临时暂存纯密文，无法解密，3 分钟或拉取完成后立即销毁。":"Each transfer uses a random, single-use 256-bit AES-GCM key. The server receives only ciphertext and deletes it after retrieval or 3 minutes. The key is shared only through the QR code or sync string.","官网或自建 Cloudflare Worker 地址（https://...）":"Official or self-hosted Cloudflare Worker URL (https://...)","开启中...":"Starting...",重新开启:"Restart sharing",开启共享:"Start sharing","默认仅通过本地局域网点对点直连（3 分钟或最多 3 次拉取后自动关闭）。":"Shares directly over your local network. Sharing ends after 3 minutes or 3 downloads.","同步口令（留空自动生成 6 位数字 PIN）":"Sync passcode (leave blank for a random 6-digit PIN)",中转通道:"Relay",局域网地址:"Local network address",端到端加密:"End-to-end encryption",同步口令:"Sync passcode",销毁策略:"Deletion schedule",有效期:"Expires in",后自动销毁:" before automatic deletion",立即销毁并停止:"Stop and delete now",停止共享:"Stop sharing",打包内容:"Included data","{0} 个账号（含 {1} 个登录态）":"Accounts: {0} (with sessions: {1})","约 3 分钟 / 最多 {0} 次拉取{1}":"About 3 min / up to {0} downloads{1}",复制同步串:"Copy sync string","正在识别并同步...":"Scanning and syncing...",扫码直接同步:"Scan to sync","拉取中...":"Downloading...",拉取并合并:"Download and merge","作为发送端（生成临时加密共享）":"Send (create a temporary encrypted share)","启用官网 / Cloudflare 加密中转通道（默认关闭，跨网或开代理时可选）":"Use an encrypted relay for syncing across networks or proxies (off by default)","作为接收端（扫码或输入同步串拉取）":"Receive (scan a QR code or enter a sync string)","输入局域网地址或粘贴 maam-sync:// 同步串（支持局域网与中转码）":"Enter a local address or paste a maam-sync:// string",口令或二维码自动填入的端到端密钥片段:"Passcode or encryption key from the QR code","测试中...":"Testing...",测试连接:"Test connection","加密上传中...":"Encrypting and uploading...","加密上传到 WebDAV":"Encrypt and upload to WebDAV","拉取解密中...":"Downloading and decrypting...","从 WebDAV 拉取并合并":"Download and merge from WebDAV","每 {0} 分钟":"Every {0} min","保存中...":"Saving...",保存自动同步设置:"Save auto-sync settings","最近同步：{0}{1}":"Last sync: {0}{1}","WebDAV 服务器配置":"WebDAV server settings","支持坚果云、Nextcloud、AList / OpenList、NAS 等标准 WebDAV（公网需使用 HTTPS，局域网可用 HTTP）。连接或同步成功后会自动记住地址与凭据。":"Supports standard WebDAV services, including Nutstore, Nextcloud, AList, OpenList, and NAS devices. Use HTTPS on the internet or HTTP on your local network. A successful connection saves your server and credentials.","WebDAV 地址（如 https://dav.jianguoyun.com/dav/diehao/）":"WebDAV URL (e.g. https://dav.jianguoyun.com/dav/museprime/)","用户名 / 邮箱":"Username / email",应用密码:"App password","同步文件名（默认 maam-sync.maam）":"Sync filename (defaults to maam-sync.maam)",端到端加密上传与增量拉取:"Encrypted upload and incremental download","所有账号、时区、群聊与 Cookie（代理配置按上方开关决定）均在本地使用 AES-256-GCM 加密后上传，WebDAV 网盘仅保存密文（自动同步口令仅安全保存于本机，不上传服务端）；拉取采用增量合并，不删除本机已有账号。":"Accounts, time zones, chats, and cookies are encrypted with AES-256-GCM before upload. The proxy option above controls whether proxies are included. Your sync passphrase stays on this device. Downloads merge with existing accounts.","设置/输入端到端加密口令（至少 4 位，两端需一致）":"Encryption passphrase (at least 4 characters, same on both devices)",无感自动同步:"Automatic sync","启用后启动时自动拉取最新云端变更，账号/聊天/代理变动后后台静默加密推送（推送前先拉取合并远端更新防覆盖）。":"Download changes when the app starts and upload encrypted account, chat, or proxy changes in the background. Before uploading, the app downloads and merges the latest remote changes.",开启后台定时自动推送变更:"Schedule background uploads","应用启动时自动从 WebDAV 拉取并合并":"Download and merge from WebDAV at startup",自动同步中包含代理与代理池配置:"Include proxies and proxy pools in auto-sync","定时同步间隔（分钟）":"Sync interval (minutes)","导出中...":"Exporting...",导出备份:"Export backup","已保存：":"Saved:",打开文件位置:"Show file location","已加密 {0} 个账号（{1} 个含 Cookie）。{2}":"Encrypted {0} accounts ({1} with cookies). {2}","保存 .maam 文件":"Save .maam file",复制密文:"Copy encrypted data","已读取文件：{0}":"File loaded: {0}","导入中...":"Importing...",解密并导入:"Decrypt and import","导出加密备份（.maam）":"Export encrypted backup (.maam)","AES-256-GCM 端到端加密包含所有账号、时区、群聊与 Cookie 登录态（代理配置按上方开关决定）。":"The backup uses AES-256-GCM encryption and includes accounts, time zones, group chats, and session cookies. Use the option above to include proxies.","设置加密口令（至少 4 位）":"Encryption passphrase (at least 4 characters)",导入并解密备份:"Import and decrypt a backup","或直接在此粘贴 .maam 加密备份全文":"Or paste the contents of the encrypted .maam backup here",输入备份时的解密口令:"Enter the backup passphrase","，合并 {0} 个群聊":", group chats merged: {0}","，合并 {0} 个代理池":", proxy pools merged: {0}","（{0} 个 Cookie 写入跳过）":" (cookies skipped: {0})","同步成功：新增 {0} 个账号，更新 {1} 个账号，写入 {2} 个登录态{3}{4}{5}":"Sync complete: accounts added: {0}, updated: {1}, sessions imported: {2}{3}{4}{5}","扫码 / 局域网":"QR code / LAN","WebDAV 云同步":"WebDAV sync",加密备份文件:"Encrypted backup","同步 / 导出时包含账号代理与代理池配置（默认关闭，跨设备建议关闭）":"Include account proxy and pool settings in sync or export (off by default)",禁用:"Disabled",快捷键已生效:"Shortcut active",未激活:"Inactive",已禁用:"Disabled","5 分钟":"5 min","15 分钟":"15 min","30 分钟":"30 min",仅手动:"Manual only",应用设置:"App settings",桌面端设置:"Desktop settings",关闭主窗口时最小化到系统托盘:"Minimize to the system tray when closing the main window","自动审批权限请求（协议模式）":"Auto-approve permission requests in direct mode","自动审批权限请求（前台与后台保活账号）":"Auto-approve permission requests in active and background sessions","开启后，单聊/群聊协议模式的工具授权请求将自动允许，并跳过删除/退出/支付等高危操作。":"Automatically approves tool requests in direct and group chats, except sensitive actions such as deleting, signing out, or paying.","开启后，单聊/群聊协议模式与保活网页的工具授权请求将自动允许，并跳过删除/退出/支付等高危操作。":"Automatically approves tool requests in direct chats, group chats, and background web sessions, except sensitive actions such as deleting, signing out, or paying.","同代理仅保活当前账号（防多号同 IP 限流）":"Keep only one account active per proxy to reduce rate limits","开启后，未配独立代理或共用同一代理的同平台账号仅保持当前活跃窗口，切号自动释放旧窗口；关闭则恢复全部后台预热保活。":"For accounts on the same platform that share a connection, keep only the current window. Switching releases the old window. Turn this off to keep all background sessions warm.",已生效:"Active",注册失败:"Registration failed",未启用:"Off","在任意应用中按下快捷键即可显示或隐藏主窗口；托盘菜单可完全退出。":"Press the shortcut in any app to show or hide the main window. Use the tray menu to quit.","后台静默保活 / 额度检测间隔（分钟）":"Background session and quota check interval (minutes)","窗口切回与定时检查均受此间隔限制；设为 0 则仅手动刷新。":"This interval applies to refreshes on focus and timed checks. Set to 0 for manual refresh only.","全局呼出 / 隐藏快捷键":"Global show / hide shortcut","CommandOrControl+Shift+M（留空禁用）":"CommandOrControl+Shift+M (blank to disable)","多账号独立代理池（路由器模式）":"Per-account proxy pools","管理代理池 ({0})":"Manage pools ({0})","也可在账号列表顶部工具栏直接点击「代理池」，支持 HTTP / SOCKS5（含账密）与故障自动切换。":"Open Proxies from the account toolbar. Supports HTTP and SOCKS5 authentication and automatic failover.","协议接口抓包诊断（调试授权弹窗与上传）":"Capture protocol traffic for debugging approvals and uploads","开启后在右侧账号页面触发一次「允许/拒绝」或图片上传，再点击导出（自动脱敏 Cookie 与密钥）。":"Trigger an approval or image upload in an account, then export the capture. Cookies and keys are redacted automatically.",导出抓包:"Export capture",保存:"Save",字体与界面缩放:"Font & UI zoom",常用档位:"Presets",重置:"Reset","调整应用内字体与界面显示比例。":"Scale text and interface size across the app.","同步调整界面与内置网页字号，桌面端也支持 Cmd/Ctrl + +/-/0 快捷缩放，右侧网页支持 Ctrl + 滚轮微调。":"Scale text and UI together with embedded web pages. Also supports Cmd/Ctrl + +/-/0 on desktop and Ctrl + scroll inside pages.","启用协议直连加速（Hark / Muse / Cue / 小豆，失败自动回退 WebView）":"Use direct connections for Hark, Muse, Cue, and Xiaodou, with a WebView fallback","消息提醒与提示音（协议直聊 / 群聊回复）":"Notifications and sounds for direct and group replies",测试通知:"Test notification","AI 回复时弹出系统通知":"Show a system notification for AI replies","AI 回复时播放提示音":"Play a sound for AI replies",提示音音量:"Sound volume",试听:"Preview",内置音效:"Built-in sounds",内置:"Built-in",清脆琉璃:"Crystal",轻快气泡:"Bubble Pop",温暖木琴:"Marimba",柔和钢琴:"Soft Piano",通知音效:"Alert sound",默认提示音:"Default chime",选择音频:"Choose audio",恢复默认:"Reset default","内置 4 套通知音效，也可上传 MP3 / WAV / M4A / OGG 自定义音频（2MB 以内）。":"Includes 4 built-in alert sounds, or upload a custom MP3 / WAV / M4A / OGG file (up to 2 MB).","自定义通知音文件过大，请选择 2MB 以内的音频":"Custom alert sound is too large; choose an audio file under 2 MB.","请选择 MP3 / WAV / OGG / M4A 等常见音频文件":"Choose a supported audio file (MP3, WAV, OGG, M4A, etc.).","读取音频文件失败，请重试":"Failed to read the audio file. Please try again.",自定义通知音:"Custom alert sound",仅窗口后台或非当前会话时提醒:"Notify only in the background or outside the active chat","覆盖协议直聊与群聊 AI 回复，可随时关闭通知或声音；网页模式不触发。":"Applies to direct and group chat replies. You can turn off notifications or sounds at any time.",取消:"Cancel",账号设置:"Account settings","备注名称（留空则自动获取登录邮箱）":"Display name (blank to use the sign-in email)","备注名称（留空保留原备注）":"Display name (blank to keep the current name)","[手动] {0}":"[Manual] {0}","代理池 · {0}":"Proxy pool · {0}","代理池 · {0} [动态]":"Proxy pool · {0} [Rotating]","切换中...":"Rotating...","换 IP":"Rotate IP","已为当前账号分配新会话标识，可点击「测速查IP」验证新出口":"Assigned a new session ID. Run Test and check IP to verify.","代理方式（绑定代理池或使用独立代理）":"Proxy route (choose a pool or a dedicated proxy)","不使用代理池（独立代理 / 系统直连）":"No pool (dedicated proxy or system network)","探测中...":"Checking...",测速查IP:"Test and check IP","池内指定节点（可选，默认按账号自动分散）":"Pinned node (optional; auto-assigned by account by default)","自动分配（故障自动切换）":"Automatic assignment (with failover)","独立代理（HTTP / HTTPS / SOCKS5，留空使用系统网络）":"Dedicated proxy (HTTP / HTTPS / SOCKS5, blank for the system network)","http:// / https:// / socks5://user:pass@ip:port":"http:// / https:// / socks5://user:pass@ip:port","请输入有效的代理地址（http://、https:// 或 socks5://，支持 user:pass@主机:端口）":"Enter a valid proxy URL (http://, https://, or socks5://, optional user:pass@host:port)","固定节点后该账号优先走所选节点；若全部池节点挂掉则拦截直连。点击「测速查IP」可实时验证命中节点与出口 IP。":"A pinned node is tried first. If all pool nodes fail, the app blocks direct access. Run the test to verify the selected node and exit IP.","仅作用于内嵌页面与协议直连（外部浏览器与更新检查不走此代理）；支持 Resin 粘性模板 {0}、{1}、{2}。":"Applies to in-app pages and direct connections. External browsers and update checks use their own connection. Resin supports {0}, {1}, and {2}.","通过 WebView2 原生接口按账号独立生效，留空则使用系统时区。":"Sets a separate time zone per account using WebView2. Leave blank for the system time zone.","文档加载前注入该账号独立页面，支持夏令时，留空则使用系统时区。":"Sets the account's time zone before pages load and supports daylight saving time. Leave blank for the system time zone.","原生轻量单聊模式（直接用协议卡片对话并释放右侧 WebView 内存；遇到授权确认或复杂网页操作时可随时切回网页端）":"Use lightweight chat to free WebView memory. Switch back to the web view for approvals or advanced actions.","导入 Cookie（可选，支持从 Chrome 等浏览器登录后粘贴）":"Import Cookie (optional; paste from a signed-in browser)","导入 Cookie（支持从 Chrome 等浏览器登录后粘贴）":"Import Cookie (paste from a signed-in browser)","留空则创建后手动登录；粘贴 Cookie 后点击「创建并打开」将直接导入并登录。":"Leave blank to sign in after creating the account. Paste a Cookie to sign in when you create and open it.","导入 Cookie":"Import Cookie","适用于 Google OAuth 无法在内置窗口直接登录的场景；导入后自动刷新当前账号。":"Use this when Google sign-in is unavailable in the embedded window. Importing refreshes this account.","确认清空？":"Clear session data?",清空登录缓存:"Clear sign-in data","创建中...":"Creating...",创建并打开:"Create and open",备注名称:"Display name","自定义时区（留空跟随系统）":"Custom time zone (blank for system default)","IANA 时区（例如 America/New_York、Asia/Tokyo）":"IANA time zone (e.g. America/New_York or Asia/Tokyo)","粘贴 Cookie 请求头（a=1; b=2）、Netscape cookies.txt 或浏览器导出的 JSON 数组...":"Paste a Cookie header (a=1; b=2), Netscape cookies.txt, or exported JSON...",直连:"Direct","编辑「{0}」":"Edit “{0}”",创建群聊:"Create group chat","当前没有可用成员，可登录网页或点击右上角添加 API / CLI":"Sign into a web account or add an API / CLI agent to get started.","群聊名称（如：产品头脑风暴）":"Group name (e.g. Product brainstorm)",群聊名称:"Group name","选择参与群聊的网页账号或 API / CLI 成员":"Choose web accounts or API / CLI agents for the group","+ 管理 API/CLI":"+ Manage API / CLI","所有被 @ 唤醒的成员在首次进入或配置变更后自动增量同步此上下文，API / CLI 成员每轮自动携带。":"Mentioned members receive this context on first use and when it changes. API and CLI agents receive it on every turn.","例如：项目采用 Tauri + Rust + TypeScript；核心约束是低内存；当前正在排查…":"E.g. This project uses Tauri, Rust, and TypeScript. Keep memory usage low. We're investigating…","/8000 字符 · 也可点消息「沉淀上下文」或顶部「沉淀本轮结论」":"/8000 characters · Save context from a message or the latest round","暂未添加共享技能，可点击上方预设或下方自定义添加。":"No shared skills yet. Select a preset or add one below.",删除:"Delete",编辑共享技能:"Edit shared skill",添加自定义技能:"Add custom skill",取消编辑:"Cancel editing",更新技能:"Update skill","+ 添加技能":"+ Add skill","预设：":"Presets:","技能名称（如：代码审查规范）":"Skill name (e.g. Code review guidelines)","简短说明（选填）":"Short description (optional)","输入注入给各 AI 成员的技能指令原文…":"Enter the instructions to share with AI members…","无状态直连（每轮携带完整上下文）":"Stateless direct chat (includes all context on each turn)","已绑定专属会话 · {0}":"Linked conversation · {0}",重置会话:"Reset conversation","首次发消息时自动创建专属会话（不污染日常聊天）":"Creates a separate conversation when you first send a message here.","成员分工（如：前端性能优化与交互评审）":"Member role (e.g. Review frontend performance and interactions)",暂无成员:"No members yet","配置各成员专属分工指令，并可查看/重置网页成员绑定的群聊独立会话 URL。":"Set each member's role and view or reset the web conversation linked to this group.","正在读取规则…":"Loading rules…","声明式网站适配器（内置 Muse / Hark 规则，可按需热覆盖选择器）与 Fetch/SSE 只读挂钩协同工作。":"Override site selectors for the built-in Muse and Hark adapters. The adapters work with read-only Fetch and SSE hooks.","覆盖规则文件（保存即热生效，无需重编译）：":"Rule overrides take effect when saved:",恢复内置默认:"Restore defaults",保存并热生效:"Save and apply rules",保存配置:"Save settings","共享上下文 & 技能 · {0}":"Context and skills · {0}","共享技能 ({0})":"Shared skills ({0})","分工 &amp; 会话":"Roles & sessions","站点规则{0}":"Site rules{0}","暂未配置 API 或本地 CLI 成员，可点击下方预设或手动添加。":"No API or local CLI agents yet. Select a preset or add one manually.",单聊:"Chat","Base URL（例如 https://api.deepseek.com/v1 或 http://127.0.0.1:11434/v1）":"Base URL (e.g. https://api.deepseek.com/v1 or http://127.0.0.1:11434/v1)","API Key（本机 Ollama 可留空）":"API key (optional for local Ollama)","模型名称（例如 gpt-4o / deepseek-chat / qwen2.5:14b）":"Model name (e.g. gpt-4o, deepseek-chat, or qwen2.5:14b)","CLI 命令（例如 claude / codex / gemini）":"CLI command (e.g. claude, codex, or gemini)","命令参数，空格分隔（例如 -p 或 exec {prompt}；无 {prompt} 时走 stdin）":"Space-separated arguments (e.g. -p or exec {prompt}). Without {prompt}, the app uses stdin.","工作目录（选填，例如 /Users/name/project）":"Working directory (optional, e.g. /Users/name/project)",编辑成员:"Edit member",新增直连成员:"Add agent",更新成员:"Update agent","+ 保存成员":"+ Save agent","API / 本地 CLI 混合成员":"API and local CLI agents","配置直连 OpenAI 兼容接口或本地 CLI（如 Claude Code / Codex），与网页端账号混编入同一个群聊。":"Connect an OpenAI-compatible API or a local CLI such as Claude Code or Codex to use alongside web accounts in group chats.","快速填充：":"Presets:","群聊显示名称（如：Claude-Code / DeepSeek）":"Display name in chat (e.g. Claude Code or DeepSeek)","删除群聊「{0}」":"Delete group “{0}”","将删除该群聊及本地群聊记录。各成员账号与原生网页历史不受影响。":"This deletes the group and its local chat history. Member accounts and their web chat history are kept.",确认删除:"Confirm deletion",测速中:"Testing",受限:"Restricted",限流:"Rate limited",鉴权:"Auth",超时:"Timeout",失败:"Failed",订阅节点:"Subscription",手动节点:"Manual nodes","手动节点列表（HTTP / SOCKS5）":"Manual nodes (HTTP / SOCKS5)","按「{0}」入口真实测速":"Test using {0}","测速中...":"Testing...",测速:"Test speed","解析中...":"Parsing...",拉取解析:"Fetch nodes",仅留可用:"Keep working nodes",按延迟:"By latency","无匹配「{0}」的节点":"No nodes match “{0}”","按地区/关键词过滤，如：美国|日本|新加坡":"Filter by region or keyword, e.g. US|Japan|Singapore",仅选匹配:"Select matches","支持 vmess / vless / ss / trojan / hysteria2 / tuic / anytls。仅监听本机随机端口供绑定账号使用，不改系统代理。":"Supports VMess, VLESS, SS, Trojan, Hysteria2, TUIC, and AnyTLS. Uses a random local port for linked accounts and keeps the system proxy settings intact.","粘贴机场订阅链接（Clash / Base64）或 vless:// / ss:// 节点链接":"Paste a proxy subscription URL (Clash / Base64) or a vless:// or ss:// link",暂无可绑定账号:"No accounts to link",已在账号设置中固定此节点:"Pinned in account settings","固定:{0}":"Pinned: {0}",删除此池:"Delete pool",保存并应用:"Save and apply","路由器代理池（多对多绑定）":"Proxy pool (shared across accounts)",新建代理池:"New proxy pool","+ 新建池":"+ New pool",代理池名称:"Proxy pool name","例如：美西住宅池":"E.g. US West residential","联动默认时区（可选）":"Default time zone for linked accounts (optional)","如 America/Los_Angeles（新绑定账号自动应用）":"E.g. America/Los_Angeles (applied to new linked accounts)","绕过系统 TUN 直连节点（避免与小火箭/Clash 双层代理）":"Bypass system TUN to avoid double proxying with Shadowrocket or Clash","开启 IPv6 双栈支持（允许节点与 DNS 解析 IPv6）":"Enable IPv6 dual-stack (allow IPv6 nodes and DNS resolution)","动态轮换模式（按请求/连接自动换 IP，适配住宅动态代理；同代理保活不冲突）":"Dynamic rotating mode (new IP per request/connection for residential proxies; exempt from same-proxy keep-alive limits)","支持纯动态入口（如 socks5://user:pass@host:1000）及模板占位符：{0}（按账号粘性会话，可一键换 IP）、{1}（按连接随机换 IP）":"Supports rotating gateways (e.g. socks5://user:pass@host:1000) and placeholders: {0} (sticky per account, rotatable), {1} (random per connection).","批量绑定账号（已选 {0} / {1}）":"Link accounts ({0} of {1} selected)",仅未配代理:"Only without a proxy","支持端口区间与 Resin 粘性会话模板：用户名可用 {0}（自动派生为 {1}）、{2}、{3}、{4}。故障时自动切换池内节点，全部不可用时拦截保护不走直连。":"Supports port ranges and Resin sticky sessions. Usernames can use {0} (expands to {1}), {2}, {3}, or {4}. If a node fails, the app tries another. If all nodes fail, it blocks direct access.","平台.账号ID":"platform.accountID","添加中...":"Adding...","+ 添加自定义站点":"+ Add custom site",暂未添加自定义站点:"No custom sites yet",自定义隔离网页站点:"Custom isolated sites","添加任意 AI 网站（需 HTTPS），享受多号 Cookie 隔离与独立代理路由。":"Add any HTTPS AI site with separate cookies and proxy routing for each account.","常用站点预设：":"Site presets:","站点名称（如 ChatGPT）":"Site name (e.g. ChatGPT)","简称（如 GPT）":"Short name (e.g. GPT)","入口网址（如 https://chatgpt.com/）":"Entry URL (e.g. https://chatgpt.com/)","附加 OAuth 登录域名（逗号分隔，如 accounts.google.com，可选）":"Additional sign-in domains, comma-separated (optional, e.g. accounts.google.com)","暂无模板，可在下方新增。":"No templates yet. Add one below.",编辑模板:"Edit template",新增模板:"New template",保存修改:"Save changes","+ 新增模板":"+ New template","Prompt 快捷指令模板":"Prompt shortcuts",在直聊或群聊输入框键入:"In a direct or group chat, type","即可按指令缩写过滤并一键插入模板内容。":"to find a prompt by its shortcut and insert it.","指令缩写（如 sum / tr / code）":"Shortcut (e.g. sum / tr / code)","模板名称（如 总结要点）":"Template name (e.g. Summarize key points)","输入提示词正文内容…":"Enter the prompt text…",刷新全部额度:"Refresh all quotas","一键切至「{0}」":"Switch to “{0}”",去处理:"Review","需要关注的账号 ({0})":"Accounts that need attention ({0})","当前筛选条件下暂无账号。":"No accounts match the current filters.",已失效:"Expired",状态异常:"Error",正常:"Normal",已耗尽:"Used up","重置: {0}":"Reset: {0}","有效/未知":"Valid or unknown",切换:"Switch","平台 / 账号":"Platform / Account",登录态:"Sign-in","额度 / 重置":"Quota / Reset","Cookie 有效期":"Cookie expiry",操作:"Actions","集中监控全平台账号额度、重置时间与 Cookie 有效期，异常状态支持一键切到最佳可用号。":"Check account quotas, reset times, and cookie expiry across platforms. Switch to the best available account when needed.",总账号:"Total accounts",可用账号:"Available","限额 / 异常":"Limited or failed","Cookie 临期/过期":"Cookie expiring / expired",全部状态:"All statuses",仅可用:"Available only","仅告警 ({0})":"Alerts only ({0})",全平台:"All platforms","移除「{0}」":"Remove “{0}”","将关闭该视图并彻底清除本机独立浏览资料（Cookie 与存储）。云端账号及历史对话仍由官方保留。":"This closes the view and deletes its local browsing data, including cookies and storage. Your service account and chat history are kept.",确认移除:"Confirm removal",快捷切号:"Quick switch","未配置独立代理（使用系统网络）":"No dedicated proxy. Using the system network.","代理池「{0}」检测中…":"Checking proxy pool “{0}”…","独立代理检测中… ({0})":"Checking dedicated proxy… ({0})",已连通:"Connected","代理正常 · {0} ({1})":"Proxy connected · {0} ({1})","代理异常 · {0} ({1})":"Proxy error · {0} ({1})","时区：{0}":"Time zone: {0}","加载中…":"Loading…","正在加载…":"Loading…","登录已失效，点击进入重新登录":"Session expired. Open the account to sign in again.","登录已失效，请在右侧重新登录":"Session expired. Sign in again on the right.","尚未登录，点击前往登录":"Signed out. Click to sign in.","登录已失效，点击重新登录":"Session expired. Click to sign in again.",清理重登:"Clear session and sign in again",登录后自动同步额度:"Quota syncs after sign-in","正在同步额度明细…":"Syncing quota details…",已开启原生轻量单聊:"Lightweight chat enabled",轻量:"Light",未获取到邮箱:"Email unavailable",手动改名:"Rename",上移:"Move up",下移:"Move down",强制刷新页面:"Force refresh","当前为原生轻量单聊，点击切回网页端":"Using lightweight chat. Click to switch to web mode.","开启原生轻量单聊（省内存防遮挡）":"Enable lightweight chat to use less memory",切换原生轻量单聊:"Toggle lightweight chat",从本机移除:"Remove from this device","归属 {0}":"Assign to {0}","检测到 UUID 归属冲突（{0}…），请选择保留归属服务：":"Account ID {0}… is used by multiple services. Choose which service keeps it:",发起群聊:"New group chat","API / CLI 成员":"API / CLI agents","[待授权] {0}":"[Needs approval] {0}","我: {0}":"Me: {0}","{0}: 排队等待回复…":"{0}: Waiting to reply…","{0} 正在回复…":"{0} is replying…","{0} 位成员 · 点击开始群聊":"Members: {0} · Open chat",回复中:"Replying",发送失败:"Send failed","[失败] {0}":"[Failed] {0}","正在回复…":"Replying…",尝试切换为全部或更换关键词:"Choose All or try another search",点击下方按钮切回全部会话:"View all conversations below",未找到匹配的对话或聊天记录:"No matching conversations or messages",暂无对话与账号:"No conversations or accounts yet",换个关键词试试:"Try a different search","点击右上角 + 新增 AI 账号或发起多账号群聊":"Tap + to add an AI account or start a group chat",前往联系人:"Go to Contacts",快捷菜单:"Quick menu","搜索对话、账号或群聊":"Search conversations, accounts, or groups",无匹配群聊:"No matching group chats","暂无群聊，点击右侧 + 创建":"No groups yet. Tap + to create one.",成员:"Members","{0}人":"Members: {0}",编辑群成员与名称:"Edit group name and members",我的群聊:"My group chats",删除自定义站点:"Delete custom site","暂无账号，点击右侧 + 新增":"No accounts yet. Tap + to add one.",新增账号:"Add account","暂无外部成员，点击「管理」添加 OpenAI API":"No agents yet. Tap Manage to add an OpenAI API.",管理:"Manage",联系人:"Contacts",搜索账号或群聊:"Search accounts or groups","{0} 提醒":"{0} notifications",代理池管理:"Proxy pools",为协议请求与账号分配代理池:"Assign pools to direct connections and accounts","自动审批 · 协议直连 · 代理池":"Approvals · Direct connections · Proxies","自动审批 · 协议直连":"Approvals · Direct connections","{0} 个账号 · {1} 个群聊 · {2} 个 API/CLI":"Accounts: {0} · Groups: {1} · API/CLI: {2}",账号与协作:"Accounts and collaboration",额度与登录态看板:"Quota and sign-in dashboard","剩余额度、Cookie 有效期总览与一键切换":"Check quotas and cookie expiry, and switch accounts","添加 ChatGPT / Claude / Gemini 或任意 AI 网站":"Add ChatGPT, Claude, Gemini, or another AI site","在对话输入 / 快速调用常用提示词":"Type / in chat to use a saved prompt","局域网 / WebDAV / 文件导入导出":"LAN / WebDAV / File import and export","API / CLI 外部成员":"API / CLI agents","OpenAI 兼容接口成员管理":"Manage OpenAI-compatible agents",发起多账号群聊:"Start a multi-account group chat","多模型并行 / 评审 / A2A 接力":"Parallel chat / Review / A2A relay",偏好与系统:"Preferences and system",外观主题:"Appearance","AI 交流群":"AI community","QQ 群  · 微信群 · Telegram 群":"QQ · WeChat · Telegram","正在下载：{0}":"Downloading: {0}","下载完成：{0}":"Download complete: {0}","下载失败：{0}{1}":"Download failed: {0}{1}",在文件夹中显示:"Show in folder",关闭下载提示:"Dismiss download notice",已复制:"Copied","> 导出时间：{0}":"> Exported: {0}",助手:"Assistant","- 附件：{0} ({1})":"- Attachment: {0} ({1})","> 状态说明：{0}":"> Status: {0}","已导出至：{0}":"Exported to: {0}","已导出 Markdown（并复制到剪贴板）":"Markdown exported and copied to the clipboard",未找到匹配消息:"No matching messages","关键词「{0}」无命中结果。":"No results for “{0}”.",图片:"Image",附件:"Attachment",复制:"Copy","思考中…":"Thinking…","输入中…":"Typing…",待授权确认:"Waiting for approval",需重新授权:"Sign in again",生成图片:"Generated image",查看附件:"View attachment","已建立连接，正在思考…":"Connected. Thinking…","正在输入回复内容…":"Writing a reply…",切回网页端处理:"Open web view",需要授权确认:"Approval required",重试:"Retry",停止:"Stop",移除附件:"Remove attachment","附加图片或文件（单次最多 6 个，单文件 ≤ 50MB）":"Attach images or files (up to 6 files, 50 MB each)","附加图片或文件（≤ 50MB 直接上传，> 50MB 自动按本地路径引用；最多 6 个）":"Attach images or files (≤ 50 MB uploaded; > 50 MB referenced by local path; up to 6)","文件「{0}」超过 50MB，请点击「+」选择以本地路径附加":"“{0}” exceeds 50 MB. Click “+” to attach it by local file path.","加入 AI 交流群":"Join AI Community",社区:"Community","Token 赞助支持":"Sponsor Tokens",赞赏:"Sponsor",消息列表排序:"Chat list sorting",固定顺序:"Fixed order",新消息置前:"Recent first","保持手动拖拽排定的顺序，不随新消息跳动；置顶会话始终优先":"Keep your manual drag-and-drop order without jumping on new messages; pinned chats always stay on top.","保持手动长按拖动排定的顺序，不随新消息跳动；置顶会话始终优先":"Keep your manual long-press drag order without jumping on new messages; pinned chats always stay on top.","有新消息自动跳到最上方；置顶会话始终优先":"Automatically move chats with new messages to the top; pinned chats always stay on top.","当前：新消息置前（点击切回固定顺序）":"Current: Recent first (click to switch to fixed order)","当前：固定顺序，可拖动排序（点击切为新消息置前）":"Current: Fixed order, draggable (click to switch to recent first)",最近:"Recent",固定:"Fixed","切换平台页（第 {0}/{1} 页，点击翻页）":"Switch platform page ({0}/{1}, click to turn page)",路径:"Path","给 {0} 发消息（支持图片/文件拖入或粘贴，Enter 发送，Shift+Enter 换行）":"Message {0} (drop or paste images/files. Enter sends, Shift+Enter adds a line.)","给 {0} 发消息…":"Message {0}…",当前对话:"Current chat",清空当前对话记录:"Clear this chat history","{0} · {1} 条消息":"{0} · Messages: {1}",删除话题:"Delete topic","历史话题 ({0})":"Past topics ({0})","进行中 · {0} 条消息":"In progress · Messages: {0}",切换历史话题:"Switch topic","话题({0})":"Topics ({0})",搜索当前对话:"Search this chat","导出为 Markdown":"Export as Markdown",新对话:"New chat",返回:"Back",历史话题:"Past topics","匹配 {0} / {1}":"Matches: {0} / {1}","搜索当前对话消息内容…":"Search messages in this chat…","发送中…":"Sending…",发送:"Send","管理 / 插入 Prompt 模板（输入 / 也可呼出）":"Manage or insert a prompt (type / to open)","OpenAI API 直连":"OpenAI API connection","本地 CLI 直连":"Local CLI connection",配置:"Configure","{0} 单聊已就绪":"{0} is ready to chat","直接与该 OpenAI 兼容接口流式对话，支持多轮上下文、Markdown 渲染与文件附件。":"Stream responses from this OpenAI-compatible endpoint with conversation context, Markdown, and file attachments.","直接调用本地 CLI 成员对话（桌面端支持实时输出与停止中断）。":"Chat with a local CLI agent. Desktop supports live output and cancellation.","代理池：{0}":"Proxy pool: {0}",协议通道已连接:"Connected",轻量协议模式:"Lightweight mode",待扫码登录:"Scan to sign in","待导入 Cookie":"Cookie required",待验证登录:"Waiting for sign-in verification",待授权登录:"Sign-in required","验证中...":"Verifying...",验证并写入:"Verify and save","粘贴 Cue Token / 回调 URL / Cookie":"Paste Cue Token / Callback URL / Cookie","粘贴 cue://...token=...、cue_session_id 或 Cookie JSON":"Paste a cue://...token=... link, cue_session_id, or Cookie JSON","额外 {0}":"Extra {0}","日 {0}%":"Day {0}%","月 {0}%":"Mo {0}%","5h {0}%":"5h {0}%","周 {0}%":"Wk {0}%",周满:"Wk cap",周:"Wk","已用 {0}%":"Used {0}%","+额外":"+Extra","额外 {0}%":"Extra {0}%",点击开始对话:"Click to start chatting",在线可用:"Available",额度偏低:"Low quota","代理：{0}":"Proxy: {0}","校验中...":"Verifying...",刷新额度与连接状态:"Refresh quota and connection",重授:"Sign in","{0} 原生协议通道":"{0} direct connection","⚡ 原生协议":"⚡ Direct",切换为网页隔离模式:"Switch to isolated web mode","当前账号额度已耗尽{0}，建议切换同平台有余量账号。":"This account has used up its quota{0}. Switch to an account on the same platform with quota left.",一键智能切号:"Smart switch","{0} 原生单聊已就绪":"{0} direct chat is ready","{0} 原生轻量单聊已就绪":"{0} lightweight chat is ready","直接发送消息即可与当前账号一对一对话，支持流式协议回复；也可切到左侧「群聊」多模型协同。":"Message this account directly with streaming replies, or add it to a group chat to work with multiple agents.","已直连小豆 App 原生协议，支持实时流式单聊与多 Agent 群聊协作；无需打开任何网页。":"Connected to Xiaodou for live direct conversations and multi-agent group chats.","当前已关闭右侧网页视图以节省内存并避免跳转遮挡；涉及授权确认或复杂网页操作时，可随时点击右上角「切回网页端」。":"The web view is closed to save memory. Open it again for approvals or advanced actions.",退出:"Sign out","已扫码，请在手机端确认登录":"Code scanned. Confirm sign-in on your phone.","正在同步小豆账号信息…":"Syncing your Xiaodou account…","正在获取小豆登录二维码…":"Getting the Xiaodou sign-in QR code…","请使用手机抖音 / 豆包 / 小豆 App 扫码":"Scan with Douyin, Doubao, or Xiaodou on your phone","点击下方按钮打开小豆官方安全认证窗口，使用手机号 + 验证码登录；成功后自动关闭窗口并切入纯原生小豆对话。":"Open Xiaodou's sign-in window and enter your phone number and verification code. The window closes when sign-in is complete.","手机号 + 验证码登录":"Sign in with phone number","已完成登录，立即同步":"Already signed in? Sync now",小豆登录二维码:"Xiaodou sign-in QR code","✓ 已扫码":"✓ Scanned",请在手机确认:"Confirm on your phone",二维码已过期:"QR code expired",已取消登录:"Sign-in canceled",获取失败:"Could not load the code",验证并登录:"Verify and sign in","导入 Cookie（支持 Netscape / JSON / Cookie Header）":"Import Cookie (Netscape, JSON, or Cookie Header)","粘贴包含 sessionid / sid_tt 的 Cookie...":"Paste a Cookie containing sessionid or sid_tt...",小豆协议账号:"Xiaodou account","协议代理：":"Connection proxy:","小豆为纯原生协议通道（无需打开豆包网页端）。请选择手机号验证码、手机扫码或导入 Cookie 完成登录。":"Sign in to Xiaodou with a phone verification code, QR code, or imported Cookie.",小豆登录方式:"Xiaodou sign-in method",手机验证码:"Phone code",扫码登录:"QR code","Cookie 导入":"Import Cookie","正在等待默认浏览器授权...":"Waiting for sign-in in your browser...",打开默认浏览器登录:"Sign in with your default browser",手动打开登录页:"Open sign-in page",打开系统浏览器登录:"Sign in with your browser","Cue 协议账号":"Cue account","ChatGPT · Dot 协议账号":"ChatGPT Dot account","粘贴回调 / Token":"Paste callback / token","粘贴回调 URL / OpenAI Token":"Paste callback URL or OpenAI token","粘贴 http://localhost:1455/auth/callback?code=... 或 Access Token":"Paste http://localhost:1455/auth/callback?code=... or an access token","已通过 OpenAI 官方 OAuth 授权直连 ChatGPT Dot，支持实时流式单聊与多 AI 群聊协同；无需打开网页。":"Connected to ChatGPT Dot via OpenAI OAuth for streaming direct and group chats.","请在打开的系统浏览器中完成 OpenAI / ChatGPT 登录授权；完成后将自动回调 localhost:1455 并接入 Dot 原生协议。":"Complete OpenAI sign-in in your browser. It will redirect to localhost:1455 and connect Dot automatically.","OpenAI 已禁止内嵌 WebView 登录；点击下方按钮将在系统浏览器完成官方 OAuth 授权并自动回传凭据（支持多号无痕登录与代理线路）。":"OpenAI blocks embedded WebViews. Sign in via your system browser using official OAuth (supports incognito windows and proxies).",重新打开浏览器:"Reopen browser","复制授权链接（无痕多号）":"Copy auth link (incognito)",取消等待:"Cancel","正在发起授权...":"Starting sign-in...",打开系统浏览器授权登录:"Sign in with browser (OAuth)","手动粘贴回调 / Token":"Paste callback / token","浏览器未自动跳回？手动粘贴回调链接 / Token":"Didn't redirect back? Paste callback URL or token","已复制 OpenAI 授权链接，可粘贴到无痕窗口登录":"Copied OpenAI sign-in URL. Paste it into an incognito window.","请先粘贴回调 URL 或 OpenAI Access Token":"Paste a callback URL or OpenAI access token first","Cue 无网页端应用；点击下方按钮将拉起系统授权弹窗，完成后自动回传凭据。":"Open the system sign-in window. The app receives your session automatically when you finish.","Cue 无网页端应用；点击下方按钮将在系统默认浏览器新建标签页授权（可复用 Chrome 已登录的 Google 账号），完成后自动回传凭据。":"Sign in using your default browser. You can reuse a Google account already signed in to that browser.","Cue 无网页端应用；请先点击打开系统浏览器完成登录，再粘贴 cue_session_id 或回调链接接入协议通道。":"Sign in using your browser, then paste the cue_session_id or callback link.","正在加载「{0}」":"Loading “{0}”","首次打开正在渲染 {0} 页面，加载完成后再次切换将瞬间直达…":"Opening {0} for the first time. Future switches will be faster.","正在等待系统浏览器完成 Google 授权…":"Waiting for Google sign-in in your browser…","请在默认浏览器中选择 Google 账号并确认返回「Zenari」，授权完成后将自动接入原生协议单聊。":"Select a Google account and confirm returning to Zenari to start chatting.",返回登录页:"Back to sign-in",重新打开默认浏览器:"Reopen default browser","粘贴 Token":"Paste Token","正在等待系统浏览器完成授权…":"Waiting for sign-in in your browser…","请在默认浏览器中选择登录账号，授权完成后将自动同步会话并返回「Zenari」。":"Choose an account in your browser. Your session will sync when you return to Zenari.","{0} · 待接入":"{0} · Coming soon","首版暂未启用应用内嵌会话。访问官网不会覆盖上次已打开的账号记录。":"You can visit the official site while keeping your current account selection.","打开 {0} 官网":"Open the {0} website","从左侧选择一个账号进入对话，或新建账号开启独立隔离登录。":"Select an account on the left to start chatting, or add one to start a separate session.","+ 新增 {0} 账号":"+ Add {0} account","群聊 {0}":"Group chat {0}",全体成员:"All members",复制代码:"Copy code",初稿:"Draft",综合定稿:"Final draft",交叉评审:"Cross-review"," · 评审流（初稿 → 评审 → 定稿）":" · Review (draft → review → final)"," · A2A接力（最多 {0} 跳）":" · A2A relay (up to {0} hops)","检测到 @全体成员：将按排队限流向全员转发{0}":"@all detected. Messages will be queued for all members{0}","{0}(自动)":"{0} (auto)","检测到正文 @，评审流顺序：{0}":"Mentions found. Review order: {0}","{0}(自动选号)":"{0} (auto-select)","检测到正文 @{0}：将同时转发给 {1}{2}":"Sending to @{0} and {1}{2}","检测到正文 @{0}：将仅转发给被提及成员{1}":"Sending only to @{0}{1}","{0}(自动按额度选号)":"{0} (auto-select by quota)","评审流顺序：{0}":"Review order: {0}","仅向 {0} 发送{1}":"Send only to {0}{1}","评审流模式：按成员顺序串行执行（初稿 → 交叉评审 → 综合定稿）；按顺序点选上方成员或在正文按顺序 @ 可自定义先后顺序":"Review runs in member order (draft → cross-review → final). Select members or mention them in the order you want.","A2A 接力模式：成员回复正文包含 @成员 将自动触发下一跳（上限 {0} 跳）":"In A2A relay, a mention in a reply triggers the next hop (limit: {0}).","向全体成员发送（输入 @ 可点名，Enter 发送，Shift+Enter 换行）":"Send to all members. Use @ to mention someone, Enter to send, and Shift+Enter for a new line.","创建你的跨服务 AI 群聊":"Start a cross-platform AI group chat","支持 Muse / Hark / Cue 网页账号与 OpenAI API / 本地 CLI 混编入群，内置并行、评审流、A2A 接力与独立会话绑定。":"Combine Muse, Hark, or Cue with OpenAI APIs and local CLIs. Use parallel chat, review, or A2A relay with separate conversations.","+ 创建群聊":"+ Create group chat",群聊已就绪:"Group chat is ready","可在下方切换「并行」「评审流」或「A2A 接力」协作模式；输入 @ 可模糊点名，网页成员将自动绑定独立专属会话。":"Choose Parallel, Review, or A2A Relay below. Use @ to mention a member. Web accounts use separate chats.",复制消息:"Copy message",沉淀到共享上下文:"Save to shared context",候场中:"Queued",需重新登录:"Sign in again",发送受阻:"Blocked",提交待确认:"Awaiting delivery confirmation",等待派单:"Waiting for assignments",继续指挥:"Continue coordination",重新汇总:"Summarize again","本轮仍有成员在执行或待确认，请处理后再汇总":"Some members are still working or awaiting approval. Resolve this before summarizing.",请先完成前序评审阶段:"Complete the preceding review stages first.",点击查看大图:"View full image","正在协调成员次序，稍后接入发言…":"Queued behind other members…","已收到问题，正在组织思路…":"Preparing a reply…",同步最新回复:"Sync latest reply","同步最新回复（不重发）":"Sync latest reply without resending","检测到安全授权弹窗，请切到该账号确认后重试":"Approval is required. Open the account to approve, then retry.","同步中…":"Syncing…",同步回复:"Sync reply","前往该账号授权 →":"Open account to approve →",检查配置:"Check settings",前往查看:"View","点击编辑「{0}」配置":"Edit settings for “{0}”","点击切换到「{0}」原生会话页":"Open the session for “{0}”",由渠道按剩余额度自动选号:"Pick an account automatically by quota",自动选号:"Auto-select account","已选 {0} 项":"Selected: {0}",自动:"Auto",搜索群聊消息:"Search group messages",共享上下文与技能:"Shared context and skills","知识库{0}":"Knowledge{0}","点击编辑「{0}」直连配置":"Edit the direct connection for “{0}”","已绑定群专属会话 · 点击进入「{0}」({1}) 页面":"Linked group chat · Open “{0}” ({1})","点击进入「{0}」({1}) 原生会话页":"Open the session for “{0}” ({1})",会话:"Session","开启新话题：":"Start a new topic:",保留共享上下文:"Keep shared context",全部清空:"Clear everything",沉淀结论:"Save conclusions",新话题:"New topic",导出:"Export",返回消息列表:"Back to messages",群成员与工具:"Members and tools","搜索当前群聊消息内容或成员名称…":"Search group messages or member names…","1跳":"1 hop","2跳":"2 hops","3跳":"3 hops",保留上下文:"Keep context",全清空:"Clear all",沉淀最近一轮结论至共享上下文:"Save the latest conclusions to shared context",清空记录并让网页成员新开对话:"Clear history and start new conversations for web accounts",并行:"Parallel",评审:"Review",接力:"Relay","指定接收成员（输入 @ 也可快捷点名）":"Select recipients or use @ to mention members",成员互看:"Cross-AI Context","开启后成员可互看未读回复；盲测对比时可关闭":"Allow AI members to see each other's unread replies; turn off for blind comparison",引用回复:"Quote reply",取消引用:"Cancel quote",接力上限:"Hop limit","{0} 按剩余额度自动轮换选号（与该类具体 @ 互斥）":"Rotate {0} accounts by remaining quota (alternative to mentioning a specific account)","{0} · 点击全选或取消该类全部成员":"{0} · Select or clear all members in this category",模式:"Mode",评审流:"Review",A2A接力:"A2A Relay","输入消息，@ 点名…":"Message (@ to mention)…","输入消息，@ 点名，/ 调出模板…":"Message the group. Use @ for members or / for prompts…","输入消息，输入 @ 可点名成员，输入 / 可调出提示词模板（Enter 发送，Shift+Enter 换行）":"Enter a message. Use @ for members, / for prompts, Enter to send, and Shift+Enter for a new line.","Prompt 快捷指令模板（输入 / 呼出）":"Prompt shortcuts (type / to open)","群聊：{0}":"Group chat: {0}",已复制群号:"Group ID copied",已复制链接:"Link copied","快捷指令模板（↑↓选择 · Enter插入）":"Prompt shortcuts (↑↓ to select, Enter to insert)",向全部有效成员转发:"Send to all available members","{0} · 未登录":"{0} · Signed out","{0} · 状态异常":"{0} · Error","同步 / 导出账号：全部 {0} 个":"Sync or export accounts: all {0}","同步 / 导出账号：已选 {0} / {1} 个":"Sync or export accounts: {0} of {1} selected",请至少选择一个要同步的账号:"Select at least one account to sync","已加密上传 {0} 个账号（含 {1} 个登录态，约 {2} KB）至 WebDAV":"Uploaded encrypted data to WebDAV. Accounts: {0}, sessions: {1}, size: about {2} KB.",自动同步设置已保存:"Auto-sync settings saved","读取备份文件失败: {0}":"Could not read backup file: {0}","已复制同步串（可在另一台设备地址栏直接粘贴）":"Sync string copied. Paste it on the other device.","复制失败，请手动抄录地址与口令":"Could not copy. Enter the address and passcode manually.",未识别到有效的同步二维码内容:"This QR code does not contain sync data","已识别同步地址，请补充输入口令后点击「拉取并合并」":"Sync address found. Enter the passcode and select Download and merge.",已复制密文备份内容:"Encrypted backup copied","复制失败，请点击保存 .maam 文件":"Could not copy. Save the .maam file instead.",默认代理池:"Default proxy pool","代理池 {0}":"Proxy pool {0}","拉取订阅超时（30秒），请检查网络或订阅链接":"Subscription fetch timed out (30s). Check your network or subscription URL.",请先输入订阅链接或分享节点内容:"Enter a subscription URL or a shared node link","请先勾选至少 1 个订阅节点":"Select at least one subscription node",请先输入至少一条代理地址:"Enter at least one proxy address","暂无可用在线账号，请先登录或等待同步":"No accounts are available. Sign in or wait for quota sync.",当前账号已是可用余量最多的账号:"This account already has the most quota left",当前已是按可用余量降序排列:"Accounts are already sorted by remaining quota","{0}-对话记录.md":"{0}-chat-history.md","{0} 单聊记录":"Chat history with {0}","单次最多附加 6 个文件":"Attach up to 6 files at a time","文件「{0}」超过 {1} 限制":"“{0}” exceeds the {1} limit","读取文件「{0}」失败":"Could not read “{0}”","请先粘贴 Cue Token、回调链接或 Cookie":"Paste a Cue Token, callback link, or Cookie","已打开小豆官方认证窗口，完成手机号验证码登录后将自动同步":"Xiaodou sign-in opened. Your session will sync after phone verification.","请先粘贴包含 sessionid / sid_tt 的 Cookie":"Paste a Cookie containing sessionid or sid_tt","复制中…":"Copying…","已复制 Cookie":"Cookie copied","已导出抓包（{0} 条请求/帧，{1} 条脚本线索）：{2}":"Exported capture ({0} requests or frames, {1} script entries): {2}","请先粘贴要导入的 Cookie 内容":"Paste a Cookie to import","单个群聊最多支持 30 个成员":"A group can contain up to 30 members",请填写技能名称:"Enter a skill name",请填写技能指令内容:"Enter skill instructions","单个群聊最多支持 30 个共享技能":"A group can contain up to 30 shared skills","全局前置线路代理（二级中转，免开本机系统代理）":"Global Relay Proxy (2-Hop Transit, no system proxy needed)",启用前置中转:"Enable relay transit",保存前置线路:"Save relay",手填节点地址:"Manual proxy URL",选择中转代理池或手填节点:"Relay source (pool or manual URL)","前置池内节点（可选）":"Relay node in pool (optional)",自动选择池内首个可用节点:"Auto-pick first enabled node in pool","经全局前置线路中转（二级链式代理：前置线路 → 落地 IP）":"Route via global relay proxy (2-hop chain: Relay -> Landing IP)","当前已启用前置线路；开启后本机无需运行 Clash / 小火箭即可完成「前置线路 → 落地 IP」双层链式访问。":"Global relay is active. Traffic chains Relay -> Landing IP inside sing-box without needing Clash/Shadowrocket.","尚未在「代理池」中启用全局前置线路；请先在右上角「代理池」设置并开启前置中转。":"Global relay is not enabled yet. Configure and enable it in the Proxy Pool modal first.",全局前置线路已保存:"Global relay proxy saved",角色:"Role","未拉取 Agent，点右侧同步或直接发送自动创建":"No Agents synced yet. Click Sync or send a message to initialize.",自定义:"Custom",删除自定义角色:"Delete custom role","同步 Agent":"Sync Agents","+ 角色":"+ Role","角色名称（如：产品经理 / 审计员）":"Role name (e.g. PM / Auditor)","复用当前 Agent 会话":"Reuse current Agent session","绑定 Agent：{0}":"Bind Agent: {0}","角色设定指令（选填，例如：请始终站在严谨代码审计角度指出边界隐患与性能瓶颈）":"Role prompt (optional, e.g. Review strictly for edge cases and bottlenecks)",创建并切换:"Create & Switch",角色名称不能为空:"Role name is required","默认 Cue Agent（按群聊会话自动）":"Default Cue Agent (auto by group chat)","Cue 角色：{0}":"Cue role: {0}",云端自动同步:"Cloud Auto Sync","自定义 HTTP":"Custom HTTP",多后端零信任云端配置:"Cloud Sync Backend","全部密文均在本机先做 AES-256-GCM 端到端加密后上传；官方不托管任何密钥或服务器，仅同步到你自己的私有存储。":"All data is encrypted locally with AES-256-GCM before upload. Keys never leave your devices.","GitHub 私有 Gist（免搭建，自动同步到本人私有 Gist）":"GitHub Private Gist (zero server setup, stored in your private Gist)","GitHub Token（需勾选 gist 权限的 PAT）":"GitHub Token (PAT with gist scope)","Gist ID（可留空，首次上传自动创建私有 Gist）":"Gist ID (optional, auto-creates a private Gist on first upload)","支持复用本项目的 relay-worker 部署到自己的 Cloudflare 账号；首次上传自动绑定当前访问口令。":"Uses your self-hosted relay-worker Durable Object slot; first upload binds the slot token.","自建 Cloudflare Worker 地址（如 https://my-sync.workers.dev）":"Self-hosted Cloudflare Worker URL (e.g. https://my-sync.workers.dev)","槽位名（默认 default，仅限字母数字/-/_）":"Slot ID (default: default, alphanumeric/-/_)","访问口令（X-Sync-Token，至少 8 位）":"Access token (X-Sync-Token, at least 8 chars)","支持任何支持 GET / PUT 的存储端点（如 S3/R2 预签名 URL、私人网盘或自建文件接口，公网需 HTTPS）。":"Supports any GET/PUT HTTP endpoint (e.g. S3/R2 presigned URL or self-hosted API; HTTPS required on public hosts).","完整同步端点 URL（https://...）":"Full sync endpoint URL (https://...)","认证头名称（默认 Authorization，如 X-Api-Key）":"Auth header name (default Authorization, e.g. X-Api-Key)","认证令牌 / Header 值（自动补充 Bearer）":"Auth token / header value (auto-adds Bearer for Authorization)",加密上传到云端:"Encrypt & upload",从云端拉取并合并:"Pull & merge","已加密上传 {0} 个账号（含 {1} 个登录态，约 {2} KB）":"Uploaded {0} accounts ({1} signed-in sessions, ~{2} KB).","（已自动创建私有 Gist：{0}）":" (created private Gist: {0})","账号登录 / 导入 Cookie 后即时自动推送最新登录态":"Push immediately after sign-in or Cookie import",切回前台或切到失效账号时自动拉取云端最新登录态恢复:"Pull latest sessions on app focus or switching to a signed-out account","跨设备一键绑定云配置（扫码 / 粘贴配置串）":"Quick bind across devices (QR code / config string)","配置码包含当前后端凭据与端到端加密口令，仅限本人设备间扫码绑定。":"Config code includes backend credentials and E2EE passphrase. Share only across your own devices.",生成配置二维码:"Generate config QR","生成中...":"Generating...",复制配置串:"Copy config URI",已复制配置串:"Config URI copied","复制失败，请手动复制配置串":"Copy failed, please copy manually",扫码导入云配置:"Scan to import cloud config","识别中...":"Scanning...","粘贴另一台设备生成的 maam-cloud-cfg://... 配置串":"Paste maam-cloud-cfg://... from another device",导入并拉取同步:"Import & sync",已导入云端同步配置并完成首轮同步:"Cloud sync config imported and synced","已导入云配置，可填写或确认后手动拉取":"Cloud config imported","请先粘贴 maam-cloud-cfg:// 配置串":"Paste a maam-cloud-cfg:// config string first",移除账号:"Remove account","所有账号、时区、群聊与 Cookie（代理配置按上方开关决定）均在本地使用 AES-256-GCM 加密后上传，云端仅保存密文（加密口令仅保存在本机，不上传服务端）；按单账号登录更新时间合并，不误覆盖最新登录态。":"Accounts, timezones, group chats, and cookies (plus proxies if enabled above) are encrypted locally with AES-256-GCM before upload. Only ciphertext is stored remotely; passphrases never leave your device. Sessions merge per account by latest sign-in timestamp.","启用后，任意设备登录或导入 Cookie 将即时加密推送；切回前台或遇到失效账号时自动拉取云端最新登录态实现全端免重登。":"When enabled, signing in or importing cookies on any device immediately pushes encrypted updates; returning to the app or switching to a signed-out account automatically pulls the latest sessions.",应用启动时自动从云端拉取并合并:"Pull and merge from cloud on startup",小豆:"Xiaodou","小豆 · 豆包":"Xiaodou · Doubao",已启用:"Enabled",已登录账号:"Signed-in account",协议已连接:"Connected","余 {0}":"{0} left","[用户]":"[User]",已有结论:"Existing conclusion","已有结论（议题：{0}）":"Existing conclusion (Topic: {0})","- 观点{0}: {1}":"- Point {0}: {1}","[附件: {0}]":"[Attachment: {0}]","Chrome 浏览器伴侣（多账号操控 Chrome）":"Chrome Companion (Multi-account browser control)","监听中 · {0} 个扩展已连接":"Listening · {0} extension(s) connected",启动失败:"Failed to start","启用桌面端本地桥接服务（仅限 127.0.0.1 扩展连接）":"Enable local bridge server (127.0.0.1 extension only)","本地端口（1024–65535）":"Local port (1024–65535)","自动执行最大步数（1–30）":"Max auto-agent steps (1–30)","高危操作（密码框/付款/删除/提交）前人工确认":"Require approval before sensitive actions (password/payment/delete/submit)",配对密钥:"Pair token","点击「应用并启用」自动生成":"Click Apply & Enable to generate",复制密钥:"Copy token",重置密钥:"Reset token",应用并启用:"Apply & Enable",一键准备扩展目录:"Prepare & Open Extension Folder","复制 chrome://extensions":"Copy chrome://extensions","处理中...":"Working...",浏览器伴侣配置已更新:"Browser Companion config updated","密钥已重置，请在扩展侧栏重新粘贴连接":"Token reset. Paste the new token in the Chrome extension.","已打开扩展目录：{0}":"Opened extension folder: {0}","已定位扩展文件夹：{0}":"Located extension folder: {0}","已定位 browser-extension 文件夹（路径已复制，可直接拖进 Chrome 扩展页）：{0}":"Located browser-extension folder (path copied; drag it onto Chrome's Extensions page): {0}","安装步骤：① 点「一键准备扩展目录」（自动定位并选中 {0} 文件夹）；② 点「复制 chrome://extensions」在 Chrome / Edge 打开并开启右上角「开发者模式」；③ 直接把选中的 {0} 文件夹拖进扩展页面（或点「加载未打包的扩展程序」选中该文件夹），再把上方端口与配对密钥填入扩展。":"Steps: ① Click Prepare & Open Extension Folder (selects the {0} folder); ② Copy chrome://extensions, open it in Chrome / Edge and enable Developer Mode; ③ Drag the {0} folder onto the Extensions page (or click Load unpacked and choose it), then enter the port and pair token.","全局笔记本（跨端同步 Markdown 备忘与 AI 摘录）":"Global Notebook (Synced Markdown notes & AI snippets)",笔记本:"Notes",新建笔记本条目:"New note",全局笔记本:"Global Notebook","共 {0} 篇笔记 · 支持随账号加密云同步":"{0} note(s) · Synced via encrypted cloud sync","+ 新建笔记":"+ New Note",未找到匹配的笔记:"No matching notes","暂无笔记，可从 AI 回复一键收藏或点击新建":"No notes yet. Save an AI reply or create one.","+ 新建第一篇笔记":"+ Create first note","搜索笔记标题、正文或标签...":"Search notes by title, content, or tag...",指挥官派活:"Commander Dispatch","可选 Cue 角色作为独立成员入群：":"Optional Cue roles to add as separate members:","全局笔记本 ({0})":"Global Notebook ({0})","+ 新建":"+ New",暂无笔记:"No notes yet",新建笔记:"New Note",编辑笔记:"Edit Note","★ 已置顶":"★ Pinned","☆ 置顶":"☆ Pin",编辑模式:"Edit","Markdown 预览":"Preview","笔记标题（留空将自动取正文首行）":"Title (uses first line if empty)","标签（逗号分隔，如：方案, 待办）":"Tags (comma-separated)","（暂无正文）":"(Empty)","记录思路、要点或 AI 产出（支持 Markdown）…":"Write notes or save AI outputs (Markdown supported)…",复制正文:"Copy content","导出 .md":"Export .md",发给当前对话:"Insert to current chat",写入群共享上下文:"Add to group context",保存笔记:"Save note",从笔记本引用内容:"Insert from notebook","搜索笔记标题或关键字...":"Search notes...",暂无可引用笔记:"No notes available",引用:"Insert","Markdown 备忘、AI 回复摘录与云同步":"Synced Markdown notes and AI snippets",存笔记:"Save note"," · 指挥官派活（最多 {0} 轮）":" · Commander dispatch (up to {0} rounds)","指挥官模式：默认由指挥官拆解任务并并行派发给其他成员执行，完成后自动汇总验收（最多 {0} 轮）；可用 @ 手动直达指定成员":"Commander mode: Commander splits tasks, dispatches members in parallel, and synthesizes results (up to {0} rounds). Use @ to target directly.",存到笔记本:"Save to notebook",指定群聊指挥官:"Select group commander","指挥官：{0}":"Commander: {0}",指挥官:"Commander","1轮":"1 rd","2轮":"2 rds","3轮":"3 rds",轮次上限:"Max rounds",已收藏到笔记本:"Saved to notebook",笔记:"Note",已写入当前群共享上下文:"Added to active group shared context","允许 AI 读写笔记本":"Allow AI to Read/Write Notebook","已开启：单聊与群聊 AI 可读取目录、新建/追加或申请改写笔记":"Enabled: AI in direct & group chats can list, create/append, or request edits","已关闭：AI 不会感知或修改你的笔记":"Disabled: AI cannot see or modify your notes","允许 AI 读写全局笔记本（单聊与群聊）":"Allow AI to read/write Global Notebook (direct & group)","开启后，所有单聊与群聊成员可自动新建/追加/读取笔记；改写或删除整篇笔记前仍需你点击确认。":"When enabled, direct & group members can auto-create/append/read notes; overwriting or deleting a note requires confirmation.","单聊与群聊 AI 可读取、新建或追加":"Direct & group AI can read, create, or append notes","关闭状态：AI 不会读取或修改笔记":"Disabled: AI cannot read or modify notes",追加笔记:"Append Note",改写笔记:"Replace Note",删除笔记:"Delete Note",读取笔记:"Read Note",已执行:"Applied",待确认:"Pending Confirm",已忽略:"Ignored",已撤销:"Undone",未命名笔记:"Untitled Note",确认执行:"Confirm",忽略:"Ignore",查看原笔记:"View Original",打开笔记:"Open Note",撤销:"Undo","已开启 AI 读写全局笔记本":"Enabled AI notebook access","已关闭 AI 读写全局笔记本":"Disabled AI notebook access",该笔记已被移除:"This note has been removed","已撤销 AI 笔记修改":"Undid AI note change","外部消息通道（微信 iLink / QQ 机器人）":"External IM Channels (WeChat iLink / QQ Bot)","+ 添加微信 iLink":"+ Add WeChat iLink","+ 添加 QQ 机器人":"+ Add QQ Bot","暂未配置外部消息通道。接入后可在微信或 QQ 里直接给Zenari群聊或单聊账号发指令并接收回复。":"No external IM channels configured. Connect WeChat or QQ to command Zenari groups/accounts remotely.","已处理 {0} 条":"{0} handled","最近访客：{0}":"Last sender: {0}",加入白名单:"Allow","微信 iLink":"WeChat iLink","QQ 机器人":"QQ Bot",正在运行:"Running","重连/未连":"Connecting",已停用:"Disabled","绑定：群聊「{0}」":'Target: Group "{0}"',"绑定：单聊「{0}」":'Target: Direct "{0}"',"绑定：未选择目标":"Target: Unselected","编辑通道：{0}":"Edit Channel: {0}","新建通道：{0}":"New Channel: {0}",通道名称:"Channel Name",启用该外部消息通道:"Enable this external IM channel",转发目标类型:"Route Target Type",单聊账号:"Direct Account",目标群聊:"Target Group",目标账号:"Target Account",回复回推模式:"Reply Push Mode","智能汇总（推荐）":"Smart Summary (Recommended)",全部成员回复:"All Member Replies","放行所有发送者（关闭则仅限白名单，建议仅测试开启）":"Allow all senders (testing only; keep off for whitelist protection)","发送者白名单（每行一个或逗号分隔 openid / wxid）":"Sender Whitelist (one ID per line or comma-separated)",微信扫码绑定:"Scan WeChat QR",重新扫码:"Re-scan QR","正在获取二维码...":"Fetching QR code...",微信已登录:"WeChat Connected",尚未扫码绑定:"Not bound yet","iLink 服务地址（默认官方）":"iLink Base URL (Official default)",AppID:"AppID",AppSecret:"AppSecret","使用 QQ 沙箱环境":"Use QQ Sandbox Environment",保存通道:"Save Channel",请使用微信扫描上方二维码:"Scan the QR code above with WeChat",未发现可用群聊:"No groups available",未发现可用账号:"No accounts available","微信 · 已接入":"WeChat · Linked","QQ · 已接入":"QQ · Linked","已保存通道「{0}」":'Saved channel "{0}"',已删除通道:"Deleted channel","已将 {0} 加入白名单并保存":"Added {0} to whitelist & saved","微信 iLink 助手":"WeChat iLink Bot",请先扫描微信二维码完成绑定:"Please scan the WeChat QR code first",启用:"Enable",停用:"Disable","提示：Hark 对多角色/指挥指令较敏感，偶发拒答；建议优先选 Muse / Cue / API 做指挥官，如遇拒答可点「新话题」或切换指挥官。":"Tip: Hark is sensitive to multi-role/commander prompts and may decline; Muse, Cue, or API accounts are recommended as Commander. Start a new topic or switch Commander if declined.","提示：当前群含 Hark 成员，接力模式已自动跳过向 Hark 注入接力指令以避免拒答（Hark 仍可作为终点回复）。":"Tip: This group includes Hark; A2A Relay skips injecting relay instructions into Hark to avoid refusals (Hark can still act as the final responder).",待交互确认:"Needs Interaction",需要输入信息继续:"Input Required to Continue","请输入密码或口令（不会保存到记录）":"Enter password or passphrase (never saved to history)",请输入内容后继续:"Enter text to continue",切回网页端:"Open WebView",保存到下载:"Save to Downloads",打开链接:"Open Link",预览:"Preview",打开:"Open","正在加载预览内容…":"Loading preview…","当前格式暂不支持内置全文预览，可保存到下载目录打开。":"Inline preview is unavailable for this format; save it to Downloads to open.",复制全文:"Copy All",打开原链接:"Open Original URL","已保存到下载目录：{0}":"Saved to Downloads: {0}","已保存：{0}":"Saved: {0}",已复制全文:"Copied full text",Zenari:"Zenari",常规:"General",文件下载位置:"Download location",系统默认下载目录:"System default Downloads folder",选择文件夹:"Choose folder","下载目录不可用，请重新选择":"Download folder is unavailable. Choose another folder.",智能与保活:"AI & Sync",消息提醒:"Notifications",扩展与通道:"Integrations",网络与诊断:"Network & Debug","添加图片、视频或文件（支持拖拽与粘贴，单次最多 3 个，单文件 ≤ 20MB）":"Attach images, videos, or files (drag/paste supported, up to 3 files, ≤ 20MB each)","已渲染前 {0} 页（共 {1} 页），完整内容请保存到下载后查看。":"Rendered first {0} of {1} pages. Save to Downloads to view the full document.","正在渲染 PDF 预览…":"Rendering PDF preview…","无法加载 PDF 预览，可保存到下载目录打开。":"Unable to render PDF preview. Save to Downloads to open.",赞助:"Sponsor","Token 赞助":"Token Sponsor","Token 赞助 · 支持项目持续维护":"Token Sponsor · Support ongoing development","微信支付 · 支付宝 · 币安支付":"WeChat Pay · Alipay · Binance Pay","如果「Zenari」帮你省下了时间，欢迎赞助一点 AI Token 续命 ☕":"If Zenari saves you time, feel free to sponsor a few AI tokens ☕","开源免费、纯属自愿，感谢每一份支持！":"Free & open source, completely optional. Thank you for every bit of support!",微信支付:"WeChat Pay",支付宝:"Alipay",币安支付:"Binance Pay",微信支付二维码:"WeChat Pay QR Code",支付宝二维码:"Alipay QR Code",币安支付二维码:"Binance Pay QR Code","4 省内存":"4 (Low RAM)","10 均衡":"10 (Balanced)","16 高保活":"16 (High)","24 极限":"24 (Max)",不回收:"Never","60 分钟":"60 min",后台保活窗口上限:"Max keep-alive WebViews","同时保留在后台的网页实例数（2–24）。常用账号多可调大至 16–24；调大将增加内存占用。":"Concurrent background WebViews (2–24). Raise to 16–24 if switching across many web accounts; uses more RAM.","后台空闲自动回收（分钟）":"Idle background reclaim (minutes)","超过此时长未使用的后台网页将自动释放（最低保留一半热槽位，切入群聊不再清空）；设为 0 表示不自动回收。":"Releases idle background WebViews after this timeout (keeps at least half warm and survives group chat); 0 disables.","Muse / Hark 原生轻量模式":"Muse / Hark Lightweight Mode","{0} 个网页端 · {1} 个轻量":"{0} WebView · {1} Lightweight",一键全部切轻量:"All Lightweight",全部切回网页:"All WebView","轻量模式不启网页视图、不占保活名额，几十个账号也能秒切并收发消息；遇到风控验证时点「切回网页端」即可。":"Lightweight mode skips WebViews, uses almost zero RAM, and switches across dozens of accounts instantly; switch back to WebView anytime for verification.","二维码已过期，请重新生成":"QR code expired. Please generate a new one.",自建同步服务:"Self-Hosted Sync",已实时连接:"Realtime Connected","连接中...":"Connecting...",未实时连接:"Disconnected",暂无其他设备记录:"No device records",本机:"This device",踢出:"Revoke","连接你自己部署的 diehao-sync-server（Docker / SQLite），支持注册或登录同步账号、WebSocket 毫秒级实时同步群聊与单聊消息，云端仅存端到端密文。":"Connect to your own museprime-sync-server (Docker / SQLite) for account login, WebSocket realtime group/direct/note sync, and E2EE snapshots.","自建服务端地址（如 https://sync.example.com 或 http://127.0.0.1:8787）":"Server URL (e.g. https://sync.example.com or http://127.0.0.1:8787)","已登录：{0}":"Signed in: {0}",立即同步消息:"Sync Messages","同步中...":"Syncing...",已登录设备:"Devices","加载中...":"Loading...","退出中...":"Signing out...",退出账号:"Sign Out",登录已有账号:"Sign In",注册新账号:"Register","同步用户名（3~64 位）":"Username (3–64 chars)","账号登录密码（至少 6 位）":"Account password (min 6 chars)","注册邀请码（若服务端未设置 SYNC_INVITE_CODE 可留空）":"Invite code (optional unless SYNC_INVITE_CODE is set)","端到端加密口令（至少 4 位，本机加密不传服务端）":"E2EE passphrase (min 4 chars, kept local)",注册并连接同步:"Register & Connect",登录并连接同步:"Sign In & Connect","开启 WebSocket 毫秒级实时推拉（群聊 / 单聊 / 笔记）":"Enable WebSocket realtime sync (groups / direct / notes)",自建同步账号注册并连接成功:"Self-hosted account registered and connected",自建同步账号登录成功:"Self-hosted account signed in",实时消息同步完成:"Realtime messages synced",已踢出指定设备:"Device revoked",已退出自建同步账号:"Signed out of self-hosted sync","自建实时同步 · {0} ({1}) · {2}":"Self-hosted realtime sync · {0} ({1}) · {2}","WebDAV 已启用":"WebDAV On","WebDAV 自动同步":"WebDAV Auto Sync","WebDAV 自动同步 · {0}":"WebDAV Auto Sync · {0}","配置码包含当前服务地址、账号凭据与端到端加密口令，仅限本人设备间绑定。":"Config code contains your server URL, credentials, and E2EE passphrase. Share only across your own devices.",立即同步:"Sync Now",上传快照:"Push Snapshot","上传中...":"Uploading...",实时同步与端到端加密设置:"Realtime Sync & E2EE Settings","开启 WebSocket 毫秒级实时推拉（消息 / 笔记 / 账号 / 附件）":"Enable WebSocket realtime sync (messages / notes / accounts / media)",保存设置:"Save","跨设备一键绑定（二维码 / 配置串）":"Link Devices (QR / Config URI)","连接你自己部署的同步服务端（Docker 或 Cloudflare），基于 WebSocket 实时同步群聊、单聊、笔记、账号与加密附件，服务端只存密文。":"Connect to your own Docker or Cloudflare sync server for WebSocket realtime sync of groups, direct chats, notes, accounts, and encrypted media.","自建服务端地址（如 https://hub.example.com 或 http://127.0.0.1:8787）":"Server URL (e.g. https://hub.example.com or http://127.0.0.1:8787)","注册邀请码（若服务端未设置 INVITE_CODE 可留空）":"Invite code (optional unless INVITE_CODE is set)","已有设备？扫码或粘贴配置串快速接入":"Have another device? Scan or paste config URI","WebDAV 私有云配置":"WebDAV Private Cloud","支持坚果云、Nextcloud、AList / OpenList、NAS 等标准 WebDAV，所有数据均在本机 AES-256-GCM 端到端加密后上传。":"Supports Jianguoyun, Nextcloud, AList/OpenList, NAS WebDAV. All data is AES-256-GCM E2EE before upload.",端到端加密上传与合并:"E2EE Push & Merge","WebDAV 定时自动同步":"WebDAV Scheduled Auto Sync","自建实时同步 / WebDAV / 局域网":"Self-hosted / WebDAV / LAN",同步设置已保存:"Sync settings saved",未找到群聊成员账号:"Group member account not found","请先在设置中开启「协议直连」，移动端群聊仅支持协议直连":"Enable Direct Protocol in Settings first. Mobile group chat requires Direct Protocol.","消息内容为空或附件未能读取，请重新选择附件后发送":"Message is empty or attachment could not be read. Re-select the attachment and try again.","未读取到 Muse 登录 Cookie，请重新登录或同步登录态":"Muse sign-in cookies not found. Sign in again or sync your session.","未读取到 Hark 登录 Cookie，请重新登录或同步登录态":"Hark sign-in cookies not found. Sign in again or sync your session.","未读取到账号登录 Cookie，请重新登录或同步登录态":"Account sign-in cookies not found. Sign in again or sync your session.","移动端群聊仅支持协议直连成员（Muse / Hark / Cue / 小豆 / Dot）或 OpenAI API 成员，当前账号暂不支持移动端后台网页发送":"Mobile group chat only supports direct-protocol members (Muse / Hark / Cue / Xiaodou / Dot) or OpenAI API members. Background web sending is not supported for this account on mobile.",仅账号管理页可以调整服务顺序:"Only the account manager view can reorder services.",仅账号管理页可以调整群聊顺序:"Only the account manager view can reorder group chats.",服务排序列表不能为空:"Service order list cannot be empty.",存在重复的服务排序项:"Duplicate service entry in reorder list.","群聊数量已变化，请刷新后重试":"Group chat count changed. Refresh and try again.",存在无效或重复的群聊排序项:"Invalid or duplicate group chat entry in reorder list.","群聊列表已变更，请刷新后重试":"Group chat list changed. Refresh and try again.","Gemini 兼容":"Gemini OpenAI",视觉:"Vision",控电脑:"Computer Use","从拉取的 {0} 个模型中快速选择…":"Pick from {0} fetched models…",拉取模型:"Fetch Models","支持视觉识图 (Vision)":"Supports Vision","启用控制电脑 (Computer Use)":"Enable Computer Use",屏幕录制:"Screen Recording",辅助功能:"Accessibility",已授权:"Granted",未授权:"Missing",检测中:"Checking",刷新权限:"Refresh",授权录屏:"Grant Screen",授权辅助功能:"Grant Accessibility","电脑控制全局设置（单聊/群聊可用 · 急停快捷键 Cmd/Ctrl+Shift+Esc）":"Desktop Control Global Settings (Emergency Stop: Cmd/Ctrl+Shift+Esc)","允许已授权的视觉大模型控制当前电脑（截屏 / 控件树 / 键鼠 / Shell）":"Allow enabled Vision/API models to control this computer (Screen / UI Tree / Input / Shell)",安全审批策略:"Approval Policy","键鼠自动 · Shell/写文件审批（推荐）":"Auto GUI · Ask on Shell/Write (Recommended)",每步操作前都确认:"Ask Before Every Action","全部自动执行（仅黑名单拦截）":"Auto All (Blocklist Only)",单次最大步数:"Max Steps","安全黑名单（禁止在这些前台应用内执行键鼠操作，每行一个）":"App Blocklist (block GUI input in these apps, one per line)",保存控电脑设置:"Save Control Settings",电脑控制设置已保存:"Computer Use settings saved","模型中心 · API / 本地 CLI 成员":"Model Hub · API / Local CLI Agents","配置直连大模型 API（支持视觉与控制电脑）或本地 CLI（如 Claude Code / Codex），支持单聊与群聊混编协作。":"Configure OpenAI-compatible APIs (with Vision & Computer Use) or local CLIs (Claude Code / Codex) for direct and group chats.","群聊显示名称（如：GPT-4o / Claude-Code / DeepSeek）":"Display name (e.g. GPT-4o / Claude-Code / DeepSeek)","正在控制电脑（{0} · 第 {1} 步）：{2}":"Controlling desktop ({0} · step {1}): {2}","正在控制电脑（{0} · 第 {1}/{2} 步）：{3}":"Controlling desktop ({0} · step {1}/{2}): {3}",执行中:"Running","停止控制 (Cmd/Ctrl+Shift+Esc)":"Stop (Cmd/Ctrl+Shift+Esc)",大脑:"Brain","内置大脑 · 接入第三方模型与控制电脑":"Built-in Brain · Connect Models & Computer Use","内置大脑 · API / CLI":"Built-in Brain · API / CLI","Magpie 本地":"Magpie Local",内置大脑:"Built-in Brain","为Zenari配置唯一的主大模型（支持视觉识图与控制电脑），可用于单聊与群聊协作。":"Configure a single primary LLM for Zenari (supports Vision & Computer Use) in direct and group chats.",模型配置:"Model",电脑控制:"Desktop Control",显示名称:"Display Name","例如：内置大脑":"e.g. Built-in Brain","例如 http://127.0.0.1:3425/v1 或 https://api.openai.com/v1":"e.g. http://127.0.0.1:3425/v1 or https://api.openai.com/v1","本机 Magpie / Ollama 无鉴权可留空":"Optional for local Magpie / Ollama",模型名称:"Model Name","例如 gpt-4o / claude-sonnet-4 / qwen2.5vl:7b":"e.g. gpt-4o / claude-sonnet-4 / qwen2.5vl:7b","支持视觉识图 (Vision · 控电脑截屏识图必需)":"Supports Vision (required for screen understanding)","允许Zenari中的 AI 助手控制当前电脑（Muse / Hark / Cue / 内置大脑均可用，无需强制配置大脑）":"Allow AI assistants in Zenari to control this computer (Muse / Hark / Cue / Built-in Brain, no Brain required)","急停快捷键：Cmd/Ctrl+Shift+Esc（执行中可随时一键中止）":"Emergency stop shortcut: Cmd/Ctrl+Shift+Esc",开始单聊:"Start Chat","其他外部 API/CLI →":"Other API / CLI →","外部 API / 本地 CLI 成员":"External API / Local CLI Agents","配置额外的 OpenAI 兼容接口或本地 CLI（如 Claude Code / Codex），与网页端账号混编入同一个群聊。":"Configure extra OpenAI-compatible APIs or local CLIs (Claude Code / Codex) for group chats.",内置大脑配置已保存:"Built-in Brain settings saved","请填写完整的 Base URL 和模型名称":"Please fill in both Base URL and Model Name",重发:"Resend",重发消息:"Resend message","单次最大轮次（0 = 不限）":"Max Rounds (0 = Unlimited)","MCP 扩展":"MCP Extensions","暂未接入外部 MCP 工具，可点击下方预设或手动添加。":"No external MCP servers configured yet. Use a preset below or add one manually.","已发现 {0} 个工具：{1}":"Discovered {0} tools: {1}",长按拖动排序:"Hold to drag & reorder",连接失败:"Connection failed","本地 MCP Server（开放Zenari能力给 Claude Code / Codex）":"Local MCP Server (expose Zenari desktop tools to Claude Code / Codex)",运行中:"Running",未启动:"Stopped","开启本地 HTTP MCP 服务（仅监听 127.0.0.1，需开启桌面控制后调用）":"Enable local HTTP MCP server (binds 127.0.0.1 only; requires Desktop Control enabled)",监听端口:"Port",服务地址:"Endpoint",保存本地服务:"Save Local Server","复制 Claude / Codex 配置":"Copy Claude / Codex Config","接入外部 MCP 工具（内置大脑自动调用）":"External MCP Tools (auto-available to Built-in Brain)",浏览器:"Browser",桌面文件:"Desktop Files","扩展名称（如：Playwright）":"Server name (e.g. Playwright)","命令（如 npx）":"Command (e.g. npx)","参数（空格分隔，如 @playwright/mcp@latest）":"Args (space-separated, e.g. @playwright/mcp@latest)","Bearer Token（可选）":"Bearer Token (optional)","添加 MCP 扩展":"Add MCP Server","本地 MCP 密钥已重置":"Local MCP token regenerated","本地 MCP 服务配置已保存":"Local MCP server config saved","已复制 MCP 配置 JSON":"Copied MCP config JSON",远程电脑:"Remote PC",远程在线:"Remote Online",未开远程权限:"Remote Disabled",离线:"Offline",本机大脑:"Local Brain",本机内置大脑:"Local Built-in Brain","仅当前手机生效，不覆盖电脑端大脑":"Mobile-only; won't overwrite your desktop brain","允许已同步设备远程控制本机（默认关闭，需登录自建实时同步，端到端加密）":"Allow synced devices to remote-control this computer (off by default, requires E2E Real-Time Sync)","本机内置大脑仅在当前设备生效，不会覆盖电脑端大脑（如 Magpie）；远程控电脑请直接点击消息列表中的 💻 电脑 Agent。":"This brain runs locally on your current device and will not overwrite desktop brains (e.g. Magpie). To control your PC remotely, open a 💻 PC agent in Chats.","从已同步公网 API 选用":"Choose from synced public APIs","自定义 / 独立配置本机大脑":"Custom local brain config","远程控制 · 端到端加密":"Remote Control · E2E Encrypted",目标电脑离线:"Target PC Offline","通过自建端到端加密通道远程控制 {0}":"Remote-controlling {0} over E2E encrypted sync","目标电脑「{0}」当前离线，请保持电脑端Zenari运行并连接自建实时同步。":"Target computer “{0}” is offline. Keep Zenari running on desktop with Real-Time Sync connected.","目标电脑「{0}」未开启「允许远程控制」，请在电脑端 内置大脑 → 电脑控制 中勾选。":"Target computer “{0}” has not enabled “Allow remote control”. Enable it in Desktop Brain -> Desktop Control.",仅当前设备:"This device only",自定义显示与排序:"Customize tabs & order",自定义顶部筛选标签:"Customize Filter Tabs","勾选要显示的平台或分组，使用上下按钮调整先后顺序（「全部」固定在首位）。":"Check tabs to display and adjust order (“All” stays first).","{0} 项":"{0} items",已保存筛选栏设置:"Filter bar preferences saved",暂未支持:"Not yet supported",免校验:"No check",不校验:"Not checked",已就绪:"Ready",分屏:"Split",在右侧并排开启社交分屏:"Open social split view on the right",拖动调整分屏宽度:"Drag to resize split pane","当前窗口较窄，请拉宽窗口后使用分屏":"Window is too narrow for split view. Widen the window and try again.",关闭分屏:"Close split view","翻译与 Agent 账号":"Translation & Agent Accounts","社交指纹容器右键翻译时使用的引擎与目标语言；选协议翻译可指定 Muse（独立旁聊）、Hark、Cue、小豆、Dot 及 API/CLI 成员多号轮询。":"Engine and target language for right-click translation. Protocol mode supports Muse (side chat), Hark, Cue, Xiaodou, Dot, and API/CLI agents with round-robin failover.","AI 助手协议翻译（支持全部 Agent 账号）":"Agent Protocol Translation (All Supported Agents)","当前尚未添加可用的 Agent 账号，请先在 AI 助手中登录 Muse / Hark / Cue / 小豆 / Dot 或配置 API 成员。":"No supported agent accounts available yet. Sign in to Muse, Hark, Cue, Xiaodou, Dot, or configure an API agent first.","指定用于翻译的 Agent 账号（多选自动轮询，全不选则自动使用全部已登录 Agent 及 API 成员）":"Select agent accounts for translation (multi-select rotates automatically; leave all unchecked to use all signed-in agents & APIs)","已选 {0} 个 Agent（{1} 等）":"{0} agents selected ({1}, etc.)","选择已登录 Agent 账号（支持多选，自动轮询兜底，已选 {0} 个）":"Select signed-in agent accounts (multi-select, round-robin failover; {0} selected)",全选已登录:"Select All Signed-In","暂无已登录的 Agent 账号（支持 Muse / Hark / Cue / 小豆 / Dot 及外部 API/CLI），可先登录后在此勾选，或直接在下方配置 OpenAI 兼容 API。":"No signed-in agent accounts (Muse, Hark, Cue, Xiaodou, Dot, or external API/CLI) yet. Sign in first to check them here, or configure an OpenAI-compatible API below.","或自定义 OpenAI 兼容 API（可选，支持原生视觉控电脑）":"Or Custom OpenAI-Compatible API (optional, supports vision computer-use)",添加社交账号:"Add social account",编辑当前社交账号:"Edit current social account",全屏查看社交平台:"Expand social workspace",收起社交账号列表:"Collapse social account list",展开社交账号列表:"Expand social account list",切换社交账号列表:"Toggle social account list","搜索社交账号...":"Search social accounts...",任务卡:"Tasks","任务卡 ({0})":"Task Cards ({0})","查看任务卡、交付物与接力进度":"View task cards, deliverables & relay progress","暂无任务卡（A2A 接力发送时自动建卡）":"No task cards yet (auto-created on A2A relay send)","任务标题（必填）":"Task title (required)","指派负责人（可选）":"Assign owner (optional)","当前阶段（可选，如：初稿）":"Current step (optional, e.g. Draft)","交付物路径/链接（可选）":"Deliverable path or URL (optional)",创建任务卡:"Create Task Card",请填写任务卡标题:"Please enter a task card title",待开始:"Todo",进行中:"In Progress",卡住:"Blocked",已完成:"Done",进行中任务:"Active Tasks",未指派:"Unassigned","{0}跳":"{0} hops",存为模板:"Save as Template",将该任务接力链路保存为模板:"Save this relay chain as a reusable template",已将接力链路保存为模板:"Relay chain saved as template",允许退回:"Allow Return","允许下游 @ 前序成员退回修改":"Allow downstream @ to return tasks to earlier members for revision","自定义上限 (1~15)":"Custom hop limit (1-15)","5轮":"5 rds","8轮":"8 rds","5跳":"5 hops","8跳":"8 hops",不用模板:"No template","选择接力模板（发送后自动按序交接）":"Select relay template (auto-handoff in order)","分工 &amp; 笔记":"Roles & Notes","个人长期工作笔记（派活/重开新聊天自动带上，不丢失）":"Persistent member work notes (auto-injected even in fresh chats)","配置各成员分工指令与长期工作笔记（换新会话自动携带），并可重置绑定的专属会话 URL。":"Configure member role prompts & persistent work notes (carried across new chats), and manage bound thread URLs.","接力模板 ({0})":"Relay Templates ({0})","暂未保存接力模板。可在下方编排多步流程，或从任务卡一键「存为模板」。":"No relay templates yet. Build a multi-step flow below or save one from a task card.",新建接力模板:"New Relay Template",编辑接力模板:"Edit Relay Template","模板名称（如：内容生产 5 步流水线）":"Template name (e.g. 5-step content pipeline)","适用说明（选填）":"Description (optional)","第 {0} 步":"Step {0}","本步要求（可选，如：起草初稿 / 审查边界）":"Step instructions (optional)","期望交付物（可选，如：md 文件路径或截图）":"Expected deliverable (optional, e.g. path or screenshot)","+ 添加步骤":"+ Add Step",保存模板:"Save Template",更新模板:"Update Template",请填写接力模板名称:"Please enter a relay template name","{0} 步":"{0} steps",自动化:"Automation","后台每分钟检测群任务卡停滞状态并按配置提醒；触发每日汇报时将把进度汇总写入群聊。":"Checks stalled task cards every minute and posts scheduled daily reports to the group.",开启卡住自动提醒与升级通知主人:"Enable stall reminders and owner escalation","超过未动提醒成员（分钟）":"Nudge owner after idle (mins)","提醒后再无动静通知主人（分钟）":"Notify owner if still idle (mins)","启用免打扰时段（时段内暂停催办和弹窗）":"Enable Quiet Hours (DND)","免打扰开始 (HH:MM)":"DND Start (HH:MM)","免打扰结束 (HH:MM)":"DND End (HH:MM)","开启每日定时汇报（汇总今日已完成 / 卡住 / 明日待办）":"Enable Daily Scheduled Report","每日汇报时间 (HH:MM)":"Daily Report Time (HH:MM)",立即生成今日汇报:"Generate Daily Report Now",已生成今日汇报并写入群聊:"Daily report generated and posted to group chat","调用本机内置大脑润色汇报（未配置时自动直出结构化汇总）":"Polish report with Local Brain (falls back to structured summary)",任务卡状态:"Task card status",单个创建:"Single Create","批量导入 Cookie":"Batch Import Cookies","批量粘贴或导入多份 Cookie（每行 1 个账号，或用 --- 分隔 Netscape / JSON）":"Batch paste or import cookies (one account per line, or separate Netscape / JSON with ---)",选择多个文件:"Choose Multiple Files","清空文件 ({0})":"Clear Files ({0})","每行一条：a=1; b=2 或 备注----a=1; b=2\n多份 Netscape / JSON 可用独立行 --- 分隔，或直接点右上角批量选择多个 Cookie 文件":`One per line: a=1; b=2 or Alias----a=1; b=2
Separate multiple Netscape / JSON blocks with --- or select multiple files above`,"已识别 {0} 个待导入账号（将统一应用上方代理与时区设置，备注留空自动提取登录邮箱）":"{0} account(s) detected (shared proxy & timezone above; blank alias auto-detects email)","导入结果：成功 {0} 个，失败 {1} 个":"Import result: {0} succeeded, {1} failed",导入失败:"Import failed","批量导入中...":"Batch Importing...","开始批量导入 ({0} 个)":"Start Batch Import ({0})","停止中...":"Stopping...",已手动停止:"Manually Stopped",群任务:"Group Tasks",已隔离:"Isolated",本轮状态:"This Round",已说完:"Finished",已停止:"Stopped",受阻:"Blocked",已拦截空转:"Loop Prevented",展开或收起群任务汇总:"Expand or collapse group tasks summary",立即中止当前群聊所有进行中与排队接力:"Immediately stop all queued and running relays in this group",重开:"Reopen","3~64 位字母、数字或 . _ - @":"3–64 characters: letters, digits, or . _ - @","AI 助手":"AI Assistant","AI 助手子分类":"AI Assistant Categories","AI 账号":"AI Accounts","Pro 会员":"Pro Plan","Pro 会员授权":"Pro License","Pro 会员授权激活成功":"Pro license activated","Pro 到期：{0} · {1} 个 AI 账号":"Pro expires: {0} · {1} AI account(s)","https://sync.example.com 或 http://127.0.0.1:8787":"https://sync.example.com or http://127.0.0.1:8787","{0} · {1} 个账号 · {2} 个群聊":"{0} · {1} account(s) · {2} group(s)","{0} 分钟前":"{0}m ago","{0} 天前":"{0}d ago","{0} 小时前":"{0}h ago","▸ 高级：连接自建服务器":"▸ Advanced: Connect self-hosted server","▾ 收起自定义服务器":"▾ Hide custom server",下线:"Sign out",下线中:"Signing out",两次输入的密码不一致:"Passwords do not match","为防止数据被覆盖，应用已停止写入并保留原有 accounts.db / accounts.json.bak 文件。请确认没有其他进程占用或检查磁盘权限后重试。":"To prevent data loss, writes were halted and your existing accounts.db / accounts.json.bak files were kept. Make sure no other process locks them or check disk permissions.",主题:"Theme",主题切换:"Switch Theme",主题模式:"Theme Mode","仅作用于按钮、气泡与选中状态，不改变背景画布":"Applies only to buttons, bubbles, and active states; keeps background unchanged","仅看右侧内容（收起左侧）":"Show right pane only (collapse left)","仅看左侧 AI（收起右侧）":"Show left AI only (collapse right)","允许已同步设备远程控制本机（默认关闭，仅限官方 Pro 端到端加密实时同步）":"Allow synced devices to remote-control this computer (off by default; requires Official Pro E2E realtime sync)",免费版:"Free","免费翻译（免配置）":"Free Translate (No setup)","全局浅色 / 深色毛玻璃画布":"Global light / dark frosted glass canvas","关闭 (Esc)":"Close (Esc)",关闭滑动与淡入过渡动画:"Disable slide and fade transitions",内测可用:"Beta available",再次输入登录密码:"Re-enter password",减少动态效果:"Reduce Motion",分屏布局:"Split Layout","切换浅色 / 深色主题":"Toggle light / dark theme",刚刚:"Just now","到期：{0}":"Expires: {0}",刷新:"Refresh",刷新中:"Refreshing","单次批量导入最多支持 100 个账号":"Up to 100 accounts per batch import",发现新版本:"Update Available",同步设置:"Sync Settings",回到左右分屏:"Back to split view",复制错误信息:"Copy Error",外观:"Appearance","外观与主题即时生效；其余选项点「保存」应用":"Appearance & theme apply immediately; click Save for other settings","多开会话窗口时关闭毛玻璃与环境光晕以节省 GPU":"Disable blur and ambient glow to save GPU when running multiple sessions",多端云同步:"Cloud Sync",夜晚:"Dark",官方服务:"Official Service",密码:"Password",展开右侧社交:"Expand right pane",展开右侧社交内容:"Expand right social pane","展开左侧 AI 内容":"Expand left AI pane",展开左侧列表:"Expand sidebar",工作区切换:"Switch Workspace",左右分屏并行:"Side-by-side split view",已下线指定设备:"Device signed out","已是默认语言时互译为（含输入框）":"Secondary target language (incl. composer)","已绑定账号令牌，可前往同步设置填写加密口令开启多端同步":"Account bound. Enter an encryption passphrase in Sync Settings to enable cloud sync.",已解除本机授权绑定:"Unbound this device's license",已退出当前账号:"Signed out","已选已登录 Agent 作为内置大脑":"Selected signed-in Agent as Local Brain",已配置:"Configured","开源版与自建同步不支持跨设备远程控制电脑（仅支持同步账号、Cookie、代理池与聊天记录），请切换官方 Pro 同步服务后使用。":"Open-source and self-hosted sync do not support cross-device remote desktop control (only accounts, cookies, proxy pools, and chats). Switch to Official Pro sync to enable it.",强调色:"Accent Color",待激活:"Inactive",快速新建:"Quick Add",思考中:"Thinking",性能模式:"Performance Mode",打开外观与毛玻璃设置:"Open appearance & glass settings","在外部浏览器登录 Gemini":"Sign in to Gemini in Browser","正在启动登录浏览器...":"Launching login browser...",重新打开登录页:"Reopen Login Page","手动粘贴 Cookie":"Paste Cookie Manually","无法自动吸取？手动粘贴 Cookie":"Auto-capture failed? Paste Cookie manually","已在系统默认浏览器打开 Google 账号选择页，选择已登录账号进入 Gemini 后将自动回填 Cookie。":"Opened the Google account chooser in your default browser. Select a signed-in account to enter Gemini and cookies will be captured automatically.","为防止内置 WebView 触发 Google 风控封号，Gemini 采用纯原生协议直连。点击下方按钮将在系统默认浏览器打开 Google 账号选择页，可直接选择已登录账号并自动回填 Cookie。":"To avoid Google WebView risk controls, Gemini connects via native protocol. Click below to open Google account chooser in your default browser, pick a signed-in account, and auto-capture cookies.",打开快速命令与搜索:"Open command palette & search",接收消息默认译为:"Translate incoming messages to","搜索账号、群聊或快捷命令...":"Search accounts, groups, or commands...",收起右侧内容:"Collapse right pane",收起左侧内容:"Collapse left pane",收起左侧列表:"Collapse sidebar",暂无在线设备记录:"No online devices yet","最近活跃：{0}":"Last active: {0}",服务器地址:"Server URL",本地账号数据加载失败:"Failed to load local account data","本机内置大脑 / API":"Local Brain / API","本机已激活（{0}）":"Activated on this device ({0})","本页外观与毛玻璃选项即时生效并自动保存在本地；其余分页设置请点击右下角「保存」。":"Appearance & glass settings here apply and save automatically; click Save at bottom-right for other tabs.","正在加载设备列表…":"Loading devices…",毛玻璃模糊强度:"Frosted Blur Intensity",没有匹配的账号或命令:"No matching accounts or commands",注册并登录成功:"Registered & signed in",激活:"Activate","激活中...":"Activating...",用户名:"Username",界面密度:"Density",界面缩放:"UI Zoom",登录:"Sign In","登录 / 注册Zenari账号":"Sign In / Register Zenari Account",登录成功:"Signed in",登录或注册Zenari账号:"Sign in or register a Zenari account",白天:"Light","目标电脑「{0}」当前离线，请保持电脑端Zenari运行并连接官方实时同步。":"Target computer “{0}” is offline. Keep Zenari running with official realtime sync connected.",确认密码:"Confirm Password",管理Zenari账号与设备:"Manage Zenari account & devices","管理Zenari账号：{0}":"Manage Zenari account: {0}",紧凑:"Compact",翻译引擎:"Translation Engine",自定义分类显示与排序:"Customize category visibility & order",自定义强调色:"Custom Accent Color",自建服务:"Self-Hosted","至少 6 位字符":"At least 6 characters",舒适:"Comfortable",若服务端开启邀请注册则填写:"Required only if invite-only registration is enabled",解绑本机:"Unbind Device",设置与外观:"Settings & Appearance",设置分类:"Settings Sections","请先粘贴批量 Cookie 或选择 Cookie 文件":"Paste batch cookies or select cookie files first","请输入 Pro 兑换码或授权码":"Enter a Pro redeem code or license key",请输入密码:"Enter password",请输入用户名:"Enter username",账号:"Account",账号登录:"Account Sign-In","跨设备远程指令控制电脑仅限官方 Pro 同步服务；开源版与自建同步支持账号、Cookie、代理池、笔记与聊天记录同步。":"Cross-device remote desktop control requires Official Pro Sync. Open-source and self-hosted sync support accounts, cookies, proxy pools, notes, and chat history.","跨设备远程控制电脑仅限官方 Pro 同步服务":"Cross-device remote desktop control requires Official Pro Sync","输入 Pro 兑换码（DH-XXXX…）或 DHPRO1. 授权码":"Enter Pro redeem code (DH-XXXX…) or DHPRO1. license key",输入中:"Typing",退出登录:"Sign Out","通过官方 Pro 端到端加密通道远程控制 {0}":"Remote control {0} via Official Pro E2E encrypted channel","邀请码（可选）":"Invite Code (optional)",重试加载:"Retry","需官方 Pro 同步":"Official Pro Sync Required","官方端到端加密实时同步 · 本地加密上传，服务端仅存密文":"Official E2E encrypted realtime sync · encrypted locally, ciphertext-only on server","官方账号：{0}":"Official Account: {0}",实时同步与端到端加密口令:"Realtime Sync & E2EE Passphrase",开启官方同步:"Enable Official Sync","开启官方实时同步（消息 / 笔记 / 账号 / 加密附件）":"Enable official realtime sync (messages, notes, accounts, encrypted files)",未开启:"Off","设置端到端加密口令（至少 4 位，本机加密不传服务端）":"Set E2EE passphrase (at least 4 chars; stays on device)","Muse 旁聊 · {0}":"Muse Side Chat · {0}","Muse 旁聊":"Muse Side Chat",协议直连:"Direct Protocol",电脑端大脑:"Desktop Brain",手机端大脑:"Mobile Brain","Muse 旁聊 · 独立会话":"Muse Side Chat · Separate Thread","内置大脑 · 协议直连":"Built-in Brain · Direct Protocol","API 网关":"API Gateway",保存后自动生成:"Auto-generated after saving","暂未创建网关账号池，可在下方勾选已登录协议账号组建并发/容灾池。":"No gateway pools yet. Check signed-in protocol accounts below to build a round-robin or failover pool.","连通正常：{0}（{1}ms）· {2}":"Connected: {0} ({1}ms) · {2}",测试失败:"Test failed",旁聊:"Side Chat",已移除:"Removed",主备:"Failover",轮询:"Round-Robin",测试:"Test","本地 OpenAI 兼容网关（仅暴露已登录协议账号，Muse 走旁聊）":"Local OpenAI-Compatible Gateway (Protocol Accounts Only; Muse via Side Chat)","运行中 · {0} 次请求":"Running · {0} requests","开启本地 HTTP API 网关（对外提供 /v1/models 与 /v1/chat/completions，支持流式 SSE）":"Enable local HTTP API gateway (serves /v1/models & /v1/chat/completions with SSE streaming)","Base URL（OpenAI 接口地址）":"Base URL (OpenAI Endpoint)","允许局域网设备访问（绑定 0.0.0.0，配合下方 API Key 鉴权）":"Allow LAN access (bind 0.0.0.0, protected by API Key below)","局域网访问地址：":"LAN URLs: ","API Key（Bearer / X-API-Key 鉴权）":"API Key (Bearer / X-API-Key)",保存网关配置:"Save Gateway","复制 Base URL":"Copy Base URL","隐藏 Key":"Hide Key","显示 Key":"Show Key","复制 Key":"Copy Key","复制 curl 示例":"Copy curl Example","自定义协议账号池（从已登录协议 Agent 中勾选组建模型池）":"Custom Protocol Account Pools (Pick Signed-In Protocol Agents)",池名称:"Pool Name","如：Muse 旁聊主力池":"e.g. Muse Side-Chat Main Pool","对外 Model 别名":"Exposed Model Alias","如：muse-pool（调用时传 model）":"e.g. muse-pool (used as model param)",调度策略:"Routing Strategy",轮询负载均衡:"Round-Robin Load Balance",顺序主备兜底:"Sequential Failover","勾选池内协议账号（仅支持 Muse / Hark / Cue / 小豆 / Dot，Muse 自动旁聊；已选 {0} 个）":"Select protocol accounts in pool (Muse/Hark/Cue/Xiaodou/Dot only; Muse uses side chat · {0} selected)",全选协议号:"Select All Protocol","暂无已登录的协议账号，请先登录 Muse / Hark / Cue / 小豆 / Dot 账号后再建池。":"No signed-in protocol accounts yet. Sign in to Muse, Hark, Cue, Xiaodou, or Dot first.",更新账号池:"Update Pool",添加账号池:"Add Pool",网关密钥已重置:"Gateway API key regenerated",网关配置已保存:"Gateway settings saved","已复制网关 Base URL":"Copied gateway Base URL","请先点击「保存网关配置」生成密钥":"Click “Save Gateway” first to generate an API key","已复制网关 API Key":"Copied gateway API Key","已复制 curl 调用示例":"Copied curl example","请填写对外 Model 别名（如 muse-pool）":"Please enter an exposed model alias (e.g. muse-pool)","请至少勾选 1 个已登录协议账号":"Please select at least 1 signed-in protocol account",网关账号池已更新:"Gateway pool updated",已添加网关账号池:"Gateway pool added",网关账号池状态已更新:"Gateway pool status updated",已删除网关账号池:"Gateway pool removed",社交平台:"Social Platforms",多屏工作台:"Split Workspace",创作工作台:"Creative Studio",社交:"Social","搜索社交账号、平台或备注...":"Search social accounts, platforms, or notes...","暂无社交账号，点击右上角「+」添加。":"No social accounts yet. Click “+” in the top-right to add one.","暂无 {0} 账号，点击右上角「+」添加。":"No {0} accounts yet. Click “+” in the top-right to add one.",社交平台指纹隔离:"Social Fingerprint Isolation","支持 TikTok、WhatsApp、Telegram、Instagram、Facebook、X 及自定义站点，独立指纹与代理隔离，像原生应用一样直开使用。":"Supports TikTok, WhatsApp, Telegram, Instagram, Facebook, X, and custom sites with isolated browser fingerprints and proxies.","支持 TikTok、WhatsApp、Telegram、Instagram、Facebook、X 及自定义站点，独立指纹与代理隔离，像原生应用一样多开使用。":"Supports TikTok, WhatsApp, Telegram, Instagram, Facebook, X, and custom sites with isolated browser fingerprints and proxies.","添加 {0} 账号":"Add {0} Account","每个账号独立指纹环境与代理隔离，打开即直接呈现纯净的 {0} 界面。":"Each account has its own isolated browser fingerprint and proxy, opening directly to a clean {0} session.",添加第一个社交账号:"Add First Social Account","实验性功能：指纹浏览器处于测试阶段，请谨慎使用。":"Experimental: Fingerprint browser is in beta — use with caution.",紫罗兰:"Violet",科技蓝:"Tech Blue",青碧:"Teal",翠绿:"Emerald",暖橙:"Warm Orange",霓虹粉:"Neon Pink",极简灰:"Minimal Gray","{0} 个账号 · {1} 个群聊 · 多端云同步与设备管理":"{0} accounts · {1} group chats · Cloud sync & devices","{0} 个账号 · {1} 个群聊 · 多端同步与会员权益":"{0} accounts · {1} group chats · Cloud sync & devices",注册Zenari账号:"Register Zenari Account",登录Zenari账号:"Sign In to Zenari","感谢每一赞赏与支持「Zenari」的朋友":"Thank you to everyone who sponsors and supports Zenari","排名不分先后，名单持续更新中；头像与昵称从远端配置实时同步。":"Listed in no particular order; updated continuously.","拆分到两侧（左 AI / 右社交）":"Split to both sides (AI left / Social right)",拆分到两侧:"Split to both sides",切回左右分屏:"Back to split view","收归到左侧栏（合并双侧栏）":"Merge into the left sidebar (combine both)",收归到左侧栏:"Merge into the left sidebar","{0} 成员协同":"{0} members working together",在外部浏览器打开:"Open in external browser","导入 / 更新 Cookie":"Import / update cookie","正在拉取Special Thanks名单…":"Loading the Special Thanks list…","QQ 用户":"QQ user","同步口令（留空自动生成 6 数字 PIN）":"Sync passcode (leave blank to auto-generate a 6-digit PIN)",官方云同步:"Official cloud sync",拉取全量快照:"Pull full snapshot","后台自动备份包含全量配置（Cookie + 内置大脑 + MCP + 网关 / IM + 代理池）":"Background auto-backup includes the full config (cookies + built-in brain + MCP + gateway/IM + proxy pools)","设置端到端加密口令（至少 4 ，本机加密不传服务端）":"Set an end-to-end encryption passcode (at least 4 characters; encrypted on this device, never sent to the server)","端到端加密口令（至少 4 ，本机加密不传服务端）":"End-to-end encryption passcode (at least 4 characters; encrypted locally, never sent to the server)","同步用户名（3~64 ）":"Sync username (3-64 characters)","账号登录密码（至少 6 ）":"Account password (at least 6 characters)","设置/输入端到端加密口令（至少 4 ，两端需一致）":"Set or enter the end-to-end passcode (at least 4 characters; must match on both devices)","自动同步中包含全量配置（内置大脑 / MCP / 网关 / IM / 应用设置）":"Auto sync includes the full config (built-in brain / MCP / gateway / IM / app settings)","设置加密口令（至少 4 ）":"Set encryption passcode (at least 4 characters)",打开文件置:"Open file location","已从文件载入大体积备份，直接输入口令点击「解密并导入」即可":"Large backup loaded from the file; just enter the passcode and click Decrypt & import","一键全量备份 / 恢复（总开关：Cookie 登录态 + 内置大脑 + MCP + 网关 / IM + 代理池 + 应用设置）":"One-click full backup / restore (master switch: cookie sessions + built-in brain + MCP + gateway/IM + proxy pools + app settings)",已由全量总开关自动包含账号代理与代理池配置:"Account proxies and proxy pools are already included by the full-backup master switch","同步成功：新增 {0} 个账号，更新 {1} 个账号，写入 {2} 个登录态{3}{4}{5}{6}":"Sync succeeded: {0} accounts added, {1} updated, {2} sessions written{3}{4}{5}{6}","，已恢复全量配置{0}":", full config restored{0}","（含 {0} 个 MCP）":" (incl. {0} MCP servers)","防止电脑休眠（运行期间保持系统唤醒）":"Prevent sleep (keep the system awake while the app is running)",文件下载置:"File download location","超过此时长未使用的后台网页将自动释放（最低保留一半热槽，切入群聊不再清空）；设为 0 表示不自动回收。":"Background pages idle longer than this are released automatically (at least half the hot slots stay loaded; switching to a group chat no longer clears them). Set 0 to disable auto-release.","安装步骤：① 点「一键准备扩展目录」（自动定并选中 {0} 文件夹）；② 点「复制 chrome://extensions」在 Chrome / Edge 打开并开启右上角「开发者模式」；③ 直接把选中的 {0} 文件夹拖进扩展页面（或点「加载未打包的扩展程序」选中该文件夹），再把上方端口与配对密钥填入扩展。":"Install steps: 1) Click Prepare extension folder (it locates and selects the {0} folder). 2) Click Copy chrome://extensions, open it in Chrome/Edge and turn on Developer mode (top right). 3) Drag the selected {0} folder onto the extensions page (or click Load unpacked and pick that folder), then fill the port and pairing key from above into the extension.",常用档:"Common presets",启用社交账号功能:"Enable social account features","开启后展示社交侧栏、指纹容器与协议接入入口；关闭可保持界面简洁":"Shows the social sidebar, fingerprint containers and protocol entry points; turn off to keep the interface minimal",侧栏停靠置:"Sidebar dock position","两侧分栏在宽屏默认并排显示；收归左侧栏将在左侧导航栏顶部切换，也可在侧栏顶部一键互切":"On wide screens both columns show side by side by default; the merged left-sidebar mode toggles at the top of the left navigation, and you can switch between the two anytime from the sidebar top",两侧分栏:"Split columns",收归左侧栏:"Merge into left sidebar",'可选：输入 JSON 数组覆盖内置规则，例如 [{"id":"muse","name":"Muse","hostPatterns":["muse.ai"],"composerSelectors":["textarea"]}]':'Optional: paste a JSON array to override the built-in rules, e.g. [{"id":"muse","name":"Muse","hostPatterns":["muse.ai"],"composerSelectors":["textarea"]}]',"勾选要显示的平台或分组，使用上下按钮调整先后顺序（「全部」固定在首）。":"Tick the platforms or groups to show, and use the up/down buttons to reorder (All stays first).","支持纯动态入口（如 socks5://user:pass@host:1000）及模板占符：{0}（按账号粘性会话，可一键换 IP）、{1}（按连接随机换 IP）":"Supports plain dynamic endpoints (e.g. socks5://user:pass@host:1000) plus template tokens: {0} (sticky session per account, one-tap IP change), {1} (random IP per connection)","3~64 字母、数字或 . _ - @":"3-64 letters, digits or . _ - @","至少 6 字符":"At least 6 characters","{0} 成员 · 点击开始群聊":"{0} members · tap to start the group chat","导入 / 更新 Gemini Cookie":"Import / update Gemini cookie","粘贴包含 __Secure-1PSID / __Secure-1PSIDTS 的 Cookie（Header / Netscape / JSON）":"Paste a cookie containing __Secure-1PSID / __Secure-1PSIDTS (header / Netscape / JSON)",验证并更新:"Verify & update","已接入 Gemini 原生协议（无内置 WebView 避免封控），支持流式对话、附件上传、多图生成与群聊协同。":"Connects to Gemini through its native protocol (no built-in WebView, so Google's bot checks can't flag it). Supports streaming replies, file uploads, multi-image generation and group-chat teamwork.","导入 Cookie（需含 __Secure-1PSID / __Secure-1PSIDTS）":"Import cookie (must contain __Secure-1PSID / __Secure-1PSIDTS)","粘贴 Cookie 请求头（__Secure-1PSID=...; __Secure-1PSIDTS=...）、Netscape cookies.txt 或 JSON 数组...":"Paste a cookie header (__Secure-1PSID=...; __Secure-1PSIDTS=...), a Netscape cookies.txt file, or a JSON array...","导入 Cookie 并验证":"Import cookie & verify","在外部浏览器打开 Gemini":"Open Gemini in external browser","Gemini · 原生协议账号":"Gemini · native protocol account","为防止内置 WebView 触发 Google 风控封号，Gemini 采用纯原生协议直连。请在系统浏览器登录 gemini.google.com 后导入 Cookie 接入，建议固定代理线路使用。":"To keep Google's bot checks from flagging a built-in WebView, Gemini connects through its native protocol only. Sign in to gemini.google.com in your system browser, then import the cookie here; a fixed proxy line is recommended.","{0} 进行中":"{0} in progress","{0} 待确认":"{0} awaiting confirmation","{0} 受阻":"{0} blocked",本轮:"This round","请先粘贴包含 __Secure-1PSID 的 Gemini Cookie":"Paste a Gemini cookie containing __Secure-1PSID first","已定 browser-extension 文件夹（路径已复制，可直接拖进 Chrome 扩展页）：{0}":"browser-extension folder selected (path copied; drag it straight into Chrome's extensions page): {0}","已定扩展文件夹：{0}":"Extension folder selected: {0}","登录中...":"Signing in...",立即登录:"Sign in now","四端通用账号，用于多端云同步、远程控制与登录设备管理":"One account for all platforms, for multi-device cloud sync, remote control and device management","Shell 与文件读写也加入全局串行队列（防止多成员并发跑命令抢资源）":"Shell and file operations also join the global serial queue (prevents members competing for resources when running commands in parallel)",一键上报日志:"Submit logs",一键收集并上报脱敏日志:"One-click diagnostic log report","仅上报功能计数、版本号与平台等匿名指标，不包含账号、Cookie、聊天记录、提示词或代理地址；取消勾选后立即停止统计。":"Only anonymous metrics such as feature counts, app version and platform are reported. It never includes accounts, cookies, chats, prompts or proxy addresses; unchecking stops telemetry immediately.",刷新队列:"Refresh queue","匿名使用统计（帮助改进常用功能与稳定性）":"Anonymous usage stats (helps improve features and stability)",复制工单号:"Copy ticket ID",导出本地日志:"Export local logs","工单号：":"Ticket ID:",已复制工单号:"Ticket ID copied","控制队列：执行中 {0} ({1}) · 排队 {2}":"Control queue: running {0} ({1}) · waiting {2}","控制队列：空闲":"Control queue: idle","环境摘要（已脱敏）":"Environment summary (sanitized)","脱敏日志预览（{0} 行 · {1} KB）":"Sanitized log preview ({0} lines · {1} KB)","补充遇到的问题简述（选填，例如：macOS 切号闪退 / 群聊报 TLS 错误）":"Briefly describe the issue (optional, e.g. macOS crash on account switch / TLS error in group chat)","遇到闪退、掉线或报错时可手动收集运行日志；已自动剥离 Cookie、Token、密钥、邮箱、手机号与本机用户名，决不会自动上传。":"Collect runtime logs manually when the app crashes, disconnects or shows errors. Cookies, tokens, secrets, emails, phone numbers and your username are stripped automatically, and nothing is ever uploaded on its own.",预览脱敏日志:"Preview sanitized logs"},xf="maam_language",_o=My;function Ty(){try{const e=localStorage.getItem(xf);if(e==="zh-CN"||e==="en")return e}catch{}return"en"}let to=Ty();document.documentElement.lang=to;document.title=to==="en"?"Zenari · AI Account Manager":"Zenari";function Bo(){return to}function qy(e){to=e,document.documentElement.lang=e,document.title=e==="en"?"Zenari · AI Account Manager":"Zenari";try{localStorage.setItem(xf,e)}catch{}}function r(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Sf(e,n){return n.length===0?e:e.replace(/\{(\d+)\}/g,(s,l)=>Number(l)<n.length?String(n[Number(l)]):s)}function u(e,...n){const s=to==="en"&&Object.hasOwn(_o,e)?_o[e]:e;return Sf(s,n)}function o(e,...n){const s=to==="en"&&Object.hasOwn(_o,e)?r(_o[e]):e;return Sf(s,n)}const _y=/[\u4e00-\u9fff]/,Db={每日上限:"Daily limit",每月上限:"Monthly limit",周限额:"Weekly limit","5小时限额":"5h limit","5小时":"5h",每日:"Daily",月上限:"Monthly",额外:"Extra",额外的使用额度:"Extra usage quota",额外额度:"Extra quota",基础额度:"Base quota",免费额度:"Free quota",订阅版:"Subscribed",赠送版:"Complimentary",免费版:"Free",无限额度:"Unlimited",额度充足:"Sufficient quota",额度偏低:"Low quota",额度已用尽:"Quota depleted",已用尽:"Depleted",已满:"Full",用尽:"Depleted",已限额:"Rate limited",从不过期:"Never expires","正在同步额度…":"Syncing quota…",协议已连接:"Connected","Dot 已连接":"Dot connected","ChatGPT Dot 原生通道":"ChatGPT Dot Protocol","ChatGPT 订阅":"ChatGPT Plan","Hark 额度":"Hark Quota","Hark 用量":"Hark Usage",小豆额度:"Xiaodou Quota",即将重置:"Resetting soon","Credits 可用":"Credits available","Credits 无限":"Unlimited credits",正常:"Normal",可用:"Available",套餐:"Plan",今日:"Today",周:"Weekly",云端连接测试通过:"Cloud connection verified","WebDAV 连接测试通过":"WebDAV connection verified",已手动加密上传至云端:"Encrypted & uploaded to cloud",已从云端拉取并合并:"Pulled and merged from cloud",自动静默同步完成:"Auto sync completed",登录态变更已自动同步至云端:"Session update synced to cloud",自动同步已关闭:"Auto sync is off","云端尚无备份，变更后将自动创建":"No cloud backup yet; will create after changes","Cue 登录成功，已接入原生协议通道":"Cue signed in via direct protocol","Hark Google 登录成功，正在打开账号…":"Hark Google sign-in succeeded. Opening account…","已同步 ChatGPT Dot 协议状态与额度信息":"Synced ChatGPT Dot status and quota","已同步 Hark 轻量协议状态与额度":"Synced Hark status and quota","已同步 Muse 轻量协议状态与额度":"Synced Muse status and quota",已同步小豆协议状态与额度:"Synced Xiaodou status and quota","已通过 Cookie 更新账号登录态并刷新页面":"Session updated via cookie and page reloaded","已通过 Cookie 更新账号登录态，点击账号即可加载":"Session updated via cookie. Click the account to load","已通过 Cookie 更新账号登录态，点击账号即可进入":"Session updated via cookie. Click the account to open","已通过 Cookie 添加一个账号":"Account added via cookie",已保存并启用全局前置线路中转代理:"Global relay proxy saved and enabled",已关闭全局前置线路中转代理:"Global relay proxy disabled","已开启协议抓包诊断：请在账号页面触发一次授权点击或文件上传，再到设置中导出抓包":"Packet diagnostics enabled. Trigger an auth click or upload, then export from Settings.",已关闭协议抓包诊断:"Packet diagnostics disabled","已在应用内打开 Google 授权弹窗，完成授权后将自动返回…":"Google sign-in popup opened. Returns automatically after completion…","已在系统浏览器打开 Google 授权页；完成授权后本页连接器状态会自动同步（如回调页提示登录，请在系统浏览器登录同一 Muse 账号）":"Google sign-in opened in system browser. Sign in to the same Muse account to sync automatically.","Google OAuth 按政策禁止内嵌 WebView，请使用邮箱、手机号登录，或点击账号设置使用「导入 Cookie」载入系统浏览器登录态":"Google OAuth blocks embedded WebViews. Sign in with email/phone or import cookies in Account Settings.","已在系统浏览器打开站点，登录后可在账号设置导入 Cookie":"Opened the site in your browser. Sign in there, then import cookies in Account Settings.","Google OAuth 按政策需使用系统浏览器，请使用邮箱/手机号登录，或在账号设置中通过「导入 Cookie」载入登录态":"Google OAuth requires the system browser. Sign in with email/phone or import cookies in Account Settings.","OpenAI 浏览器授权等待超时（10 分钟），可重新点击登录":"OpenAI browser sign-in timed out (10 min). Try signing in again.","该账号正在清理本地资料，请稍后重试或重新创建":"Account local data is still cleaning up. Retry shortly or recreate.","账号归属核对失败，已回到管理页":"Account ownership check failed; returned to manager.","上次已提交账号的系统 Profile 已丢失，已停留在管理页":"Saved account system profile is missing; stayed on manager.","上次已提交账号的 Windows WebView2 资料目录缺失，已停留在管理页":"Saved Windows WebView2 profile folder is missing; stayed on manager.","上次记录的账号键不存在或已清理，已回到管理页":"Last active account no longer exists; returned to manager.","HTTP 端点认证失败（401/403），请检查认证头与令牌":"HTTP endpoint auth failed (401/403). Check auth header and token.","HTTP 端点认证失败（401/403）":"HTTP endpoint auth failed (401/403)","远端尚无备份文件（404）":"No remote backup file found (404)","远端 HTTP 备份内容为空":"Remote HTTP backup is empty","远端 HTTP 备份体积超出限制":"Remote HTTP backup exceeds size limit","HTTP 同步端点连接成功，已检测到远端加密备份":"HTTP sync endpoint connected; remote encrypted backup found","HTTP 同步端点连通（远端尚无备份，可点击上传创建）":"HTTP sync endpoint reachable (no remote backup yet; click upload to create)","Cloudflare 槽位访问口令不匹配（401/403）":"Cloudflare slot access token mismatch (401/403)","Cloudflare 槽位尚无备份文件（404）":"No backup in Cloudflare slot (404)","Cloudflare 槽位内容为空":"Cloudflare slot content is empty","Cloudflare 槽位体积超出限制":"Cloudflare slot payload exceeds size limit","同步包超过 Cloudflare Worker 大小上限":"Sync bundle exceeds Cloudflare Worker size limit","GitHub Token 无效或缺少 gist 权限":"GitHub Token invalid or missing gist scope","GitHub Token 无效或已过期":"GitHub Token invalid or expired","GitHub 认证失败或缺少 gist 权限（401/403）":"GitHub auth failed or missing gist scope (401/403)","GitHub Token 无效或无权读取该 Gist（401/403）":"GitHub Token invalid or cannot read Gist (401/403)","找不到指定的 GitHub Gist（404）":"GitHub Gist not found (404)","找不到指定的 Gist ID（404），可留空以便上传时自动创建私有 Gist":"Gist ID not found (404). Leave blank to auto-create a private Gist on upload.","找不到指定的 Gist ID（404），请清空 Gist ID 以重新自动创建私有 Gist":"Gist ID not found (404). Clear Gist ID to auto-create a private Gist.","尚未绑定 GitHub Gist ID，请先从源设备上传或填写已有 Gist ID":"GitHub Gist ID is not bound yet. Upload from source device first or enter an existing Gist ID.","尚未绑定 GitHub Gist ID，请先在源设备上传或填写 Gist ID":"GitHub Gist ID is not bound yet. Upload from source device first or enter an existing Gist ID.","请填写有效的 GitHub Token（需包含 gist 权限）":"Enter a valid GitHub Token (with gist scope)","请填写 GitHub Token（需具备 gist 权限）":"Enter a GitHub Token (with gist scope)","请填写 GitHub Token":"Enter a GitHub Token","Cloudflare 槽位访问口令至少需要 8 个字符":"Cloudflare access token must be at least 8 characters","Cloudflare 槽位名仅支持 1~64 位字母、数字、下划线或连字符":"Cloudflare slot ID supports 1–64 alphanumeric, _ or - chars only","正在连接下载服务器...":"Connecting to download server…","正在下载安装包...":"Downloading installer…","正在校验安装包完整性...":"Verifying installer integrity…","安装包 SHA-256 校验失败，请重试":"Installer SHA-256 verification failed. Please retry.","更新包 SHA-256 校验失败，请重试":"Update package SHA-256 verification failed. Please retry.","请先开启“允许安装未知来源应用”，开启后返回再次点击安装":'Enable "Install unknown apps" in settings, then return and tap Install again.',"已调起系统安装器，请按提示完成覆盖更新":"System installer opened. Follow prompts to update.",已有更新任务正在进行中:"An update task is already in progress","当前仓库尚未发布任何 GitHub Release 版本。":"No GitHub Release has been published yet.",已下载更新包并打开文件:"Update downloaded and opened","已启动安装程序，正在退出并完成替换...":"Installer launched, exiting to update…","已在 Safari 打开新版 IPA 下载地址，下载后请通过自签工具覆盖安装":"Opened new IPA URL in Safari. Install via your sideloading tool.","已打开 DMG 镜像，请将应用拖入 Applications 完成覆盖安装":"Opened DMG image. Drag the app into Applications to update.","Cue 会话有效":"Cue session active","Cue 用户登录态无效":"Cue session invalid","Cue 未找到可用 Agent 会话":"No available Cue agent session found","Cue Agent 返回错误":"Cue Agent returned an error","Cue 未返回有效回复":"Cue did not return a valid reply","ChatGPT Dot 鉴权已过期，请重新登录":"ChatGPT Dot auth expired. Please sign in again.","ChatGPT 当前未登录，请重新授权登录":"ChatGPT is not signed in. Please authorize again.","ChatGPT 触发风控验证，请切回网页端窗口手动完成验证":"ChatGPT triggered verification. Switch to web view to complete it.","Hark 会话无效":"Hark session invalid","Hark 未登录":"Hark is not signed in","Hark 登录已过期":"Hark sign-in expired","Muse 会话未登录":"Muse is not signed in","Muse 登录已过期":"Muse sign-in expired","Muse CVM 机密实例需走网页端":"Muse CVM instance requires web view","Muse VM 暂未分配，回退 WebView":"Muse VM not ready; fell back to WebView","小豆登录态已失效，请重新登录或导入 Cookie":"Xiaodou session expired. Sign in again or import cookies.",小豆未返回有效文本内容:"Xiaodou returned empty text",小豆流式回复失败:"Xiaodou stream reply failed","缺少 Hark 登录 Cookie":"Missing Hark sign-in cookie","缺少小豆（豆包）登录 Cookie":"Missing Xiaodou (Doubao) sign-in cookie","所选代理池内没有可用节点（如已勾选订阅节点请先保存代理池）":"No available nodes in the selected proxy pool (save pool first if using subscription nodes)","当前平台不支持内置 sing-box 二级链式代理测试":"Chained sing-box proxy testing is not supported on this platform",仅账号管理页可以拉取云端同步:"Only Account Manager can pull cloud sync",仅账号管理页可以生成云同步配置二维码:"Only Account Manager can generate cloud sync config QR",仅账号管理页可以导入云同步配置:"Only Account Manager can import cloud sync config",仅账号管理页可以保存云端同步配置:"Only Account Manager can save cloud sync config",仅账号管理页可以测试云端连接:"Only Account Manager can test cloud connection",仅账号管理页可以推送云端同步:"Only Account Manager can push cloud sync",仅账号管理页可以配置浏览器伴侣:"Only Account Manager can configure browser companion",仅账号管理页可以打开浏览器扩展目录:"Only Account Manager can open browser extension folder",仅账号管理页可以预热账号:"Only Account Manager can prewarm accounts",仅账号管理页可以批量切换轻量模式:"Only Account Manager can batch switch lightweight mode",当前没有需要切换的账号:"No accounts need switching",仅账号管理页可以读取媒体缓存:"Only Account Manager can read cached media",仅账号管理页可以保存附件:"Only Account Manager can save attachments",仅账号管理页可以保存消息通道配置:"Only Account Manager can save messaging channel settings",仅账号管理页可以删除消息通道:"Only Account Manager can delete messaging channels",仅账号管理页可以查看消息通道状态:"Only Account Manager can view messaging channel status",仅账号管理页可以发起微信扫码绑定:"Only Account Manager can start WeChat QR sign-in",仅账号管理页可以轮询微信扫码状态:"Only Account Manager can poll WeChat QR sign-in",仅账号管理页可以保存笔记:"Only Account Manager can save notes",仅账号管理页可以删除笔记:"Only Account Manager can delete notes",仅账号管理页可以导出笔记:"Only Account Manager can export notes","仅账号管理页可以切换 AI 笔记本权限":"Only Account Manager can change AI notebook permissions","仅账号管理页可以处理 AI 笔记请求":"Only Account Manager can resolve AI note actions","仅账号管理页可以撤销 AI 笔记操作":"Only Account Manager can undo AI note actions",仅账号管理页可以处理群聊授权:"Only Account Manager can resolve group approvals",仅账号管理页可以查看浏览器伴侣状态:"Only Account Manager can view browser companion status",外部消息通道仅支持桌面端:"External messaging channels are desktop-only","微信 iLink 通道仅支持桌面端":"WeChat iLink channel is desktop-only",浏览器伴侣仅支持桌面端:"Browser companion is desktop-only",无效的缓存文件名:"Invalid cache filename",缓存媒体文件不存在:"Cached media file not found","缓存文件体积过大，请使用保存功能到本地查看":"Cached file is too large for inline preview; use Save to open locally",当前平台暂不支持保存到下载目录:"Saving to Downloads is not supported on this platform",缓存文件已被清理或不存在:"Cached file was cleared or does not exist",仅账号管理页可以刷新代理会话:"Only Account Manager can rotate proxy sessions",仅账号管理页可以登录自建同步服务:"Only Account Manager can sign in to self-hosted sync",仅账号管理页可以查看已登录设备:"Only Account Manager can list signed-in devices",仅账号管理页可以踢出同步设备:"Only Account Manager can revoke sync devices",仅账号管理页可以退出自建同步登录:"Only Account Manager can sign out of self-hosted sync",仅账号管理页可以拉取实时消息:"Only Account Manager can pull realtime messages",请先登录或注册自建同步账号:"Please sign in or register a self-hosted sync account first",请先登录自建同步账号:"Please sign in to self-hosted sync first",自建同步地址格式无效:"Invalid self-hosted sync server URL",自建同步协议无效:"Invalid self-hosted sync protocol","自建同步连接成功，已检测到远端加密快照":"Self-hosted sync connected; remote encrypted snapshot found","自建同步连通（远端尚无快照，可点击上传或发送消息创建）":"Self-hosted sync reachable (no remote snapshot yet)",自建同步服务账号连接成功:"Self-hosted sync account connected","自建同步登录已失效，请重新登录":"Self-hosted sync session expired. Please sign in again","自建同步服务未保存云端快照（404）":"No snapshot saved on self-hosted sync server (404)",自建同步快照内容为空:"Self-hosted sync snapshot is empty",自建同步快照体积超出限制:"Self-hosted sync snapshot exceeds size limit",实时消息已是最新:"Realtime messages are up to date",已退出自建同步账号:"Signed out of self-hosted sync",尚未配置自建同步加密口令:"Self-hosted sync passphrase is not configured",自建同步服务地址格式无效:"Invalid self-hosted sync server URL",自建同步服务协议无效:"Invalid self-hosted sync server protocol",访问令牌包含非法换行符:"Access token contains illegal line breaks","用户名需为 3~64 个字符":"Username must be 3–64 characters","用户名仅支持字母、数字及 . _ - @":"Username supports letters, digits, and . _ - @ only","登录密码长度需为 6~256 个字符":"Password must be 6–256 characters","密码长度需在 6~256 个字符之间":"Password must be between 6 and 256 characters",注册失败:"Registration failed",登录失败:"Sign-in failed",解析自建同步登录响应失败:"Failed to parse self-hosted sync login response","自建同步登录状态已失效，请重新登录":"Self-hosted sync session expired. Please sign in again","自建同步登录已失效或被下线，请重新登录":"Self-hosted sync session expired or revoked. Please sign in again",获取设备列表失败:"Failed to fetch device list",解析设备列表响应失败:"Failed to parse device list response","目标设备 ID 无效":"Invalid target device ID",未找到目标设备:"Target device not found",下线设备失败:"Failed to revoke device",自建同步服务不可达:"Self-hosted sync server unreachable","自建同步服务连通，尚未登录（当前开放注册，请先注册或登录账号）":"Self-hosted sync reachable, not signed in (registration is open; register or sign in first)","自建同步服务连通，尚未登录（请用已有账号密码登录）":"Self-hosted sync reachable, not signed in (sign in with an existing account)",测试自建同步失败:"Failed to test self-hosted sync","自建同步账号已就绪（尚无快照，上传后将自动同步）":"Self-hosted sync ready (no snapshot yet; uploads automatically after changes)","云端快照已被其他设备更新，请先拉取一次再上传":"Cloud snapshot was updated by another device. Pull first before uploading","云端快照已被其他设备更新，请先拉取合并后重试":"Cloud snapshot was updated by another device. Pull and merge before retrying",上传快照到自建服务失败:"Failed to upload snapshot to self-hosted server",从自建服务拉取快照失败:"Failed to pull snapshot from self-hosted server",解析自建服务快照失败:"Failed to parse self-hosted snapshot",自建同步服务尚无云端快照:"No cloud snapshot on self-hosted sync server yet",推送增量事件失败:"Failed to push incremental events",拉取增量事件失败:"Failed to pull incremental events",解析自建服务增量事件失败:"Failed to parse self-hosted incremental events","同步附件 SHA-256 标识无效":"Invalid sync attachment SHA-256",上传加密附件失败:"Failed to upload encrypted attachment","云端暂未同步该附件（请先在原设备上传同步）":"Attachment not synced to cloud yet (sync from the original device first)",下载加密附件失败:"Failed to download encrypted attachment",同步附件哈希校验失败:"Synced attachment hash verification failed",注册邀请码无效:"Invalid registration invite code",服务端已关闭注册:"Registration is closed on the server","已存在管理员账号，服务端已自动关闭公开注册":"Admin account exists; public registration is automatically closed",用户名已存在:"Username already exists",用户名或密码错误:"Invalid username or password",缺少访问令牌:"Missing access token",登录令牌已失效或设备已被下线:"Access token expired or device revoked",快照密文不能为空:"Snapshot ciphertext cannot be empty",快照体积超出服务端限制:"Snapshot exceeds server size limit",事件列表不能为空:"Event list cannot be empty",事件字段无效或超出大小限制:"Invalid event payload or size limit exceeded","单次最多提交 200 条增量事件":"Maximum 200 incremental events per batch","Blob 内容不能为空":"Blob content cannot be empty","Blob 标识必须为 64 位小写十六进制 SHA-256":"Blob ID must be 64 lowercase hex SHA-256 chars","Blob 超出体积限制":"Blob exceeds size limit","内容 SHA-256 与路径不一致":"Content SHA-256 does not match path","未找到目标 Blob":"Target blob not found","保存 Blob 失败":"Failed to save blob","写入 Blob 失败":"Failed to write blob","创建 Blob 目录失败":"Failed to create blob directory",写入快照失败:"Failed to write snapshot",提交事件失败:"Failed to commit events",提交失败:"Commit failed",读取事件失败:"Failed to read events",读取请求体失败:"Failed to read request body",请求体积超出服务端限制:"Request body exceeds server size limit","JSON 格式无效":"Invalid JSON format","JSON 解析失败":"Failed to parse JSON",未知接口路径:"Unknown endpoint path",服务内部繁忙:"Server busy internally",服务繁忙:"Server busy",数据库读取失败:"Failed to read database",事务开启失败:"Failed to begin database transaction",创建用户失败:"Failed to create user",签发设备令牌失败:"Failed to issue device token",查询失败:"Query failed",查询设备失败:"Failed to query devices","Muse 审批 ID 格式无效":"Invalid Muse approval ID format",网页会话收到新回复:"New reply received in web session",同步时上轮回复未完成:"Previous reply incomplete during sync",初始化事件密钥派生失败:"Failed to initialize event key derivation",初始化事件加密器失败:"Failed to initialize event cipher",加密增量事件失败:"Failed to encrypt incremental event",增量事件密文格式无效:"Invalid incremental event ciphertext format",不支持的增量事件加密版本:"Unsupported incremental event encryption version","增量事件 salt 损坏":"Corrupted incremental event salt","增量事件 nonce 损坏":"Corrupted incremental event nonce",增量事件密文损坏:"Corrupted incremental event ciphertext",增量事件加密参数长度无效:"Invalid incremental event cipher parameter length",初始化事件解密器失败:"Failed to initialize event decryptor",同步口令不匹配或增量事件已损坏:"Passphrase mismatch or corrupted incremental event",解析增量事件内容失败:"Failed to parse incremental event payload",附件内容为空:"Attachment content is empty","附件体积超出 14MB 同步上限":"Attachment size exceeds 14MB sync limit",初始化附件加密器失败:"Failed to initialize attachment cipher",加密附件失败:"Failed to encrypt attachment",同步附件密文格式无效:"Invalid sync attachment ciphertext format",不支持的同步附件加密版本:"Unsupported sync attachment encryption version","同步附件 salt 损坏":"Corrupted sync attachment salt","同步附件 nonce 损坏":"Corrupted sync attachment nonce",同步附件密文损坏:"Corrupted sync attachment ciphertext",同步附件加密参数长度无效:"Invalid sync attachment cipher parameter length",初始化附件解密器失败:"Failed to initialize attachment decryptor",同步口令不匹配或附件密文已损坏:"Passphrase mismatch or corrupted attachment ciphertext",绑定的代理池或指定节点不可用:"Bound proxy pool or selected node is unavailable",无法打开目录选择器:"Unable to open folder picker",下载目录路径包含不支持的字符:"Download folder path contains unsupported characters",仅账号管理页可以选择下载目录:"Only Account Manager can pick a download folder",当前平台不支持选择下载目录:"Selecting a download folder is not supported on this platform",订阅节点缺少本地端口:"Subscription node is missing a local port",无法获取下载目录:"Unable to resolve downloads directory","等待页面预热连接后自动发送…":"Waiting for page warm-up before sending…","等待页面就绪，正在重试发送…":"Waiting for page to become ready, retrying send…","Dot 网页模式仅支持桌面端":"Dot web mode is only supported on desktop","已在等待当前 Cue 账号的浏览器授权":"Already waiting for browser authorization for this Cue account","等待浏览器授权超过 10 分钟，请重新登录":"Browser authorization timed out after 10 minutes, please sign in again","Hark 授权已失效，请返回登录页重试":"Hark authorization expired, please return to the sign-in page and retry","Hark 授权回调缺少有效凭据":"Hark authorization callback is missing valid credentials","Hark 登录回调校验失败，请重新登录":"Hark sign-in callback verification failed, please sign in again","写入账号 Cookie 中断":"Interrupted while writing account cookies","写入账号 Cookie 超时":"Timed out while writing account cookies","读取账号 Cookie 失败":"Failed to read account cookies","读取账号 Cookie 中断":"Interrupted while reading account cookies","读取账号 Cookie 超时":"Timed out while reading account cookies","请至少开启「系统弹窗通知」或「提示音」中的一项":"Enable at least one of Desktop Popup Notification or Sound Alert","拉取订阅超时，请检查网络连接或代理设置":"Subscription fetch timed out. Check your network connection or proxy settings.","匿名使用统计（帮助改进常用功能与稳定性）":"Anonymous usage statistics (helps improve features & stability)","仅上报功能计数、版本号与平台等匿名指标，不包含账号、Cookie、聊天记录、提示词或代理地址；取消勾选后立即停止统计。":"Only sends anonymous feature counts, app version, and platform. Never includes accounts, cookies, chats, prompts, or proxy URLs.",一键收集并上报脱敏日志:"One-click Sanitized Diagnostic Report","遇到闪退、掉线或报错时可手动收集运行日志；已自动剥离 Cookie、Token、密钥、邮箱、手机号与本机用户名，决不会自动上传。":"Collect runtime logs manually when errors or crashes happen. Automatically redacts cookies, tokens, secrets, emails, phone numbers, and local usernames. Never auto-uploaded.","补充遇到的问题简述（选填，例如：macOS 切号闪退 / 群聊报 TLS 错误）":"Brief description (optional, e.g. crash on switch / group TLS error)",预览脱敏日志:"Preview Logs",一键上报日志:"Upload Report",导出本地日志:"Export Local File","生成中...":"Collecting...","工单号：":"Ticket ID: ",复制工单号:"Copy Ticket ID",已复制工单号:"Ticket ID copied","环境摘要（已脱敏）":"Environment Summary (Sanitized)","脱敏日志预览（{0} 行 · {1} KB）":"Sanitized Log Preview ({0} lines · {1} KB)","Shell 与文件读写也加入全局串行队列（防止多成员并发跑命令抢资源）":"Also serialize Shell & File tools in global queue (prevents concurrent resource contention)","控制队列：空闲":"Control Queue: Idle","控制队列：执行中 {0} ({1}) · 排队 {2}":"Control Queue: Running {0} ({1}) · Waiting {2}",刷新队列:"Refresh Queue"},By=[[/^(.+?)\s*·\s*每日$/,(e,n)=>`${oe(n)} · Daily`],[/^(.+?)\s*·\s*每月$/,(e,n)=>`${oe(n)} · Monthly`],[/^(?:已使用|已用)\s*(\d+(?:\.\d+)?)%$/,(e,n)=>`Used ${n}%`],[/^已用\s*(.+?)\s*\/\s*(.+)$/,(e,n,s)=>`Used ${n} / ${s}`],[/^(\d+(?:\.\d+)?)%（剩余\s*(.+?)）$/,(e,n,s)=>`${n}% (${s} left)`],[/^剩余\s*(\d+(?:\.\d+)?)%$/,(e,n)=>`${n}% left`],[/^剩余(?:额度)?\s*(.+)$/,(e,n)=>`${n} left`],[/^余\s*(.+?)\s*积分$/,(e,n)=>`${n} credits left`],[/^余\s*(.+)$/,(e,n)=>`${n} left`],[/^(.+?)\s*积分$/,(e,n)=>`${n} credits`],[/^Credits 余额\s*(.+)$/,(e,n)=>`Credits: ${n}`],[/^当前\s*(.+?)\s*\/\s*(.+)$/,(e,n,s)=>`${n} / ${s}`],[/^今天\s*(.+?)\s*重置$/,(e,n)=>`Resets today ${n}`],[/^明天\s*(.+?)\s*重置$/,(e,n)=>`Resets tomorrow ${n}`],[/^(?:将在\s*)?(\d{4})年(\d{1,2})月(\d{1,2})日(?:\s*([0-9:]+))?\s*重置$/,(e,n,s,l,c)=>c?`Resets ${n}-${s}-${l} ${c}`:`Resets ${n}-${s}-${l}`],[/^(?:将在\s*)?(\d{1,2})月(\d{1,2})日(?:\s*([0-9:]+))?\s*重置$/,(e,n,s,l)=>l?`Resets ${n}/${s} ${l}`:`Resets ${n}/${s}`],[/^(?:每周限额将在|周限额重置时间[:：]?|将在)\s*(.+?)\s*重置$/,(e,n)=>`Resets ${n}`],[/^(?:每周限额将在|周限额重置时间[:：]?|将在)\s*(.+)$/,(e,n)=>`Resets ${n}`],[/^约\s*(\d+)\s*天后重置$/,(e,n)=>`Resets in ~${n}d`],[/^约\s*(\d+)\s*小时\s*(\d+)\s*分\s*后重置$/,(e,n,s)=>`Resets in ~${n}h ${s}m`],[/^约\s*(\d+)\s*小时后重置$/,(e,n)=>`Resets in ~${n}h`],[/^约\s*(\d+)\s*分钟后重置$/,(e,n)=>`Resets in ~${n}m`],[/^(.+?)\s*重置$/,(e,n)=>`Resets ${n}`],[/^周期[:：]\s*(.+)$/,(e,n)=>`Period: ${n}`],[/^有效期至\s*(.+)$/,(e,n)=>`Valid until ${n}`],[/^(.+?)额度$/,(e,n)=>`${oe(n)} quota`],[/^已开启自动同步（每\s*(\d+)\s*分钟\s*\/\s*登录变更即时触发）$/,(e,n)=>`Auto sync on (every ${n} min / instant on sign-in)`],[/^已开启自动同步（每\s*(\d+)\s*分钟）$/,(e,n)=>`Auto sync on (every ${n} min)`],[/^(启动|恢复)检查：本地已是最新$/,(e,n)=>`${n==="启动"?"Startup":"Resume"} check: up to date`],[/^(启动|恢复)已自动合并（新增\s*(\d+)\s*\/\s*更新\s*(\d+)\s*账号(?:\s*\/\s*同步\s*(\d+)\s*登录态)?）$/,(e,n,s,l,c)=>`${n==="启动"?"Startup":"Resume"} auto-merged (+${s} added, ${l} updated${c?`, ${c} sessions`:""})`],[/^已注册并登录自建账号\s+(.+)$/,(e,n)=>`Registered and signed in as ${n}`],[/^已登录自建账号\s+(.+)$/,(e,n)=>`Signed in as ${n}`],[/^已同步\s*(\d+)\s*条最新消息与变更$/,(e,n)=>`Synced ${n} new message(s) and update(s)`],[/^自建同步连接成功，云端已有快照（版本\s*#(\d+)）$/,(e,n)=>`Self-hosted sync connected; remote snapshot found (v${n})`],[/^Muse VM 状态异常 \(([^)]+)\)，回退 WebView$/,(e,n)=>`Muse VM abnormal state (${n}); fell back to WebView`],[/^(启动|恢复)自动拉取跳过：(.*)$/,(e,n,s)=>`${n==="启动"?"Startup":"Resume"} auto-pull skipped: ${oe(s)}`],[/^(启动|恢复)自动合并失败：(.*)$/,(e,n,s)=>`${n==="启动"?"Startup":"Resume"} auto-merge failed: ${oe(s)}`],[/^同步完成：新增\s*(\d+)\s*个账号，更新\s*(\d+)\s*个账号，写入\s*(\d+)\s*个账号登录态(?:，合并\s*(\d+)\s*个代理池)?(?:，代理池启动失败（(.*?)）)?(?:，(\d+)\s*个账号登录态写入失败（(.*)）)?$/,(e,n,s,l,c,v,m,f)=>`Synced: +${n} added, ${s} updated, ${l} sessions written${c?`, ${c} proxy pools merged`:""}${v?`, proxy pool start failed (${oe(v)})`:""}${m?`, ${m} failed (${oe(f||"")})`:""}`],[/^自动(上传|加密|解密|同步打包)失败：(.*)$/,(e,n,s)=>`Auto-${{上传:"upload",加密:"encryption",解密:"decryption",同步打包:"packaging"}[n]??"sync"} failed: ${oe(s)}`],[/^已同步 Cue Agent\/角色列表（共\s*(\d+)\s*个）$/,(e,n)=>`Synced Cue roles (${n} total)`],[/^已为「(.+?)」开启原生轻量单聊，已释放网页视图$/,(e,n)=>`Enabled lightweight chat for "${n}" and released webview`],[/^已将「(.+?)」切换回网页端模式$/,(e,n)=>`Switched "${n}" back to web view`],[/^已为「(.+?)」刷新代理会话 IP$/,(e,n)=>`Rotated proxy session IP for "${n}"`],[/^已切换 Cue 角色：(.+)$/,(e,n)=>`Switched Cue role: ${n}`],[/^已切换到话题：(.+)$/,(e,n)=>`Switched topic: ${n}`],[/^已归档并开启新的\s*(.+?)\s*对话$/,(e,n)=>`Archived and started a new ${oe(n)} chat`],[/^已添加自定义隔离站点「(.+?)」$/,(e,n)=>`Added custom site "${n}"`],[/^已删除自定义站点「(.+?)」$/,(e,n)=>`Deleted custom site "${n}"`],[/^已导出对话记录至下载目录：(.+)$/,(e,n)=>`Exported chat to Downloads: ${n}`],[/^已导出抓包诊断（(\d+)\s*条请求\/帧，(\d+)\s*条脚本线索）：(.+)$/,(e,n,s,l)=>`Exported diagnostics (${n} requests/frames, ${s} script hints): ${l}`],[/^Cloudflare 槽位 \[(.+?)\] 连接成功，已检测到云端备份$/,(e,n)=>`Connected to Cloudflare slot [${n}]; remote backup found`],[/^Cloudflare 槽位 \[(.+?)\] 可用（尚无数据，上传后将自动绑定此口令）$/,(e,n)=>`Cloudflare slot [${n}] ready (empty; first upload binds this token)`],[/^GitHub Gist 连接成功，已检测到文件\s*(.+)$/,(e,n)=>`Connected to GitHub Gist; found file ${n}`],[/^GitHub Gist 连接成功（尚未包含\s*(.+?)，上传后将写入）$/,(e,n)=>`Connected to GitHub Gist (${n} not found yet; will create on upload)`],[/^GitHub Token 验证通过（(.+?)），首次上传将自动创建私有 Gist$/,(e,n)=>`GitHub Token verified (${n}); first upload will create a private Gist`],[/^(打开独立会话页面失败|连接云同步服务失败|页面加载失败|OpenAI 授权失败|拉起系统浏览器完成 Google 授权失败|拉起系统浏览器失败|Hark 授权失败|写入 Cookie 失败|读取账号 Cookie 失败|访问 Windows WebView2 失败|提交账号记录写盘失败|下载更新包失败|网络请求失败|拉取交流群配置失败|加密上传失败|上传到 Cloudflare 槽位失败|上传到 GitHub Gist 失败|上传到 HTTP 端点失败|从 GitHub Gist 拉取失败|从 Cloudflare 槽位拉取失败|从 HTTP 端点拉取失败|构造 WS 请求失败|连接实时同步通道失败|创建媒体缓存目录失败|写入下载媒体失败|序列化增量事件失败|编码增量事件失败|编码加密附件失败|Muse lease-vm 失败|无法创建临时下载目录|代理配置未就绪)[:：]?\s*(.*)$/,(e,n,s)=>{const c={打开独立会话页面失败:"Failed to open session",连接云同步服务失败:"Cloud sync connection failed",页面加载失败:"Page load failed","OpenAI 授权失败":"OpenAI auth failed","拉起系统浏览器完成 Google 授权失败":"Failed to open system browser for Google sign-in",拉起系统浏览器失败:"Failed to open system browser","Hark 授权失败":"Hark authorization failed","写入 Cookie 失败":"Failed to write cookies","读取账号 Cookie 失败":"Failed to read account cookies",写入本地诊断日志失败:"Failed to export local diagnostic log",日志上报网络失败:"Failed to upload diagnostic report",日志上报失败:"Diagnostic report upload failed","桌面控制队列等待超时（45秒），当前有其他成员正在操作电脑，请稍后重试或改派云端任务":"Desktop control queue timed out (45s); another member is controlling the computer",仅账号管理页可以查看控制队列状态:"Only Account Manager can inspect desktop control queue status","访问 Windows WebView2 失败":"Failed to access Windows WebView2",提交账号记录写盘失败:"Failed to save account record",下载更新包失败:"Failed to download update",网络请求失败:"Network request failed",拉取交流群配置失败:"Failed to fetch community info",加密上传失败:"Encrypted upload failed","上传到 Cloudflare 槽位失败":"Cloudflare upload failed","上传到 GitHub Gist 失败":"GitHub Gist upload failed","上传到 HTTP 端点失败":"HTTP endpoint upload failed","从 GitHub Gist 拉取失败":"GitHub Gist pull failed","从 Cloudflare 槽位拉取失败":"Cloudflare pull failed","从 HTTP 端点拉取失败":"HTTP endpoint pull failed","构造 WS 请求失败":"Failed to build WebSocket request",连接实时同步通道失败:"Failed to connect realtime sync channel",创建媒体缓存目录失败:"Failed to create media cache directory",写入下载媒体失败:"Failed to write downloaded media",序列化增量事件失败:"Failed to serialize incremental event",编码增量事件失败:"Failed to encode incremental event",编码加密附件失败:"Failed to encode encrypted attachment","Muse lease-vm 失败":"Muse lease-vm failed",无法创建临时下载目录:"Failed to create temporary download directory",代理配置未就绪:"Proxy configuration is not ready"}[n]??"Operation failed";return s?`${c}: ${oe(s)}`:c}],[/^(?:ChatGPT|Cue) 登录已失效 \(HTTP (\d+)\)$/,(e,n)=>`Sign-in expired (HTTP ${n})`],[/^小豆(?:会话|登录态)已失效\s*\(([^)]+)\)$/,(e,n)=>`Xiaodou session expired (${n})`],[/^(.+?)（HTTP\s*(\d+)）$/,(e,n,s)=>`${oe(n)} (HTTP ${s})`],[/^(.+?)\s*\(HTTP\s*(\d+)\)$/,(e,n,s)=>`${oe(n)} (HTTP ${s})`],[/^解析上传附件「(.+?)」失败[:：]\s*(.*)$/,(e,n,s)=>`Failed to parse attachment "${n}": ${oe(s)}`],[/^缓存上传附件「(.+?)」失败[:：]\s*(.*)$/,(e,n,s)=>`Failed to cache attachment "${n}": ${oe(s)}`],[/^读取缓存媒体失败[:：]\s*(.*)$/,(e,n)=>`Failed to read cached media: ${oe(n)}`],[/^保存文件失败[:：]\s*(.*)$/,(e,n)=>`Failed to save file: ${oe(n)}`],[/^指挥派单\s*·\s*R(\d+)$/,(e,n)=>`Commander Dispatch · R${n}`],[/^已将\s*(\d+)\s*个账号切换为原生轻量模式$/,(e,n)=>`Switched ${n} accounts to native lightweight mode`],[/^已将\s*(\d+)\s*个账号切回网页端模式$/,(e,n)=>`Switched ${n} accounts back to web view mode`]];function oe(e){if(to!=="en"||!e||!_y.test(e))return e;const n=e.trim();if(Object.hasOwn(_o,n))return _o[n];if(Object.hasOwn(Db,n))return Db[n];for(const[s,l]of By){const c=n.match(s);if(c)return l(...c)}return e}const Hr=[{id:"muse",name:"Muse",shortName:"Muse",entryUrl:"https://muse.ai/",allowedHosts:"",tagline:"Multi-agent AI workspace",accent:"#25ebca",isBuiltin:!0},{id:"chatgpt",name:"ChatGPT",shortName:"GPT",entryUrl:"https://chatgpt.com/",allowedHosts:"auth.openai.com, openai.com",tagline:"OpenAI flagship chat",accent:"#10A37F"},{id:"gemini",name:"Gemini",shortName:"Gemini",entryUrl:"https://gemini.google.com/",allowedHosts:"accounts.google.com",tagline:"Google multimodal AI",accent:"#25ebca"},{id:"claude",name:"Claude",shortName:"Claude",entryUrl:"https://claude.ai/",allowedHosts:"accounts.google.com",tagline:"Anthropic coding & writing",accent:"#D97757"},{id:"deepseek",name:"DeepSeek",shortName:"DS",entryUrl:"https://chat.deepseek.com/",allowedHosts:"",tagline:"Deep reasoning assistant",accent:"#4dfee1"},{id:"grok",name:"Grok",shortName:"Grok",entryUrl:"https://grok.com/",allowedHosts:"x.ai, accounts.x.ai",tagline:"Real-time AI from xAI",accent:"#33554f"},{id:"manus",name:"Manus",shortName:"Manus",entryUrl:"https://manus.im/",allowedHosts:"manus.im, accounts.google.com",tagline:"Autonomous AI agent",accent:"#0F766E"},{id:"perplexity",name:"Perplexity",shortName:"Pplx",entryUrl:"https://www.perplexity.ai/",allowedHosts:"perplexity.ai, accounts.google.com",tagline:"AI answer engine",accent:"#08b296"}],Ny=[{id:"all",label:"All"},{id:"work",label:"Work"},{id:"personal",label:"Personal"},{id:"research",label:"Research"},{id:"creator",label:"Creator"}],If="museprime_account_tags_v1",Af="museprime_broadcast_history_v1",Or="museprime_privacy_pin_hash_v1",Ei=new Map;let en="all",Cf="all",us=!1,ba="";const Lt=new Set;let bo=!1,sn=[],Un=[],Pn="";const Vt=new Set;let fo=!1,Pt=[],ho="",ua="",Hn=!1,oa="",on="",Ln=!1,Ef="setup",Nt="",yo="",ra="";function Ie(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ht(e,n){return`${e}:${n}`}function Ry(){try{const e=localStorage.getItem(If);if(e){const n=JSON.parse(e);Ei.clear();for(const[s,l]of Object.entries(n))(l==="work"||l==="personal"||l==="research"||l==="creator")&&Ei.set(s,l)}}catch{}try{const e=localStorage.getItem(Af);if(e){const n=JSON.parse(e);Array.isArray(n)&&(Un=n.slice(0,12))}}catch{}try{const e=localStorage.getItem(Or)||"";ua=e,Hn=!!e}catch{ua="",Hn=!1}}function Uy(){try{const e={};Ei.forEach((n,s)=>{e[s]=n}),localStorage.setItem(If,JSON.stringify(e))}catch{}}function Lb(){try{localStorage.setItem(Af,JSON.stringify(Un.slice(0,12)))}catch{}}async function cr(e){const n=`museprime:pin:v1:${e}`;if(typeof crypto<"u"&&crypto.subtle){const l=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(l)).map(c=>c.toString(16).padStart(2,"0")).join("")}let s=2166136261;for(let l=0;l<n.length;l+=1)s^=n.charCodeAt(l),s=Math.imul(s,16777619);return`fnv1a_${(s>>>0).toString(16)}`}function Gi(e,n){return Ei.get(Ht(e,n))??"personal"}function Hy(e,n){const s=["personal","work","research","creator"],l=Gi(e,n),c=s[(s.indexOf(l)+1)%s.length];return Ei.set(Ht(e,n),c),Uy(),c}function Oy(){return Cf}function un(){return!!ua}function Pf(){return Hn&&!!ua}function Gy(){return Ln}function pl(){Ef=ua?"disable":"setup",Nt="",yo="",ra="",Ln=!0}function Wy(){return ua?(Hn=!0,oa="",on="",!0):(pl(),!1)}function Zn(e){const n=`${e.id} ${e.name} ${e.shortName} ${e.entryUrl||""}`.toLowerCase();return n.includes("chatgpt")||n.includes("openai")?"chatgpt":n.includes("claude")||n.includes("anthropic")?"claude":n.includes("gemini")?"gemini":n.includes("deepseek")?"deepseek":n.includes("grok")||n.includes("x.ai")?"grok":n.includes("manus")?"manus":n.includes("perplexity")?"perplexity":n.includes("kimi")||n.includes("moonshot")?"kimi":e.id==="muse"||n.includes("muse")?"muse":null}function No(e,n=""){const s=`ph-brand-badge ph-brand-${Ie(e)} ${Ie(n)}`.trim();switch(e){case"muse":return`<span class="${s}" aria-hidden="true"><img src="/logos/muse.png" alt="Muse" class="ph-brand-img" draggable="false" /></span>`;case"chatgpt":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 3.2a4.6 4.6 0 0 1 4.4 3.2A4.6 4.6 0 0 1 20.3 12a4.6 4.6 0 0 1-3.9 5.6A4.6 4.6 0 0 1 12 20.8a4.6 4.6 0 0 1-4.4-3.2A4.6 4.6 0 0 1 3.7 12a4.6 4.6 0 0 1 3.9-5.6A4.6 4.6 0 0 1 12 3.2z"/></svg></span>`;case"claude":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/><line x1="18.4" y1="5.6" x2="5.6" y2="18.4"/></svg></span>`;case"gemini":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/></svg></span>`;case"deepseek":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14c1.5-4.5 5-7 9-7 3.5 0 6 2 7 5-2 4-5.5 6-10 6-2.5 0-4.6-.8-6-2z"/><circle cx="15.5" cy="11.5" r="1.2" fill="currentColor" stroke="none"/></svg></span>`;case"grok":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><line x1="6" y1="18" x2="18.5" y2="5.5"/></svg></span>`;case"manus":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V7l5 6 3-4 3 4 5-6v11"/></svg></span>`;case"perplexity":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7l7 5 7-5"/><path d="M5 17l7-5 7 5"/><rect x="5" y="7" width="14" height="10" rx="1"/></svg></span>`;case"kimi":return`<span class="${s}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5v14"/><path d="M17 5l-7 7 7 7"/></svg></span>`;default:return`<span class="ph-brand-badge ph-brand-custom ${Ie(n)}" aria-hidden="true">${Ie(e.slice(0,1).toUpperCase())}</span>`}}function Fy(e,n=""){const s=Zn(e);return s?No(s,n):null}const jy='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>',Df='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9.5" cy="10.5" r="2.2"/><path d="M6.2 16.5c.8-1.7 2-2.5 3.3-2.5s2.5.8 3.3 2.5"/><line x1="15" y1="9.5" x2="18.5" y2="9.5"/><line x1="15" y1="13.5" x2="18.5" y2="13.5"/></svg>',ml='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.2 5.2a9.5 9.5 0 0 0 0 13.6"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></svg>',vl='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="8" height="16" rx="2"/><rect x="13" y="4" width="8" height="16" rx="2"/></svg>',Pi='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>',Zi='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',Vy='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',Ky='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',Lf='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Mf='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',zy='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',ur='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',pr='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',Qy='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>',Zy='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>';function Tf(e,n,s){const l=new Map;l.set("all",e.accounts.length);for(const c of e.accounts){const v=Gi(c.providerId,c.uuid);l.set(v,(l.get(v)??0)+1)}return`
    <div class="ph-cat-bar" role="tablist" aria-label="Account Categories">
      ${Ny.map(c=>{const v=l.get(c.id)??0,m=n===c.id;return`<button class="ph-cat-pill ${m?"active":""}" data-ph-cat-scope="${s}" data-ph-cat="${c.id}" type="button" role="tab" aria-selected="${m?"true":"false"}">${Ie(c.label)}<span class="ph-cat-count">${v}</span></button>`}).join("")}
    </div>
  `}function Jy(e){return e.accounts.filter(n=>n.authState==="authenticated").length}function Yy(e){const n=new Set;for(const s of e.accounts)n.add(s.providerId);return n.size}function gl(e){return e.charAt(0).toUpperCase()+e.slice(1)}function Xy(e,n,s,l){var y,h;const c=s.get(n.providerId),v=(c==null?void 0:c.shortName)||(c==null?void 0:c.name)||n.providerId,m=c?Zn(c):null,f=m?No(m,"ph-card-brand"):`<span class="ph-brand-badge ph-brand-custom ph-card-brand">${Ie(v.slice(0,1).toUpperCase())}</span>`,$=Gi(n.providerId,n.uuid),I=n.authState==="authenticated",k=((y=e.activeAccount)==null?void 0:y.providerId)===n.providerId&&((h=e.activeAccount)==null?void 0:h.uuid)===n.uuid,E=typeof n.quotaPercent=="number"?Math.min(100,Math.max(0,n.quotaPercent)):null;return`
    <div class="ph-account-card ${k?"is-active":""}" data-ph-open-provider="${Ie(n.providerId)}" data-ph-open-uuid="${Ie(n.uuid)}" role="button" tabindex="0">
      <div class="ph-account-avatar-wrap">
        ${f}
        <span class="ph-status-dot ${I?"online":"idle"}" title="${I?"Connected":"Sign in needed"}"></span>
      </div>
      <div class="ph-account-main">
        <div class="ph-account-top">
          <span class="ph-account-name">${Ie(n.alias)}</span>
          ${k?'<span class="ph-live-chip">Current</span>':""}
        </div>
        <div class="ph-account-meta">
          <span class="ph-provider-pill">${Ie(v)}</span>
          <button class="ph-tag-pill ph-tag-${$}" data-ph-cycle-tag-provider="${Ie(n.providerId)}" data-ph-cycle-tag-uuid="${Ie(n.uuid)}" title="Tap to switch category" type="button">${Ie(gl($))}</button>
          <span class="ph-mode-text">${l?"Native":"Isolated"}</span>
        </div>
        <div class="ph-account-status-row">
          <span class="ph-conn-text ${I?"is-ok":""}">
            ${I?"Connected · Session saved":"Open to sign in"}
          </span>
          ${E!==null?`<span class="ph-quota-inline"><span class="ph-quota-bar"><span class="ph-quota-fill" style="width:${E}%"></span></span><span>${E}%</span></span>`:""}
        </div>
      </div>
      <button class="ph-relogin-btn" data-ph-relogin-provider="${Ie(n.providerId)}" data-ph-relogin-uuid="${Ie(n.uuid)}" title="Reload / Re-login session" aria-label="Reload or re-login session" type="button">${Zy}</button>
      <span class="ph-account-chevron" aria-hidden="true">›</span>
    </div>
  `}function qf(e,n,s){const l=new Map(e.providers.map(k=>[k.id,k])),c=e.accounts.length,v=Jy(e),m=Yy(e),f=un(),$=e.accounts.filter(k=>en==="all"?!0:Gi(k.providerId,k.uuid)===en),I=new Map;for(const k of e.accounts){const E=l.get(k.providerId),y=E?Zn(E):k.providerId;y&&I.set(y,(I.get(y)??0)+1)}return`
    <div class="ph-root ph-home-view ph-variant-${n}">
      ${n==="mobile"?`
        <header class="ph-mobile-topbar">
          <div class="ph-brand-lockup">
            <img src="/zenari-logo-rounded.png" alt="Zenari" class="ph-app-mark" draggable="false" />
            <div>
              <div class="ph-app-title">Zenari</div>
              <div class="ph-app-subtitle">All AI accounts, one workspace</div>
            </div>
          </div>
          <div class="ph-topbar-actions">
            <span class="ph-unlimited-badge">∞ Unlimited</span>
            <button class="ph-icon-btn" data-ph-action="open-guide" title="Quick Guide & FAQ" type="button">${ur}</button>
            <button class="ph-icon-btn" data-ph-action="open-security" title="Privacy & Security Trust" type="button">${pr}</button>
            <button class="ph-icon-btn ${f?"is-armed":""}" data-ph-action="lock" title="${f?"Lock workspace":"Set Privacy PIN"}" type="button">${Pi}</button>
          </div>
        </header>
      `:`
        <header class="ph-desktop-header">
          <div class="ph-brand-lockup">
            <img src="/zenari-logo-rounded.png" alt="Zenari" class="ph-app-mark" draggable="false" />
            <div>
              <h1 class="ph-desktop-title">Prime Workspace</h1>
              <p class="ph-desktop-sub">Unlimited isolated AI accounts · Muse, ChatGPT, Gemini, Claude, DeepSeek, Grok &amp; Manus</p>
            </div>
          </div>
          <div class="ph-topbar-actions">
            <span class="ph-unlimited-badge">∞ Unlimited · Free</span>
            <button class="ph-btn ph-btn-ghost" data-ph-action="open-guide" type="button">${ur}<span>Guide</span></button>
            <button class="ph-btn ph-btn-ghost" data-ph-action="open-security" type="button">${pr}<span>Security</span></button>
            <button class="ph-btn ph-btn-ghost" data-ph-action="lock" type="button">${Pi}<span>${f?"Lock Now":"Privacy Lock"}</span></button>
            <button class="ph-btn ph-btn-primary" data-ph-action="add-account" type="button">${Zi}<span>Add Account</span></button>
          </div>
        </header>
      `}

      <div class="ph-scroll mobile-im-scroll">
        <section class="ph-hero-card">
          <div class="ph-hero-head">
            <div>
              <div class="ph-hero-title">Your AI Workspace</div>
              <div class="ph-hero-sub">Tap any account to jump straight into its isolated session.</div>
            </div>
            <button class="ph-hero-add-btn" data-ph-action="toggle-quick-add" type="button">
              ${Zi}<span>Add AI</span>
            </button>
          </div>
          <div class="ph-metrics-grid">
            <div class="ph-metric">
              <div class="ph-metric-val">${c}<span class="ph-metric-inf">/∞</span></div>
              <div class="ph-metric-label">Accounts</div>
            </div>
            <div class="ph-metric">
              <div class="ph-metric-val is-ok">${v}</div>
              <div class="ph-metric-label">Connected</div>
            </div>
            <div class="ph-metric">
              <div class="ph-metric-val">${m}</div>
              <div class="ph-metric-label">Platforms</div>
            </div>
            <button class="ph-metric ph-metric-btn" data-ph-action="lock" type="button">
              <div class="ph-metric-val ${f?"is-ok":""}">${f?"On":"Off"}</div>
              <div class="ph-metric-label">PIN Lock</div>
            </button>
          </div>
        </section>

        ${us?`
          <section class="ph-quickadd-drawer">
            <div class="ph-section-head">
              <span class="ph-section-title">Choose an AI platform to launch or add</span>
              <button class="ph-link-btn" data-ph-action="custom-site" type="button">+ Custom URL</button>
            </div>
            <div class="ph-preset-grid">
              ${Hr.map(k=>{const E=I.get(k.id)??0;return`
                  <button class="ph-preset-card" data-ph-launch-preset="${Ie(k.id)}" type="button">
                    ${No(k.id,"ph-preset-icon")}
                    <div class="ph-preset-text">
                      <div class="ph-preset-name">${Ie(k.name)}</div>
                      <div class="ph-preset-sub">${E>0?`${E} account${E>1?"s":""}`:Ie(k.tagline)}</div>
                    </div>
                  </button>
                `}).join("")}
            </div>
          </section>
        `:""}

        <section class="ph-section">
          <div class="ph-section-head">
            <span class="ph-section-title">Quick Actions</span>
            <button class="ph-link-btn" data-ph-action="goto-accounts" type="button">Manage all →</button>
          </div>
          <div class="ph-actions-grid">
            <button class="ph-action-tile" data-ph-action="open-byok" type="button">
              <span class="ph-action-icon ph-ic-violet">${zy}</span>
              <span class="ph-action-label">API Studio</span>
            </button>
            <button class="ph-action-tile" data-ph-action="goto-accounts" type="button">
              <span class="ph-action-icon ph-ic-blue">${Df}</span>
              <span class="ph-action-label">Accounts</span>
            </button>
            <button class="ph-action-tile" data-ph-action="prompts" type="button">
              <span class="ph-action-icon ph-ic-emerald">${Vy}</span>
              <span class="ph-action-label">Prompts</span>
            </button>
            <button class="ph-action-tile" data-ph-action="goto-broadcast" type="button">
              <span class="ph-action-icon ph-ic-cyan">${ml}</span>
              <span class="ph-action-label">Broadcast</span>
            </button>
            <button class="ph-action-tile" data-ph-action="goto-compare" type="button">
              <span class="ph-action-icon ph-ic-amber">${vl}</span>
              <span class="ph-action-label">Compare</span>
            </button>
            <button class="ph-action-tile" data-ph-action="theme" type="button">
              <span class="ph-action-icon ph-ic-slate">${Ky}</span>
              <span class="ph-action-label">Themes</span>
            </button>
            <button class="ph-action-tile" data-ph-action="open-guide" type="button">
              <span class="ph-action-icon ph-ic-teal">${ur}</span>
              <span class="ph-action-label">Guide &amp; FAQ</span>
            </button>
            <button class="ph-action-tile" data-ph-action="open-security" type="button">
              <span class="ph-action-icon ph-ic-emerald">${pr}</span>
              <span class="ph-action-label">Security</span>
            </button>
            <button class="ph-action-tile" data-ph-action="open-bug" type="button">
              <span class="ph-action-icon ph-ic-rose">${Qy}</span>
              <span class="ph-action-label">Report Bug</span>
            </button>
          </div>
        </section>

        <section class="ph-section">
          <div class="ph-section-head">
            <span class="ph-section-title">AI Platforms</span>
            <button class="ph-link-btn" data-ph-action="custom-site" type="button">+ Custom Site</button>
          </div>
          <div class="ph-platforms-strip">
            ${Hr.map(k=>{const E=I.get(k.id)??0;return`
                <button class="ph-platform-chip ${E>0?"has-accounts":""}" data-ph-launch-preset="${Ie(k.id)}" type="button">
                  ${No(k.id,"ph-chip-icon")}
                  <span class="ph-chip-name">${Ie(k.name)}</span>
                  ${E>0?`<span class="ph-chip-count">${E}</span>`:'<span class="ph-chip-plus">+</span>'}
                </button>
              `}).join("")}
          </div>
        </section>

        <section class="ph-section">
          <div class="ph-section-head">
            <span class="ph-section-title">Your Accounts (${$.length})</span>
            <button class="ph-pill-cta" data-ph-action="add-account" type="button">${Zi}<span>Add Account</span></button>
          </div>
          ${Tf(e,en,"home")}
          ${$.length===0?`
            <div class="ph-empty-card">
              <div class="ph-empty-title">${en==="all"?"No AI accounts yet":`No accounts in ${gl(en)}`}</div>
              <div class="ph-empty-sub">${en==="all"?"Tap any AI platform above or click Add Account to create your first isolated workspace.":"Tap any account's tag pill to move it into this category, or switch back to All."}</div>
              <div class="ph-empty-actions">
                ${en!=="all"?'<button class="ph-btn ph-btn-ghost" data-ph-cat-scope="home" data-ph-cat="all" type="button">Show All</button>':""}
                <button class="ph-btn ph-btn-primary" data-ph-action="add-account" type="button">${Zi}<span>Add AI Account</span></button>
              </div>
            </div>
          `:`
            <div class="ph-accounts-grid">
              ${$.map(k=>Xy(e,k,l,s(k))).join("")}
            </div>
          `}
        </section>
      </div>
    </div>
  `}function _f(e,n,s){const l=new Map(e.providers.map(f=>[f.id,f]));if(Lt.size===0&&e.accounts.length>0&&sn.length===0)for(const f of e.accounts.slice(0,6))Lt.add(Ht(f.providerId,f.uuid));const c=new Set(e.accounts.map(f=>Ht(f.providerId,f.uuid)));for(const f of Array.from(Lt))c.has(f)||Lt.delete(f);const v=e.promptTemplates??[],m=Lt.size;return`
    <div class="ph-root ph-broadcast-view ph-variant-${n}">
      <header class="${n==="mobile"?"ph-mobile-topbar":"ph-desktop-header"}">
        <div>
          <div class="${n==="mobile"?"ph-app-title":"ph-desktop-title"}">Broadcast</div>
          <div class="${n==="mobile"?"ph-app-subtitle":"ph-desktop-sub"}">Send one prompt across multiple AI accounts at once</div>
        </div>
        <div class="ph-topbar-actions">
          <button class="ph-btn ph-btn-ghost" data-ph-broadcast-select="all" type="button">Select All</button>
          <button class="ph-btn ph-btn-ghost" data-ph-broadcast-select="clear" type="button">Clear</button>
        </div>
      </header>

      <div class="ph-scroll mobile-im-scroll">
        <section class="ph-card">
          <div class="ph-section-head">
            <span class="ph-section-title">Target Accounts (${m} selected)</span>
            <button class="ph-link-btn" data-ph-broadcast-select="connected" type="button">Connected only</button>
          </div>
          ${e.accounts.length===0?'<div class="ph-empty-inline">Add at least one AI account first to start broadcasting. <button class="ph-link-btn" data-ph-action="add-account" type="button">+ Add Account</button></div>':`
            <div class="ph-select-grid">
              ${e.accounts.map(f=>{const $=Ht(f.providerId,f.uuid),I=Lt.has($),k=l.get(f.providerId),E=k?Zn(k):null,y=s(f);return`
                    <button class="ph-target-chip ${I?"is-selected":""}" data-ph-broadcast-toggle="${Ie($)}" type="button">
                      ${E?No(E,"ph-target-icon"):`<span class="ph-brand-badge ph-brand-custom ph-target-icon">${Ie(((k==null?void 0:k.shortName)||"A").slice(0,1))}</span>`}
                      <span class="ph-target-meta">
                        <span class="ph-target-name">${Ie(f.alias)}</span>
                        <span class="ph-target-sub">${Ie((k==null?void 0:k.shortName)||f.providerId)} · ${y?"Auto-send":"Copy & Open"}</span>
                      </span>
                      <span class="ph-check-pill">${I?"✓":""}</span>
                    </button>
                  `}).join("")}
            </div>
          `}
        </section>

        <section class="ph-card">
          <div class="ph-section-head">
            <span class="ph-section-title">Prompt</span>
            <button class="ph-link-btn" data-ph-action="prompts" type="button">Manage Templates</button>
          </div>
          ${v.length>0?`
            <div class="ph-template-strip">
              ${v.slice(0,8).map(f=>{const $={总结核心要点:"Summarize Key Points",中英专业翻译:"Translate Text",代码审查与优化:"Code Review & Fix",润色与精简表达:"Polish & Refine"},I={"builtin-sum":`Summarize the key takeaways, important facts, and action items in clear bullet points:
`,"builtin-tr":`Translate the following text naturally and accurately while preserving technical terms:
`,"builtin-code":`Review the following code or error log, identify bugs or bottlenecks, and provide a clean ready-to-run fix:
`,"builtin-polish":`Rewrite and polish the following text to be clearer, sharper, and more professional without changing its meaning:
`},k=$[f.title]??f.title,E=$[f.title]&&I[f.id]?I[f.id]:f.content;return`<button class="ph-tpl-chip" data-ph-broadcast-tpl="${Ie(E)}" type="button">/${Ie(f.shortcut)} · ${Ie(k)}</button>`}).join("")}
            </div>
          `:""}
          <textarea id="ph-broadcast-input" class="ph-textarea" rows="4" placeholder="Write one prompt to send to all selected AI accounts...">${Ie(ba)}</textarea>
          <div class="ph-composer-footer">
            <span class="ph-char-hint">Native accounts send directly · Web accounts copy to clipboard for 1-tap launch</span>
            <button id="ph-broadcast-send-btn" class="ph-btn ph-btn-primary" type="button" ${bo||m===0||!ba.trim()?"disabled":""}>
              ${ml}<span>${bo?"Broadcasting...":`Broadcast (${m})`}</span>
            </button>
          </div>
        </section>

        ${sn.length>0?`
          <section class="ph-card">
            <div class="ph-section-head">
              <span class="ph-section-title">Delivery Queue (${sn.length})</span>
              <button class="ph-link-btn" data-ph-copy-text="${Ie(ba)}" type="button">${Lf} Copy Prompt</button>
            </div>
            <div class="ph-result-list">
              ${sn.map(f=>`
                <div class="ph-result-row is-${f.status}">
                  <div class="ph-result-main">
                    <div class="ph-result-top">
                      <span class="ph-result-name">${Ie(f.alias)}</span>
                      <span class="ph-provider-pill">${Ie(f.providerName)}</span>
                      <span class="ph-status-pill is-${f.status}">${f.status==="sent"?"Sent ✓":f.status==="sending"?"Sending...":f.status==="opened"?"Opened ✓":f.status==="error"?"Error":"Ready to paste"}</span>
                    </div>
                    ${f.replyPreview?`<div class="ph-result-preview">${Ie(f.replyPreview)}</div>`:f.errorText?`<div class="ph-result-preview is-err">${Ie(f.errorText)}</div>`:'<div class="ph-result-preview">Prompt copied to clipboard — tap Open to paste into this isolated session.</div>'}
                  </div>
                  <button class="ph-btn ph-btn-sm" data-ph-broadcast-open-provider="${Ie(f.providerId)}" data-ph-broadcast-open-uuid="${Ie(f.uuid)}" type="button">
                    ${Mf}<span>Open</span>
                  </button>
                </div>
              `).join("")}
            </div>
          </section>
        `:""}

        ${Un.length>0?`
          <section class="ph-card">
            <div class="ph-section-head">
              <span class="ph-section-title">Recent Broadcasts</span>
              <button class="ph-link-btn" data-ph-broadcast-clear-history="1" type="button">Clear</button>
            </div>
            <div class="ph-history-list">
              ${Un.map(f=>`
                <div class="ph-history-row">
                  <div class="ph-history-body">
                    <div class="ph-history-prompt">${Ie(f.prompt)}</div>
                    <div class="ph-history-meta">${f.targetCount} accounts · ${Ie(f.targetNames.slice(0,3).join(", "))}${f.targetNames.length>3?` +${f.targetNames.length-3}`:""}</div>
                  </div>
                  <button class="ph-btn ph-btn-sm ph-btn-ghost" data-ph-broadcast-reuse="${Ie(f.prompt)}" type="button">Reuse</button>
                </div>
              `).join("")}
            </div>
          </section>
        `:""}
      </div>
    </div>
  `}function Bf(e,n,s){const l=new Map(e.providers.map(m=>[m.id,m]));if(Vt.size===0&&e.accounts.length>0)for(const m of e.accounts.slice(0,2))Vt.add(Ht(m.providerId,m.uuid));const c=new Set(e.accounts.map(m=>Ht(m.providerId,m.uuid)));for(const m of Array.from(Vt))c.has(m)||Vt.delete(m);const v=Vt.size;return Pt.length>0&&!Pt.some(m=>m.key===ho)&&(ho=Pt[0].key),`
    <div class="ph-root ph-compare-view ph-variant-${n}">
      <header class="${n==="mobile"?"ph-mobile-topbar":"ph-desktop-header"}">
        <div>
          <div class="${n==="mobile"?"ph-app-title":"ph-desktop-title"}">Compare AI Answers</div>
          <div class="${n==="mobile"?"ph-app-subtitle":"ph-desktop-sub"}">Run one prompt across 2–4 AI accounts and compare side by side</div>
        </div>
      </header>

      <div class="ph-scroll mobile-im-scroll">
        <section class="ph-card">
          <div class="ph-section-head">
            <span class="ph-section-title">Select 2–4 Accounts to Compare (${v}/4)</span>
          </div>
          ${e.accounts.length<1?'<div class="ph-empty-inline">Add AI accounts first to compare responses side by side.</div>':`
            <div class="ph-select-grid">
              ${e.accounts.map(m=>{const f=Ht(m.providerId,m.uuid),$=Vt.has(f),I=l.get(m.providerId),k=I?Zn(I):null,E=s(m);return`
                    <button class="ph-target-chip ${$?"is-selected":""}" data-ph-compare-toggle="${Ie(f)}" type="button">
                      ${k?No(k,"ph-target-icon"):`<span class="ph-brand-badge ph-brand-custom ph-target-icon">${Ie(((I==null?void 0:I.shortName)||"A").slice(0,1))}</span>`}
                      <span class="ph-target-meta">
                        <span class="ph-target-name">${Ie(m.alias)}</span>
                        <span class="ph-target-sub">${Ie((I==null?void 0:I.shortName)||m.providerId)} · ${E?"Live reply":"Web capture"}</span>
                      </span>
                      <span class="ph-check-pill">${$?"✓":""}</span>
                    </button>
                  `}).join("")}
            </div>
          `}
        </section>

        <section class="ph-card">
          <textarea id="ph-compare-input" class="ph-textarea" rows="3" placeholder="Ask a question to compare answers side by side (e.g. Write a viral hook for my new app)...">${Ie(Pn)}</textarea>
          <div class="ph-composer-footer">
            <span class="ph-char-hint">Save the best side-by-side comparison straight to Notes</span>
            <div class="ph-footer-btns">
              ${Pt.some(m=>m.responseText.trim().length>0)?'<button id="ph-compare-save-note-btn" class="ph-btn ph-btn-ghost" type="button">Save to Notes</button>':""}
              <button id="ph-compare-run-btn" class="ph-btn ph-btn-primary" type="button" ${fo||v===0||!Pn.trim()?"disabled":""}>
                ${vl}<span>${fo?"Comparing...":`Compare (${v})`}</span>
              </button>
            </div>
          </div>
        </section>

        ${Pt.length>0?`
          ${n==="mobile"&&Pt.length>1?`
            <div class="ph-compare-mob-tabs">
              ${Pt.map(m=>`<button class="ph-cat-pill ${ho===m.key?"active":""}" data-ph-compare-mob-tab="${Ie(m.key)}" type="button">${Ie(m.alias)}</button>`).join("")}
            </div>
          `:""}
          <div class="ph-compare-grid cols-${Math.min(4,Math.max(1,Pt.length))}">
            ${Pt.map(m=>{const f=n==="mobile"&&Pt.length>1&&ho!==m.key,$=m.responseText.trim()?m.responseText.trim().split(/\s+/).length:0;return`
                  <article class="ph-compare-col ${f?"is-mob-hidden":""}">
                    <header class="ph-compare-col-head">
                      <div>
                        <div class="ph-compare-col-title">${Ie(m.alias)}</div>
                        <div class="ph-compare-col-sub">${Ie(m.providerName)}${m.elapsedMs?` · ${(m.elapsedMs/1e3).toFixed(1)}s`:""}${$>0?` · ${$} words`:""}</div>
                      </div>
                      <div class="ph-compare-col-actions">
                        ${m.responseText.trim()?`<button class="ph-btn ph-btn-sm ph-btn-ghost" data-ph-copy-text="${Ie(m.responseText)}" type="button">${Lf}</button>`:""}
                        <button class="ph-btn ph-btn-sm" data-ph-open-provider="${Ie(m.providerId)}" data-ph-open-uuid="${Ie(m.uuid)}" type="button">${Mf}<span>Open</span></button>
                      </div>
                    </header>
                    <div class="ph-compare-col-body">
                      ${m.status==="running"?`<div class="ph-compare-loading">Waiting for ${Ie(m.alias)} response...</div>`:m.status==="error"?`<div class="ph-compare-err">${Ie(m.errorText||"Failed to fetch response")}</div>`:m.mode==="web"?`
                                <div class="ph-compare-web-hint">Prompt copied! Tap <strong>Open</strong> to run it in ${Ie(m.providerName)}, then paste its reply below to compare &amp; save:</div>
                                <textarea class="ph-compare-paste" data-ph-compare-paste="${Ie(m.key)}" rows="6" placeholder="Paste ${Ie(m.alias)}'s answer here...">${Ie(m.responseText)}</textarea>
                              `:`<div class="ph-compare-answer">${Ie(m.responseText||"No response yet.")}</div>`}
                    </div>
                  </article>
                `}).join("")}
          </div>
        `:""}
      </div>
    </div>
  `}function mr(){if(!Pf())return"";const e=[0,1,2,3].map(s=>`<span class="ph-pin-dot ${s<oa.length?"filled":""}"></span>`).join(""),n=["1","2","3","4","5","6","7","8","9","","0","⌫"];return`
    <div class="ph-lock-overlay" role="dialog" aria-modal="true" aria-label="Zenari Privacy Lock">
      <div class="ph-lock-card">
        <img src="/zenari-logo-rounded.png" alt="Zenari" class="ph-lock-logo" draggable="false" />
        <h2 class="ph-lock-title">Zenari Locked</h2>
        <p class="ph-lock-sub">Enter your 4-digit PIN to unlock your AI sessions</p>
        <div class="ph-pin-dots">${e}</div>
        ${on?`<div class="ph-pin-err">${Ie(on)}</div>`:'<div class="ph-pin-err-spacer"></div>'}
        <div class="ph-keypad">
          ${n.map(s=>s?s==="⌫"?'<button class="ph-key-btn ph-key-del" data-ph-pin-key="back" type="button" aria-label="Backspace">⌫</button>':`<button class="ph-key-btn" data-ph-pin-key="${s}" type="button">${s}</button>`:'<span class="ph-key-empty"></span>').join("")}
        </div>
      </div>
    </div>
  `}function vr(){if(!Ln)return"";const e=Ef==="disable";return`
    <div class="ph-modal-backdrop" data-ph-pin-modal-close="1" role="dialog" aria-modal="true" aria-label="Privacy Lock Settings">
      <div class="ph-modal-card" data-ph-modal-stop="1">
        <div class="ph-modal-head">
          <div class="ph-modal-title">${Pi}<span>${e?"Privacy PIN Lock Active":"Set 4-Digit Privacy Lock"}</span></div>
          <button class="ph-icon-btn" data-ph-pin-modal-close="1" type="button" aria-label="Close">✕</button>
        </div>
        <p class="ph-modal-sub">${e?"Your isolated AI sessions are protected by a local 4-digit PIN on launch.":"Protect all your logged-in Muse, ChatGPT, Gemini, Claude & DeepSeek sessions with a local 4-digit PIN."}</p>
        ${e?`
          <div class="ph-modal-field">
            <label class="ph-label" for="ph-pin-cur-input">Enter current 4-digit PIN to remove lock</label>
            <input id="ph-pin-cur-input" class="ph-input" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="••••" value="${Ie(Nt)}" />
          </div>
          ${ra?`<div class="ph-pin-err">${Ie(ra)}</div>`:""}
          <div class="ph-modal-actions">
            <button id="ph-pin-lock-now-btn" class="ph-btn ph-btn-ghost" type="button">Lock Now</button>
            <button id="ph-pin-remove-btn" class="ph-btn ph-btn-danger" type="button">Disable PIN</button>
          </div>
        `:`
          <div class="ph-modal-field">
            <label class="ph-label" for="ph-pin-new-input">New 4-digit PIN</label>
            <input id="ph-pin-new-input" class="ph-input" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="••••" value="${Ie(Nt)}" />
          </div>
          <div class="ph-modal-field">
            <label class="ph-label" for="ph-pin-confirm-input">Confirm 4-digit PIN</label>
            <input id="ph-pin-confirm-input" class="ph-input" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="••••" value="${Ie(yo)}" />
          </div>
          ${ra?`<div class="ph-pin-err">${Ie(ra)}</div>`:""}
          <div class="ph-modal-actions">
            <button class="ph-btn ph-btn-ghost" data-ph-pin-modal-close="1" type="button">Cancel</button>
            <button id="ph-pin-save-btn" class="ph-btn ph-btn-primary" type="button">Enable PIN Lock</button>
          </div>
        `}
      </div>
    </div>
  `}async function Ji(e){try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{const n=document.createElement("textarea");return n.value=e,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select(),document.execCommand("copy"),n.remove(),!0}catch{return!1}}function e$(e,n){var $,I,k,E,y,h,w,D;const s=new Map(e.providers.map(C=>[C.id,C]));document.querySelectorAll("[data-ph-cat]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phCat,L=C.dataset.phCatScope;x&&(L==="home"?en=x:Cf=x,n.rerender())})}),document.querySelectorAll("[data-ph-cycle-tag-provider]").forEach(C=>{C.addEventListener("click",x=>{x.stopPropagation();const L=C.dataset.phCycleTagProvider,T=C.dataset.phCycleTagUuid;if(!L||!T)return;const G=Hy(L,T);n.showToast(`Category set to ${gl(G)}`),n.rerender()})}),document.querySelectorAll("[data-ph-relogin-provider]").forEach(C=>{C.addEventListener("click",x=>{x.stopPropagation();const L=C.dataset.phReloginProvider,T=C.dataset.phReloginUuid;!L||!T||(n.reloginAccount?n.reloginAccount(L,T):n.openAccount(L,T))})}),document.querySelectorAll("[data-ph-open-provider]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phOpenProvider,L=C.dataset.phOpenUuid;!x||!L||n.openAccount(x,L)})}),document.querySelectorAll("[data-ph-launch-preset]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phLaunchPreset,L=Hr.find(T=>T.id===x);L&&(us=!1,n.quickLaunchPreset(L))})}),document.querySelectorAll("[data-ph-action]").forEach(C=>{C.addEventListener("click",()=>{var L,T,G,Q;const x=C.dataset.phAction;x==="toggle-quick-add"?(us=!us,n.rerender()):x==="add-account"?n.openAddAccountModal():x==="custom-site"?n.openCustomSiteModal():x==="prompts"?n.openPromptTemplatesModal():x==="theme"?n.openAppearanceModal():x==="goto-accounts"?n.openTab("accounts"):x==="goto-broadcast"?n.openTab("broadcast"):x==="goto-compare"?n.openTab("compare"):x==="open-byok"?(L=n.openByokStudio)==null||L.call(n):x==="open-guide"?(T=n.openGuideModal)==null||T.call(n):x==="open-security"?(G=n.openSecurityModal)==null||G.call(n):x==="open-bug"?(Q=n.openBugModal)==null||Q.call(n):x==="lock"?(Wy(),n.onLockStateChange(),n.rerender()):x==="lock-settings"&&(pl(),n.onLockStateChange(),n.rerender())})}),document.querySelectorAll("[data-ph-copy-text]").forEach(C=>{C.addEventListener("click",async()=>{const x=C.dataset.phCopyText||"";if(!x)return;const L=await Ji(x);n.showToast(L?"Copied to clipboard":"Copy failed")})}),document.querySelectorAll("[data-ph-broadcast-toggle]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phBroadcastToggle;x&&(Lt.has(x)?Lt.delete(x):Lt.add(x),n.rerender())})}),document.querySelectorAll("[data-ph-broadcast-select]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phBroadcastSelect;if(Lt.clear(),x==="all")for(const L of e.accounts)Lt.add(Ht(L.providerId,L.uuid));else if(x==="connected")for(const L of e.accounts)L.authState==="authenticated"&&Lt.add(Ht(L.providerId,L.uuid));n.rerender()})}),document.querySelectorAll("[data-ph-broadcast-tpl]").forEach(C=>{C.addEventListener("click",()=>{ba=C.dataset.phBroadcastTpl||"",n.rerender()})}),document.querySelectorAll("[data-ph-broadcast-reuse]").forEach(C=>{C.addEventListener("click",()=>{ba=C.dataset.phBroadcastReuse||"",n.rerender()})}),($=document.querySelector("[data-ph-broadcast-clear-history]"))==null||$.addEventListener("click",()=>{Un=[],Lb(),n.rerender()});const l=document.querySelector("#ph-broadcast-input");l&&l.addEventListener("input",()=>{ba=l.value;const C=document.querySelector("#ph-broadcast-send-btn");C&&(C.disabled=bo||Lt.size===0||!ba.trim())}),(I=document.querySelector("#ph-broadcast-send-btn"))==null||I.addEventListener("click",async()=>{const C=ba.trim();if(!C||Lt.size===0||bo)return;const x=e.accounts.filter(G=>Lt.has(Ht(G.providerId,G.uuid)));if(x.length===0)return;bo=!0,await Ji(C),sn=x.map(G=>{const Q=s.get(G.providerId),X=n.isNativeAccount(G);return{key:Ht(G.providerId,G.uuid),providerId:G.providerId,uuid:G.uuid,alias:G.alias,providerName:(Q==null?void 0:Q.shortName)||(Q==null?void 0:Q.name)||G.providerId,mode:X?"native":"web",status:X?"sending":"queued"}}),Un=[{id:`${Date.now()}`,prompt:C,createdAtMs:Date.now(),targetCount:x.length,targetNames:x.map(G=>G.alias)},...Un.filter(G=>G.prompt!==C)].slice(0,12),Lb(),n.rerender();const L=sn.filter(G=>G.mode==="native");await Promise.all(L.map(async G=>{const Q=Date.now();try{const X=await n.sendNativeDirectPrompt(G.providerId,G.uuid,C);G.status="sent",G.elapsedMs=Date.now()-Q,G.replyPreview=X?X.slice(0,220):"Delivered to native session."}catch(X){G.status="error",G.errorText=X instanceof Error?X.message:String(X)}n.rerender()})),bo=!1;const T=sn.filter(G=>G.mode==="web").length;T>0&&L.length===0?n.showToast(`Prompt copied! Tap Open on each of the ${T} accounts to paste.`):n.showToast(`Broadcast finished (${x.length} accounts)`),n.rerender()}),document.querySelectorAll("[data-ph-broadcast-open-provider]").forEach(C=>{C.addEventListener("click",async()=>{const x=C.dataset.phBroadcastOpenProvider,L=C.dataset.phBroadcastOpenUuid;if(!x||!L)return;ba.trim()&&await Ji(ba.trim());const T=sn.find(G=>G.providerId===x&&G.uuid===L);T&&T.mode==="web"&&(T.status="opened"),n.openAccount(x,L)})}),document.querySelectorAll("[data-ph-compare-toggle]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phCompareToggle;if(x){if(Vt.has(x))Vt.delete(x);else{if(Vt.size>=4){n.showToast("Select up to 4 accounts to compare");return}Vt.add(x)}n.rerender()}})}),document.querySelectorAll("[data-ph-compare-mob-tab]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.phCompareMobTab;x&&(ho=x,n.rerender())})});const c=document.querySelector("#ph-compare-input");c&&c.addEventListener("input",()=>{Pn=c.value;const C=document.querySelector("#ph-compare-run-btn");C&&(C.disabled=fo||Vt.size===0||!Pn.trim())}),document.querySelectorAll("[data-ph-compare-paste]").forEach(C=>{C.addEventListener("input",()=>{const x=C.dataset.phComparePaste,L=Pt.find(T=>T.key===x);L&&(L.responseText=C.value)})}),(k=document.querySelector("#ph-compare-run-btn"))==null||k.addEventListener("click",async()=>{var L;const C=Pn.trim();if(!C||Vt.size===0||fo)return;const x=e.accounts.filter(T=>Vt.has(Ht(T.providerId,T.uuid)));x.length!==0&&(fo=!0,await Ji(C),Pt=x.map(T=>{const G=s.get(T.providerId),Q=n.isNativeAccount(T);return{key:Ht(T.providerId,T.uuid),providerId:T.providerId,uuid:T.uuid,alias:T.alias,providerName:(G==null?void 0:G.shortName)||(G==null?void 0:G.name)||T.providerId,mode:Q?"native":"web",status:Q?"running":"web_ready",responseText:""}}),ho=((L=Pt[0])==null?void 0:L.key)??"",n.rerender(),await Promise.all(Pt.filter(T=>T.mode==="native").map(async T=>{const G=Date.now();try{const Q=await n.sendNativeDirectPrompt(T.providerId,T.uuid,C);T.responseText=Q||"(Sent — open chat to view streaming reply)",T.elapsedMs=Date.now()-G,T.status="done"}catch(Q){T.status="error",T.errorText=Q instanceof Error?Q.message:String(Q)}n.rerender()})),fo=!1,n.rerender())}),(E=document.querySelector("#ph-compare-save-note-btn"))==null||E.addEventListener("click",async()=>{const C=Pt.filter(T=>T.responseText.trim()).map(T=>`## ${T.alias} (${T.providerName})

${T.responseText.trim()}`);if(C.length===0)return;const x=`Compare: ${Pn.trim().slice(0,48)||"AI Answers"}`,L=`**Prompt:** ${Pn.trim()}

${C.join(`

---

`)}`;await n.saveNote(x,L),n.showToast("Saved comparison to Notes")}),document.querySelectorAll("[data-ph-pin-key]").forEach(C=>{C.addEventListener("click",async()=>{const x=C.dataset.phPinKey;if(x){if(x==="back"){oa=oa.slice(0,-1),on="",n.rerender();return}if(!(oa.length>=4)){if(oa+=x,on="",oa.length===4){if(await cr(oa)===ua){Hn=!1,oa="",on="",n.onLockStateChange(),n.rerender();return}oa="",on="Incorrect PIN. Try again."}n.rerender()}}})}),document.querySelectorAll("[data-ph-pin-modal-close]").forEach(C=>{C.addEventListener("click",x=>{x.target!==x.currentTarget&&!C.classList.contains("ph-icon-btn")&&!C.classList.contains("ph-btn")||(Ln=!1,n.onLockStateChange(),n.rerender())})}),(y=document.querySelector("[data-ph-modal-stop]"))==null||y.addEventListener("click",C=>{C.stopPropagation()});const v=document.querySelector("#ph-pin-new-input");v==null||v.addEventListener("input",()=>{Nt=v.value.replace(/\D/g,"").slice(0,4),v.value=Nt});const m=document.querySelector("#ph-pin-confirm-input");m==null||m.addEventListener("input",()=>{yo=m.value.replace(/\D/g,"").slice(0,4),m.value=yo});const f=document.querySelector("#ph-pin-cur-input");f==null||f.addEventListener("input",()=>{Nt=f.value.replace(/\D/g,"").slice(0,4),f.value=Nt}),(h=document.querySelector("#ph-pin-save-btn"))==null||h.addEventListener("click",async()=>{if(Nt.length!==4){ra="Enter a 4-digit numeric PIN.",n.rerender();return}if(Nt!==yo){ra="PINs do not match.",n.rerender();return}ua=await cr(Nt);try{localStorage.setItem(Or,ua)}catch{}Ln=!1,Nt="",yo="",ra="",n.onLockStateChange(),n.showToast("Privacy PIN Lock enabled"),n.rerender()}),(w=document.querySelector("#ph-pin-lock-now-btn"))==null||w.addEventListener("click",()=>{Ln=!1,Hn=!0,oa="",on="",n.onLockStateChange(),n.rerender()}),(D=document.querySelector("#ph-pin-remove-btn"))==null||D.addEventListener("click",async()=>{if(Nt.length!==4){ra="Enter your current 4-digit PIN.",n.rerender();return}if(await cr(Nt)!==ua){ra="Current PIN is incorrect.",n.rerender();return}ua="",Hn=!1,Ln=!1,Nt="",ra="";try{localStorage.removeItem(Or)}catch{}n.onLockStateChange(),n.showToast("Privacy PIN Lock disabled"),n.rerender()})}const Gr=[{id:"gemini",name:"Google Gemini",protocol:"gemini",baseUrl:"https://generativelanguage.googleapis.com",defaultModel:"gemini-2.5-flash",models:["gemini-2.5-flash","gemini-2.5-pro","gemini-2.0-flash"],hint:"Free API key from aistudio.google.com",freeTier:!0},{id:"openrouter",name:"OpenRouter",protocol:"openai",baseUrl:"https://openrouter.ai/api/v1",defaultModel:"google/gemini-2.5-flash",models:["google/gemini-2.5-flash","anthropic/claude-3.7-sonnet","openai/gpt-4o-mini","deepseek/deepseek-chat-v3-0324:free","meta-llama/llama-3.3-70b-instruct:free"],hint:"200+ free & paid models with 1 key",freeTier:!0},{id:"groq",name:"Groq",protocol:"openai",baseUrl:"https://api.groq.com/openai/v1",defaultModel:"llama-3.3-70b-versatile",models:["llama-3.3-70b-versatile","llama-3.1-8b-instant","deepseek-r1-distill-llama-70b"],hint:"Ultra-fast free API tier (console.groq.com)",freeTier:!0},{id:"deepseek",name:"DeepSeek",protocol:"openai",baseUrl:"https://api.deepseek.com/v1",defaultModel:"deepseek-chat",models:["deepseek-chat","deepseek-reasoner"],hint:"Official DeepSeek API (platform.deepseek.com)"},{id:"openai",name:"OpenAI",protocol:"openai",baseUrl:"https://api.openai.com/v1",defaultModel:"gpt-4o-mini",models:["gpt-4o-mini","gpt-4o","o4-mini"],hint:"Official OpenAI API (platform.openai.com)"},{id:"custom",name:"Custom / Ollama",protocol:"openai",baseUrl:"http://localhost:11434/v1",defaultModel:"llama3.2",models:["llama3.2","qwen2.5","deepseek-r1"],hint:"Any OpenAI-compatible URL or local Ollama"}],bl="museprime_onboarded_v1",Nf="museprime_byok_config_v1",Rf="museprime_byok_threads_v1";let Xt=null,nn=0,fa=!1,Mn=!1,Xo="",Ha="",pn=null,Je={presetId:"gemini",keys:{},baseUrls:{},models:{},systemPrompt:""},Qt=[],Tn="bug",Ps="",Ds="";function Qe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Di(e){return Gr.find(n=>n.id===e)??Gr[0]}function vo(){try{window.localStorage.setItem(Nf,JSON.stringify(Je)),window.localStorage.setItem(Rf,JSON.stringify(Qt.slice(0,30)))}catch{}}function t$(){try{const e=window.localStorage.getItem(Nf);if(e){const s=JSON.parse(e);s&&typeof s=="object"&&(Je={presetId:typeof s.presetId=="string"?s.presetId:"gemini",keys:s.keys&&typeof s.keys=="object"?s.keys:{},baseUrls:s.baseUrls&&typeof s.baseUrls=="object"?s.baseUrls:{},models:s.models&&typeof s.models=="object"?s.models:{},systemPrompt:typeof s.systemPrompt=="string"?s.systemPrompt:""})}const n=window.localStorage.getItem(Rf);if(n){const s=JSON.parse(n);Array.isArray(s)&&(Qt=s.slice(0,30),Qt.length>0&&!pn&&(pn=Qt[0].id))}window.localStorage.getItem(bl)!=="1"&&(Xt="guide",nn=0)}catch{}}function a$(){return Xt!==null}function ei(e){if(Xt=e,e==="byok"){const n=Di(Je.presetId);fa=!(!!(Je.keys[n.id]||"").trim()||n.id==="custom")}}function Yi(){if(Xt==="guide")try{window.localStorage.setItem(bl,"1")}catch{}Xt=null}function ti(){return pn?Qt.find(e=>e.id===pn)??null:null}function Mb(){const e=Di(Je.presetId),n=(Je.models[e.id]||e.defaultModel).trim(),s={id:`byok_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,title:"New API Chat",presetId:e.id,model:n,updatedAt:Date.now(),messages:[]};return Qt.unshift(s),Qt=Qt.slice(0,30),pn=s.id,vo(),s}function fl(e){const n="0.9.14",s=e.platform||navigator.platform||"unknown",l=document.documentElement.dataset.theme||"system",c=navigator.language||"en",v=e.accounts.length,m=e.providers.filter($=>$.enabled).length,f=`${window.innerWidth}x${window.innerHeight}`;return[`App: Zenari v${n}`,`Platform: ${s}`,`Accounts: ${v} (${m} platforms enabled)`,`Theme / Lang: ${l} / ${c}`,`Viewport: ${f}`,`User-Agent: ${navigator.userAgent}`].join(`
`)}function n$(e){const n=Tn==="bug",s=Ps.trim()||(n?"[Bug] Issue in Zenari":"[Feature] Suggestion for Zenari"),c=`${Ds.trim()||(n?`Steps to reproduce:
1. 
2. 

Expected behavior:

Actual behavior:
`:`Describe the feature you would like to see:
`)}

---
### Diagnostics (Auto-collected · No Private Data)
\`\`\`
${fl(e)}
\`\`\`
`;return`https://github.com/osman-ad/zenari/issues/new?labels=${encodeURIComponent(n?"bug":"enhancement")}&title=${encodeURIComponent(s)}&body=${encodeURIComponent(c)}`}function o$(){const e=(()=>{try{return window.localStorage.getItem(bl)!=="1"}catch{return!1}})(),n=[{tab:"1. Start Here",title:"Welcome to Zenari — 100% Free & Unlimited",body:`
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
      `},{tab:"2. VPN & Proxy",title:"Country Block, VPN & Multi-Account IP Safety",body:`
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
      `},{tab:"3. Power Tools",title:"Pro Tools Built Right Into Zenari",body:`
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
      `}],s=n[nn]??n[0];return`
    <div class="ph-modal-backdrop" data-pp-backdrop="1">
      <div class="ph-modal-card pp-modal-wide" role="dialog" aria-modal="true" aria-label="Zenari Guide & FAQ">
        <div class="pp-modal-head">
          <div class="pp-modal-brand">
            <img src="/zenari-logo-rounded.png" alt="Zenari" class="pp-mini-logo" />
            <div>
              <div class="ph-modal-title">${e?"Welcome to Zenari":"Quick Guide & FAQ"}</div>
              <div class="ph-modal-sub">Everything you need in 30 seconds</div>
            </div>
          </div>
          <button class="pp-close-btn" data-pp-close="1" aria-label="Close" type="button">✕</button>
        </div>

        <div class="pp-tabs-row">
          ${n.map((l,c)=>`
            <button class="pp-tab-btn ${nn===c?"active":""}" data-pp-guide-step="${c}" type="button">${Qe(l.tab)}</button>
          `).join("")}
        </div>

        <div class="pp-modal-body">
          <h3 class="pp-step-heading">${Qe(s.title)}</h3>
          ${s.body}
        </div>

        <div class="pp-modal-foot">
          <button class="ph-btn ph-btn-ghost" data-pp-open-modal="security" type="button">🔒 Privacy &amp; Trust</button>
          <div class="pp-foot-right">
            ${nn>0?`<button class="ph-btn ph-btn-ghost" data-pp-guide-step="${nn-1}" type="button">Back</button>`:""}
            ${nn<n.length-1?`<button class="ph-btn ph-btn-primary" data-pp-guide-step="${nn+1}" type="button">Next →</button>`:'<button class="ph-btn ph-btn-primary" data-pp-finish-guide="1" type="button">Get Started 🚀</button>'}
          </div>
        </div>
      </div>
    </div>
  `}function i$(e,n){const s=e.accounts.length,l=Object.values(Je.keys).filter(c=>!!(c!=null&&c.trim())).length;return`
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
              <span class="pp-status-chip ${n?"is-ok":"is-warn"}">${n?"Enabled":"Off"}</span>
            </div>
            <div class="pp-check-row">
              <span><b>Isolated Account Containers</b> (OS sandboxed storage)</span>
              <span class="pp-status-chip is-ok">${s} isolated</span>
            </div>
            <div class="pp-check-row">
              <span><b>BYOK API Keys</b> (stored strictly in local device storage)</span>
              <span class="pp-status-chip is-ok">${l} local key${l===1?"":"s"}</span>
            </div>
          </div>

          <div class="pp-steps-list">
            <div class="pp-step-row"><span class="pp-step-num">1</span><div><b>No Zenari Login Server:</b> Your Gmail, passwords, and session cookies NEVER touch any developer server. You log in directly on the official Google / Muse / OpenAI / Anthropic web page inside an OS-isolated WebView.</div></div>
            <div class="pp-step-row"><span class="pp-step-num">2</span><div><b>Real Container Isolation:</b> Every account uses its own separate WebView profile folder (WebView2 on Windows, WebKitGTK on Linux, WKWebView on macOS/iOS, MULTI_PROFILE on Android) — cookies never leak across accounts.</div></div>
            <div class="pp-step-row"><span class="pp-step-num">3</span><div><b>Publicly Verifiable Builds:</b> Every release APK, MSI, DEB, AppImage, DMG &amp; IPA is built transparently by GitHub Actions from public source code.</div></div>
          </div>

          <div class="pp-links-row">
            <button class="ph-btn ph-btn-ghost" data-pp-ext="https://github.com/osman-ad/zenari" type="button">Inspect Source Code ↗</button>
            <button class="ph-btn ph-btn-ghost" data-pp-ext="https://github.com/osman-ad/zenari/actions" type="button">GitHub Build Logs ↗</button>
            <button class="ph-btn ph-btn-ghost" data-pp-ext="https://github.com/osman-ad/zenari/blob/main/SECURITY.md" type="button">Security Policy ↗</button>
          </div>
        </div>

        <div class="pp-modal-foot">
          <button class="ph-btn ph-btn-ghost" data-pp-action-lock="1" type="button">${n?"Manage PIN Lock":"Enable PIN Lock"}</button>
          <button class="ph-btn ph-btn-primary" data-pp-close="1" type="button">Got it</button>
        </div>
      </div>
    </div>
  `}function s$(e){const n=fl(e);return`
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
            <button class="pp-tab-btn ${Tn==="bug"?"active":""}" data-pp-bug-kind="bug" type="button">🐞 Bug Report</button>
            <button class="pp-tab-btn ${Tn==="feature"?"active":""}" data-pp-bug-kind="feature" type="button">✨ Feature Request</button>
          </div>

          <label class="pp-field">
            <span class="pp-field-label">Short Summary</span>
            <input id="pp-bug-title" class="pp-input" type="text" placeholder="${Tn==="bug"?"e.g. Account switch blank on Ubuntu / Session expired on Muse":"e.g. Add custom keyboard shortcut or export PDF"}" value="${Qe(Ps)}" />
          </label>

          <label class="pp-field">
            <span class="pp-field-label">Details (Steps to reproduce or idea)</span>
            <textarea id="pp-bug-details" class="pp-textarea" rows="4" placeholder="${Tn==="bug"?"Tell us what happened and what you expected...":"Describe how this feature would help your workflow..."}">${Qe(Ds)}</textarea>
          </label>

          <div class="pp-diag-box">
            <div class="pp-diag-head">Auto-attached Diagnostics (Zero passwords or private data)</div>
            <pre class="pp-diag-pre">${Qe(n)}</pre>
          </div>
        </div>

        <div class="pp-modal-foot">
          <button class="ph-btn ph-btn-ghost" data-pp-bug-copy="1" type="button">📋 Copy for Messenger / Support</button>
          <button class="ph-btn ph-btn-primary" data-pp-bug-submit="1" type="button">Open GitHub Issue ↗</button>
        </div>
      </div>
    </div>
  `}function r$(){const e=Di(Je.presetId),n=Je.keys[e.id]||"",s=Je.baseUrls[e.id]||e.baseUrl,l=Je.models[e.id]||e.defaultModel,c=ti(),v=(c==null?void 0:c.messages)??[];return`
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
            <button class="ph-btn ph-btn-ghost pp-btn-sm ${fa?"is-active-chip":""}" data-pp-byok-toggle-cfg="1" type="button">🔑 API Setup</button>
            <button class="ph-btn ph-btn-ghost pp-btn-sm" data-pp-byok-new="1" type="button">+ New Chat</button>
            <button class="pp-close-btn" data-pp-close="1" aria-label="Close" type="button">✕</button>
          </div>
        </div>

        <div class="pp-byok-provider-bar">
          ${Gr.map(m=>`
            <button class="pp-provider-pill ${Je.presetId===m.id?"active":""}" data-pp-byok-preset="${Qe(m.id)}" type="button">
              <span>${Qe(m.name)}</span>
              ${m.freeTier?'<span class="pp-free-dot">Free tier</span>':""}
            </button>
          `).join("")}
        </div>

        ${fa?`
          <div class="pp-byok-cfg-panel">
            <div class="pp-cfg-grid">
              <label class="pp-field">
                <span class="pp-field-label">${Qe(e.name)} API Key <span class="pp-hint">(${Qe(e.hint)})</span></span>
                <input id="pp-byok-key" class="pp-input" type="password" autocomplete="off" placeholder="${e.id==="custom"?"Optional for local Ollama":"Paste your API key (saved locally only)"}" value="${Qe(n)}" />
              </label>
              <label class="pp-field">
                <span class="pp-field-label">Model ID</span>
                <input id="pp-byok-model" class="pp-input" type="text" list="pp-byok-model-list" placeholder="${Qe(e.defaultModel)}" value="${Qe(l)}" />
                <datalist id="pp-byok-model-list">
                  ${e.models.map(m=>`<option value="${Qe(m)}"></option>`).join("")}
                </datalist>
              </label>
              <label class="pp-field">
                <span class="pp-field-label">API Base URL</span>
                <input id="pp-byok-base" class="pp-input" type="text" value="${Qe(s)}" />
              </label>
              <label class="pp-field">
                <span class="pp-field-label">System Prompt (Optional)</span>
                <input id="pp-byok-sys" class="pp-input" type="text" placeholder="e.g. Answer concisely in Bangla or English" value="${Qe(Je.systemPrompt)}" />
              </label>
            </div>
            <div class="pp-cfg-foot">
              <span class="pp-cfg-note">🔒 Keys never leave your device — requests go straight from Zenari to ${Qe(e.name)}.</span>
              <button class="ph-btn ph-btn-primary pp-btn-sm" data-pp-byok-save-cfg="1" type="button">Save &amp; Ready</button>
            </div>
          </div>
        `:""}

        <div class="pp-byok-main">
          ${Qt.length>0?`
            <div class="pp-byok-threads-strip">
              ${Qt.slice(0,12).map(m=>`
                <div class="pp-thread-chip ${(c==null?void 0:c.id)===m.id?"active":""}">
                  <button class="pp-thread-open" data-pp-byok-thread="${Qe(m.id)}" type="button" title="${Qe(m.title)}">
                    <span class="pp-thread-title">${Qe(m.title)}</span>
                    <span class="pp-thread-count">${m.messages.length}</span>
                  </button>
                  <button class="pp-thread-del" data-pp-byok-del-thread="${Qe(m.id)}" title="Delete chat" type="button">×</button>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="pp-byok-messages" id="pp-byok-messages">
            ${v.length===0?`
              <div class="pp-byok-empty">
                <div class="pp-byok-empty-title">Direct ${Qe(e.name)} (${Qe(l)})</div>
                <div class="pp-byok-empty-sub">
                  ${n||e.id==="custom"?"Ready to chat! Your conversation saves automatically so you can continue anytime.":"Paste your free or paid API key in <b>🔑 API Setup</b> above to start chatting directly — zero rate-limit middleman."}
                </div>
                <div class="pp-quick-prompts">
                  <button class="pp-qp-chip" data-pp-byok-qp="Summarize this concept in 5 clear bullet points:" type="button">✨ 5-Point Summary</button>
                  <button class="pp-qp-chip" data-pp-byok-qp="Write a clean, engaging Facebook post caption in Bangla about:" type="button">📝 Bangla Caption</button>
                  <button class="pp-qp-chip" data-pp-byok-qp="Debug and optimize this code cleanly:" type="button">💻 Debug Code</button>
                </div>
              </div>
            `:v.map((m,f)=>`
                <div class="pp-msg pp-msg-${m.role}">
                  <div class="pp-msg-meta">
                    <span>${m.role==="user"?"You":Qe(m.model||l)}</span>
                    ${m.usageText?`<span class="pp-msg-usage">${Qe(m.usageText)}</span>`:""}
                    ${m.role==="assistant"?`<button class="pp-msg-copy" data-pp-byok-copy="${f}" type="button">Copy</button>`:""}
                  </div>
                  <div class="pp-msg-content">${Qe(m.content)}</div>
                </div>
              `).join("")}
            ${Mn?`<div class="pp-msg pp-msg-assistant is-loading"><div class="pp-msg-content">Thinking with ${Qe(l)}...</div></div>`:""}
          </div>

          ${Ha?`<div class="pp-error-banner">${Qe(Ha)}</div>`:""}

          <div class="pp-byok-composer">
            <textarea id="pp-byok-input" class="pp-composer-input" rows="2" placeholder="Ask ${Qe(e.name)} (${Qe(l)}) anything... (Ctrl+Enter to send)" ${Mn?"disabled":""}>${Qe(Xo)}</textarea>
            <div class="pp-composer-actions">
              ${v.length>0?'<button class="ph-btn ph-btn-ghost pp-btn-sm" data-pp-byok-save-note="1" type="button">📒 Save to Notes</button>':`<span class="pp-model-pill">${Qe(e.name)} · ${Qe(l)}</span>`}
              <button class="ph-btn ph-btn-primary pp-btn-sm" data-pp-byok-send="1" type="button" ${Mn?"disabled":""}>${Mn?"Sending...":"Send →"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `}function gr(e,n){return Xt?Xt==="guide"?o$():Xt==="security"?i$(e,n):Xt==="bug"?s$(e):Xt==="byok"?r$():"":""}async function Tb(e){var n;try{if((n=navigator.clipboard)!=null&&n.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{const s=document.createElement("textarea");s.value=e,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();const l=document.execCommand("copy");return document.body.removeChild(s),l}catch{return!1}}function l$(e,n){var f,$,I,k,E,y,h;if(!Xt)return;const s=document.querySelector("[data-pp-backdrop='1']");s==null||s.addEventListener("click",w=>{w.target===s&&(Yi(),n.syncOverlay(),n.rerender())}),document.querySelectorAll("[data-pp-close='1']").forEach(w=>{w.addEventListener("click",()=>{Yi(),n.syncOverlay(),n.rerender()})}),document.querySelectorAll("[data-pp-open-modal]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.ppOpenModal;D&&(ei(D),n.syncOverlay(),n.rerender())})}),document.querySelectorAll("[data-pp-ext]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.ppExt;D&&n.openExternalUrl(D)})}),document.querySelectorAll("[data-pp-guide-step]").forEach(w=>{w.addEventListener("click",()=>{const D=Number(w.dataset.ppGuideStep??"0");nn=Number.isFinite(D)?Math.max(0,Math.min(2,D)):0,n.rerender()})});const l=document.querySelector("[data-pp-finish-guide='1']");l==null||l.addEventListener("click",()=>{Yi(),n.syncOverlay(),n.rerender()});const c=document.querySelector("[data-pp-action-lock='1']");c==null||c.addEventListener("click",()=>{Yi(),n.openPrivacyLock(),n.syncOverlay(),n.rerender()}),document.querySelectorAll("[data-pp-bug-kind]").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.ppBugKind;(D==="bug"||D==="feature")&&(Tn=D,n.rerender())})});const v=document.querySelector("#pp-bug-title");v==null||v.addEventListener("input",()=>{Ps=v.value});const m=document.querySelector("#pp-bug-details");if(m==null||m.addEventListener("input",()=>{Ds=m.value}),(f=document.querySelector("[data-pp-bug-copy='1']"))==null||f.addEventListener("click",async()=>{const w=`[${Tn==="bug"?"Bug Report":"Feature Request"}] ${Ps.trim()||"Zenari Feedback"}
${Ds.trim()||"(No details provided)"}

---
${fl(e)}`,D=await Tb(w);n.showToast(D?"Diagnostics copied! Paste it in Messenger or GitHub.":"Copy failed")}),($=document.querySelector("[data-pp-bug-submit='1']"))==null||$.addEventListener("click",()=>{n.openExternalUrl(n$(e)),n.showToast("Opening pre-filled GitHub Issue...")}),Xt==="byok"){const w=document.querySelector("#pp-byok-messages");w&&(w.scrollTop=w.scrollHeight),document.querySelectorAll("[data-pp-byok-preset]").forEach(x=>{x.addEventListener("click",()=>{var T;const L=x.dataset.ppByokPreset;L&&(Je.presetId=L,Ha="",!((T=Je.keys[L])!=null&&T.trim())&&L!=="custom"&&(fa=!0),vo(),n.rerender())})}),(I=document.querySelector("[data-pp-byok-toggle-cfg='1']"))==null||I.addEventListener("click",()=>{fa=!fa,n.rerender()}),(k=document.querySelector("[data-pp-byok-save-cfg='1']"))==null||k.addEventListener("click",()=>{var X,p,S,N;const x=Di(Je.presetId),L=((X=document.querySelector("#pp-byok-key"))==null?void 0:X.value)??"",T=((p=document.querySelector("#pp-byok-model"))==null?void 0:p.value)??"",G=((S=document.querySelector("#pp-byok-base"))==null?void 0:S.value)??"",Q=((N=document.querySelector("#pp-byok-sys"))==null?void 0:N.value)??"";Je.keys[x.id]=L.trim(),Je.models[x.id]=T.trim()||x.defaultModel,Je.baseUrls[x.id]=G.trim()||x.baseUrl,Je.systemPrompt=Q.trim(),fa=!1,Ha="",vo(),n.showToast(`${x.name} API settings saved locally`),n.rerender()}),(E=document.querySelector("[data-pp-byok-new='1']"))==null||E.addEventListener("click",()=>{Mb(),Ha="",n.rerender()}),document.querySelectorAll("[data-pp-byok-thread]").forEach(x=>{x.addEventListener("click",()=>{const L=x.dataset.ppByokThread;if(!L)return;pn=L;const T=ti();T&&(Je.presetId=T.presetId,Je.models[T.presetId]=T.model),Ha="",n.rerender()})}),document.querySelectorAll("[data-pp-byok-del-thread]").forEach(x=>{x.addEventListener("click",L=>{var G;L.stopPropagation();const T=x.dataset.ppByokDelThread;T&&(Qt=Qt.filter(Q=>Q.id!==T),pn===T&&(pn=((G=Qt[0])==null?void 0:G.id)??null),vo(),n.rerender())})}),document.querySelectorAll("[data-pp-byok-qp]").forEach(x=>{x.addEventListener("click",()=>{Xo=(x.dataset.ppByokQp??"")+" ",n.rerender();const L=document.querySelector("#pp-byok-input");L==null||L.focus()})}),document.querySelectorAll("[data-pp-byok-copy]").forEach(x=>{x.addEventListener("click",async()=>{var Q;const L=Number(x.dataset.ppByokCopy??"-1"),T=(Q=ti())==null?void 0:Q.messages[L];if(!T)return;const G=await Tb(T.content);n.showToast(G?"Reply copied!":"Copy failed")})}),(y=document.querySelector("[data-pp-byok-save-note='1']"))==null||y.addEventListener("click",async()=>{const x=ti();if(!x||x.messages.length===0)return;const L=x.messages.map(T=>`### ${T.role==="user"?"You":T.model||x.model}
${T.content}`).join(`

---

`);await n.saveToNotebook(`API Chat: ${x.title}`,L),n.showToast("Saved conversation to Global Notebook!")});const D=document.querySelector("#pp-byok-input");D==null||D.addEventListener("input",()=>{Xo=D.value});const C=async()=>{if(Mn)return;const x=Xo.trim();if(!x)return;const L=Di(Je.presetId);if(fa){const p=document.querySelector("#pp-byok-key"),S=document.querySelector("#pp-byok-model"),N=document.querySelector("#pp-byok-base"),_=document.querySelector("#pp-byok-sys");p&&(Je.keys[L.id]=p.value.trim()),S&&S.value.trim()&&(Je.models[L.id]=S.value.trim()),N&&N.value.trim()&&(Je.baseUrls[L.id]=N.value.trim()),_&&(Je.systemPrompt=_.value.trim())}const T=(Je.keys[L.id]||"").trim(),G=(Je.baseUrls[L.id]||L.baseUrl).trim(),Q=(Je.models[L.id]||L.defaultModel).trim();if(!T&&L.id!=="custom"){fa=!0,Ha=`Enter your ${L.name} API key first (${L.hint}).`,n.rerender();return}let X=ti();X||(X=Mb()),X.messages.length===0&&(X.title=x.slice(0,36)+(x.length>36?"…":"")),X.presetId=L.id,X.model=Q,X.updatedAt=Date.now(),X.messages.push({role:"user",content:x,ts:Date.now()}),Xo="",Ha="",Mn=!0,fa=!1,vo(),n.rerender();try{const p=await O("byok_chat_completion",{req:{protocol:L.protocol,baseUrl:G,apiKey:T,model:Q,systemPrompt:Je.systemPrompt||null,messages:X.messages.slice(-24).map(S=>({role:S.role,content:S.content})),temperature:.7}});X.messages.push({role:"assistant",content:p.content,ts:Date.now(),model:p.model||Q,usageText:p.usageText||void 0}),X.updatedAt=Date.now(),vo()}catch(p){Ha=typeof p=="string"?p:p instanceof Error?p.message:String(p)}finally{Mn=!1,n.rerender()}};D==null||D.addEventListener("keydown",x=>{(x.ctrlKey||x.metaKey)&&x.key==="Enter"&&(x.preventDefault(),C())}),(h=document.querySelector("[data-pp-byok-send='1']"))==null||h.addEventListener("click",()=>{C()})}}const Xi=new Map,br=new Map,mn=new WeakMap;let fr=null;function d$(){return!fr&&typeof window<"u"&&window.matchMedia&&(fr=window.matchMedia("(prefers-reduced-motion: reduce)")),fr}function $o(){const e=d$();return!!(e!=null&&e.matches)||document.documentElement.dataset.reduceMotion==="true"}function rn(){return document.documentElement.dataset.perfMode==="true"}function Uf(){if(document.getElementById("lg-goo-filter"))return;const n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("aria-hidden","true"),n.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;",n.innerHTML=`
    <defs>
      <filter id="lg-goo-filter">
        <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur" />
        <feColorMatrix in="blur" mode="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    </defs>`,document.body.appendChild(n)}function ro(e,n,s){var J;if((J=br.get(n))==null||J(),br.delete(n),!e)return;const l=Array.from(e.querySelectorAll(s.itemSelector));if(l.length===0)return;s.goo&&!rn()?(Uf(),e.dataset.lgGoo="true"):delete e.dataset.lgGoo,e.dataset.lgLensAxis=s.axis;const c=document.createElement("div");c.className="lg-lens-layer";const v=document.createElement("div");v.className="lg-lens-tail";const m=document.createElement("div");m.className="lg-lens",c.append(v,m),e.prepend(c);const f=l.map(Y=>s.iconSelector?Y.querySelector(s.iconSelector)??Y:Y);let $=[];const I=()=>{const Y=e.getBoundingClientRect(),j=e.scrollLeft,H=e.scrollTop;$=l.map(ge=>{const ke=ge.getBoundingClientRect();return{x:ke.left-Y.left+j,y:ke.top-Y.top+H,w:ke.width,h:ke.height}})};I();const k=l.findIndex(Y=>Y.matches(s.activeSelector)),E=k>=0?k:0,y=$[E];if(!y||y.w<=0||y.h<=0){c.remove();return}const h=Math.max(1,y.w),w=Math.max(1,y.h);m.style.width=`${h}px`,m.style.height=`${w}px`,v.style.width=`${h}px`,v.style.height=`${w}px`;const D=Xi.get(n);let C=D&&D.rect.w>0&&D.rect.h>0&&!$o()?{...D.rect}:{...y};const x={...C},L={x:0,y:0,w:0,h:0};let T={...y},G=E,Q=0,X=0,p=0,S=!1,N=!1,_=0,U=0,R=!1,F=0,ae=!1;const ne=(Y,j,H)=>{const ge=C.w/h*Y,ke=C.h/w*j,Pe=C.x+(C.w-h)/2,Ne=C.y+(C.h-w)/2;if(m.style.transform=`translate3d(${Pe}px, ${Ne}px, 0) scale(${ge}, ${ke})`,H>.02){const Ve=x.x+(C.x-x.x)*.22+(x.w-h)/2,He=x.y+(C.y-x.y)*.22+(x.h-w)/2,Re=.35+H*.55;v.style.opacity=String(Math.min(1,H*1.1)),v.style.transform=`translate3d(${Ve}px, ${He}px, 0) scale(${x.w/h*Re}, ${x.h/w*Re})`}else v.style.opacity="0";Xi.set(n,{index:G,rect:{...C}})},ee=()=>{if(s.magnify===!1||$o())return;const Y=s.axis==="x"?C.x+C.w/2:C.y+C.h/2;for(let j=0;j<f.length;j++){const H=$[j];if(!H)continue;const ge=s.axis==="x"?H.x+H.w/2:H.y+H.h/2,ke=Math.max(24,s.axis==="x"?H.w:H.h),Ne=1+Math.max(0,1-Math.abs(Y-ge)/ke)*.1;f[j].style.transform=Ne>1.002?`scale(${Ne.toFixed(3)})`:""}},z=()=>{X&&(cancelAnimationFrame(X),X=0)},me=Y=>{if(ae)return;const j=Math.min(.032,Math.max(.001,(Y-p)/1e3));p=Y;const H=s.stiffness??440,ge=s.damping??26,ke=rn()?H*1.9:H,Pe=rn()?ge*1.55:ge,Ne=na=>{const oo=C[na]-T[na],io=-ke*oo-Pe*L[na];L[na]+=io*j,C[na]+=L[na]*j};Ne("x"),Ne("y"),Ne("w"),Ne("h");const Ve=s.axis==="x"?Math.abs(L.x):Math.abs(L.y),He=Math.min(.24,Ve/2200),Re=s.axis==="x"?Math.abs(C.x-T.x):Math.abs(C.y-T.y);Re<4&&Ve>40&&(Q=Math.min(.08,Ve/3200)),Q*=Math.pow(.04,j);const ut=1+He-Q,be=1-He*.45+Q*.65,pt=s.axis==="x"?ut:be,mt=s.axis==="x"?be:ut,bt=Math.max(1,Math.hypot(T.x-x.x,T.y-x.y)),ht=Math.hypot(C.x-x.x,C.y-x.y),Ta=s.goo&&!rn()&&!S?Math.max(0,1-ht/Math.min(bt,140))*Math.min(1,Ve/180):0;if(ne(pt,mt,Ta),ee(),!S&&Re<.25&&Math.abs(C.w-T.w)<.25&&Math.abs(C.h-T.h)<.25&&Ve<2&&Q<.002){C={...T},L.x=0,L.y=0,L.w=0,L.h=0,ne(1,1,0),ee(),z();return}X=requestAnimationFrame(me)},ve=()=>{X||ae||(p=performance.now(),X=requestAnimationFrame(me))},ie=()=>{const Y=s.axis==="x"?C.x+C.w/2:C.y+C.h/2;let j=0,H=1/0;for(let ge=0;ge<$.length;ge++){const ke=$[ge],Pe=s.axis==="x"?ke.x+ke.w/2:ke.y+ke.h/2,Ne=Math.abs(Pe-Y);Ne<H&&(H=Ne,j=ge)}return j},fe=Math.hypot(C.x-T.x,C.y-T.y)>.5||Math.abs(C.w-T.w)>.5||Math.abs(C.h-T.h)>.5;$o()||!fe?(C={...T},ne(1,1,0),ee()):(ne(1,1,0),ee(),ve());const pe=Y=>{R&&(R=!1,Y.preventDefault(),Y.stopPropagation())},Te=Y=>{Y.button!==0||$o()||(S=!0,N=!1,_=s.axis==="x"?Y.clientX:Y.clientY,U=s.axis==="x"?C.x:C.y)},we=Y=>{var ke;if(!S)return;const j=(s.axis==="x"?Y.clientX:Y.clientY)-_;if(!N&&Math.abs(j)>6&&(N=!0,I(),z(),(ke=e.setPointerCapture)==null||ke.call(e,Y.pointerId)),!N)return;const H=$[0],ge=$[$.length-1];if(s.axis==="x"){const Pe=Math.max(H.x,Math.min(ge.x,U+j));L.x=(Pe-C.x)*35,C.x=Pe}else{const Pe=Math.max(H.y,Math.min(ge.y,U+j));L.y=(Pe-C.y)*35,C.y=Pe}T={...C},ne(1,1,0),ee()},Se=Y=>{var j;if(S){S=!1;try{(j=e.hasPointerCapture)!=null&&j.call(e,Y.pointerId)&&e.releasePointerCapture(Y.pointerId)}catch{}if(N){R=!0,window.setTimeout(()=>{R=!1},120);const H=ie();G=H,Xi.set(n,{index:H,rect:{...C}}),H!==E?s.onSelect(l[H],H):(T={...$[H]},ve())}}},Ue=Y=>{const j=Math.abs(Y.deltaY)>=Math.abs(Y.deltaX)?Y.deltaY:Y.deltaX;if(j&&(Y.preventDefault(),F+=j,Math.abs(F)>=34)){const H=F>0?1:-1;F=0;const ge=Math.max(0,Math.min(l.length-1,G+H));ge!==G&&(Xi.set(n,{index:G,rect:{...C}}),s.onSelect(l[ge],ge))}};e.addEventListener("click",pe,!0),e.addEventListener("pointerdown",Te),e.addEventListener("pointermove",we),e.addEventListener("pointerup",Se),e.addEventListener("pointercancel",Se),e.addEventListener("wheel",Ue,{passive:!1}),br.set(n,()=>{ae=!0,z(),e.removeEventListener("click",pe,!0),e.removeEventListener("pointerdown",Te),e.removeEventListener("pointermove",we),e.removeEventListener("pointerup",Se),e.removeEventListener("pointercancel",Se),e.removeEventListener("wheel",Ue)})}function Hf(e,n,s,l,c){const v=3*n,m=3*(l-n)-v,f=1-v-m,$=3*s,I=3*(c-s)-$,k=1-$-I;let E=e;for(let y=0;y<5;y++){const h=((f*E+m)*E+v)*E-e,w=(3*f*E+2*m)*E+v;if(Math.abs(w)<1e-5)break;E-=h/w}return E=Math.max(0,Math.min(1,E)),((k*E+I)*E+$)*E}function Of(e){const n=mn.get(e);n&&(cancelAnimationFrame(n),mn.delete(e))}function c$(e,n){if(!e)return;if(Of(e),e.classList.add("lg-morph-card"),$o()){e.style.transform="",e.style.opacity="",e.classList.add("lg-morph-ready");return}e.classList.remove("lg-morph-ready"),e.style.transformOrigin="top left",e.style.transform="none";const s=e.getBoundingClientRect(),l=n&&n.width>0&&n.height>0?n:new DOMRect(s.left+s.width*.25,s.top+s.height*.25,s.width*.5,s.height*.5),c=l.left-s.left,v=l.top-s.top,m=Math.max(.08,Math.min(1,l.width/Math.max(1,s.width))),f=Math.max(.08,Math.min(1,l.height/Math.max(1,s.height))),$=rn()?150:280,I=rn()?35:90,k=performance.now();let E=!1;const y=h=>{const w=h-k,D=Math.min(1,w/$),C=Hf(D,.2,.8,.2,1),x=c*(1-C),L=v*(1-C),T=m+(1-m)*C,G=f+(1-f)*C;e.style.transform=`translate3d(${x}px, ${L}px, 0) scale(${T}, ${G})`,e.style.opacity=String(Math.min(1,C*1.35)),!E&&w>=I&&(E=!0,e.classList.add("lg-morph-ready")),D<1?mn.set(e,requestAnimationFrame(y)):(e.style.transform="",e.style.opacity="",e.style.transformOrigin="",e.classList.add("lg-morph-ready"),mn.delete(e))};mn.set(e,requestAnimationFrame(y))}function u$(e,n){if(!e||$o())return Promise.resolve();Of(e),e.classList.remove("lg-morph-ready"),e.style.transformOrigin="top left",e.style.transform="none";const s=e.getBoundingClientRect(),l=n&&n.width>0&&n.height>0?n:new DOMRect(s.left+s.width*.35,s.top+s.height*.35,s.width*.3,s.height*.3),c=l.left-s.left,v=l.top-s.top,m=Math.max(.08,Math.min(1,l.width/Math.max(1,s.width))),f=Math.max(.08,Math.min(1,l.height/Math.max(1,s.height))),$=rn()?110:210,I=performance.now();return new Promise(k=>{const E=y=>{const h=Math.min(1,(y-I)/$),w=Hf(h,.2,.8,.2,1),D=c*w,C=v*w,x=1+(m-1)*w,L=1+(f-1)*w;e.style.transform=`translate3d(${D}px, ${C}px, 0) scale(${x}, ${L})`,e.style.opacity=String(Math.max(0,1-w*1.15)),h<1?mn.set(e,requestAnimationFrame(E)):(mn.delete(e),k())};mn.set(e,requestAnimationFrame(E))})}const p$=Object.assign({}),Ea=[];for(const e of Object.values(p$))Array.isArray(e.extensions)&&Ea.push(...e.extensions),Array.isArray(e.default)?Ea.push(...e.default):e.default&&Ea.push(e.default);function $a(){return Ea}function Mt(){return Ea.length>0}function hl(){var n;const e=[];for(const s of Ea)(n=s.desktopTabs)!=null&&n.length&&e.push(...s.desktopTabs);return e}function ta(e){var n;for(const s of Ea){const l=(n=s.desktopTabs)==null?void 0:n.find(c=>c.id===e);if(l)return l}}function Ls(){return Ea.some(e=>{var n;return!!((n=e.isModalOpen)!=null&&n.call(e))})}function m$(){var n;let e=!1;for(const s of Ea)(n=s.closeModal)!=null&&n.call(s)&&(e=!0);return e}function v$(){var n;const e=[];for(const s of Ea)(n=s.preservedInputIds)!=null&&n.length&&e.push(...s.preservedInputIds);return e}function Li(e){const n=(e==null?void 0:e.name)??"";return n?u(n):""}function Fe(e){const n=(e==null?void 0:e.shortName)??"";return n?u(n):""}function at(e){return(e??"").trim()==="已登录账号"?u("已登录账号"):e??""}function es(e){const n=e.trim().toLowerCase().replace(/[^a-z0-9._-]/g,"_").slice(0,64);n&&O("record_telemetry_feature",{feature:n}).catch(()=>{})}function Wr(e,n,s){const l=String(s??"").trim().slice(0,500);l&&O("record_client_diagnostic_log",{level:e,category:n,message:l}).catch(()=>{})}typeof window<"u"&&(window.addEventListener("error",e=>{const n=(e==null?void 0:e.error)instanceof Error?`${e.error.name}: ${e.error.message}`:String((e==null?void 0:e.message)||"window error"),s=e!=null&&e.filename?` (${e.filename}:${e.lineno??0})`:"";Wr("ERROR","frontend",`${n}${s}`)}),window.addEventListener("unhandledrejection",e=>{const n=e==null?void 0:e.reason,s=n instanceof Error?`${n.name}: ${n.message}`:String(n??"unhandled rejection");Wr("ERROR","frontend",`unhandledrejection: ${s}`)}));Ry();t$();function Fr(e,n=[]){var m;const s=n.filter(f=>f.rawCookies.trim().length>0).map(f=>({alias:f.alias.trim(),rawCookies:f.rawCookies.trim()})),l=e.trim();if(!l)return s;const c=f=>{const $=f.trim();if(!$)return null;const I=$.indexOf("----");if(I>0&&$.slice(I+4).includes("="))return{alias:$.slice(0,I).trim(),rawCookies:$.slice(I+4).trim()};const k=$.indexOf("|");return k>0&&$.slice(k+1).includes("=")&&!$.slice(0,k).includes("=")?{alias:$.slice(0,k).trim(),rawCookies:$.slice(k+1).trim()}:{alias:"",rawCookies:$}};if(l.startsWith("[")||l.startsWith("{"))try{const f=JSON.parse(l);if(Array.isArray(f)){if(f.length>0&&f.every($=>Array.isArray($))){for(const $ of f)s.push({alias:"",rawCookies:JSON.stringify($)});return s}if(f.length>0&&f.every($=>$!==null&&typeof $=="object"&&Array.isArray($.cookies))){for(const $ of f){const I=typeof $.alias=="string"?$.alias.trim():typeof $.name=="string"?$.name.trim():"";s.push({alias:I,rawCookies:JSON.stringify($.cookies)})}return s}}return s.push({alias:"",rawCookies:l}),s}catch{}if(/^\s*(?:---+|===+)\s*$/m.test(l)){const f=l.split(/^\s*(?:---+|===+)\s*$/m);for(const $ of f){const I=$.trim();if(!I)continue;const k=I.split(/\r?\n/),E=((m=k[0])==null?void 0:m.trim())||"";if(E.startsWith("#")&&!E.startsWith("#HttpOnly_")&&!/^#\s*Netscape\b/i.test(E)&&k.length>1){const y=k.slice(1).join(`
`).trim();y&&s.push({alias:E.replace(/^#+\s*/,"").trim(),rawCookies:y})}else if(k.length===1){const y=c(E);y&&s.push(y)}else s.push({alias:"",rawCookies:I})}return s}if(!/^[^\r\n]*\t[^\r\n]*\t[^\r\n]*\t[^\r\n]*\t[^\r\n]*\t[^\r\n]*\t/m.test(l)){for(const f of l.split(/\r?\n/)){const $=c(f);$&&s.push($)}return s}return s.push({alias:"",rawCookies:l}),s}const qb=[{label:"跟随系统",value:""},{label:"纽约",value:"America/New_York"},{label:"洛杉矶",value:"America/Los_Angeles"},{label:"伦敦",value:"Europe/London"},{label:"东京",value:"Asia/Tokyo"},{label:"新加坡",value:"Asia/Singapore"},{label:"上海",value:"Asia/Shanghai"},{label:"UTC",value:"UTC"}],yl=new Map;let hr=!1;function $l(e,n){return`${e}:${n}`}function Gf(e,n){const s=(n??"").trim();if(!s)return null;if(s.startsWith("manual:"))return s.slice(7);const l=(e.subscriptionNodes??[]).find(c=>c.enabled&&c.id===s);return l?l.name:null}function wl(e,n){if(!n.proxyPoolId)return null;const s=(e.proxyPools??[]).find(l=>l.id===n.proxyPoolId);return s?{poolName:s.name,pinnedNodeName:Gf(s,n.proxyPoolNodeId)}:null}function Wf(e,n,s,l){if(e.length>0){const c=e.find(v=>v.providerId!=="xiaodou");return c?c.providerId:e[0].providerId}if(s&&n==="xiaodou"){const c=l.find(v=>v.id!=="xiaodou");return c?c.id:n}return n}async function Ff(e){if(!hr){hr=!0;try{const n=await O("check_accounts_proxy_health",{providerId:e});for(const s of n)yl.set($l(s.providerId,s.uuid),s);a.kind==="none"&&B()}catch{}finally{hr=!1}}}const ai='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M2.3 8h11.4"/><path d="M8 2a8.6 8.6 0 0 1 2.4 6A8.6 8.6 0 0 1 8 14a8.6 8.6 0 0 1-2.4-6A8.6 8.6 0 0 1 8 2z"/></svg>',Fa={},Kt=new Map,yr=new Map,jf=new Map,Ut=new Map,$r=new Map;let Ms=!1;function jr(e){return/^https?:\/\//i.test(e.trim())}function Vf(e){const n=atob(e),s=new Uint8Array(n.length);for(let l=0;l<n.length;l+=1)s[l]=n.charCodeAt(l);return s}async function Kf(e,n){const s=Ut.get(e);if(s)return Bb(e,s),s;const l=$r.get(e);if(l)return l;const c=(async()=>{const[v,m]=await Promise.all([Es(()=>import("./pdf-AVAxhmeW.js"),[],import.meta.url),Es(()=>import("./pdf.worker.min-Bv8u2HKX.js"),[],import.meta.url)]);Ms||(v.GlobalWorkerOptions.workerSrc=m.default,Ms=!0);const f=v.getDocument({data:n}),$=[];try{const I=await f.promise,k=I.numPages,E=Math.min(k,30);for(let h=1;h<=E;h+=1){const w=await I.getPage(h);try{const D=w.getViewport({scale:1}),C=Math.min(2.2,Math.max(1.5,1100/Math.max(D.width,1))),x=w.getViewport({scale:C}),L=document.createElement("canvas");L.width=Math.max(1,Math.round(x.width)),L.height=Math.max(1,Math.round(x.height)),await w.render({canvas:L,viewport:x}).promise;const T=await new Promise(G=>{L.toBlob(Q=>{G(Q?URL.createObjectURL(Q):L.toDataURL("image/png"))},"image/png")});$.push(T)}finally{w.cleanup()}}const y={pageCount:k,pages:$};return Bb(e,y),y}catch(I){for(const k of $)k.startsWith("blob:")&&URL.revokeObjectURL(k);throw I}finally{await f.destroy().catch(()=>{})}})().finally(()=>{$r.delete(e)});return $r.set(e,c),c}async function g$(e){try{const[n,s]=await Promise.all([Es(()=>import("./pdf-AVAxhmeW.js"),[],import.meta.url),Es(()=>import("./pdf.worker.min-Bv8u2HKX.js"),[],import.meta.url)]);Ms||(n.GlobalWorkerOptions.workerSrc=s.default,Ms=!0);const l=n.getDocument({data:e});try{const c=await l.promise,v=Math.min(c.numPages,60),m=[];let f=0;for(let $=1;$<=v;$+=1){const I=await c.getPage($);try{const E=(await I.getTextContent()).items.map(y=>(y==null?void 0:y.str)??"").join(" ").replace(/\s+/g," ").trim();if(E){const y=`--- Page ${$} ---
${E}`;if(m.push(y),f+=y.length,f>=5e4)break}}finally{I.cleanup()}}return c.numPages>v&&m.length>0&&m.push(`...(PDF has ${c.numPages} pages; showing the first ${v})`),m.join(`

`).slice(0,5e4)}finally{await l.destroy().catch(()=>{})}}catch{return""}}async function b$(e){return e.trim()?g$(Vf(e)):""}async function kl(e,n){const s=Ut.get(e);return s||Kf(e,Vf(n))}async function zf(e){const n=Ut.get(e);if(n)return n;if(e.startsWith("data:")){const c=e.indexOf(",");if(c>0&&e.slice(0,c).includes(";base64"))return kl(e,e.slice(c+1))}const l=await(await fetch(e)).arrayBuffer();return Kf(e,new Uint8Array(l))}function f$(e,n){if(!e||!n||e<=0||n<=0)return{width:260,height:180};const s=Math.min(260/e,220/n,1);return{width:Math.max(1,Math.round(e*s)),height:Math.max(1,Math.round(n*s))}}function er(e){const n=yr.get(e);if(n)return n;const s=O("load_cached_media",{cacheFile:e}).finally(()=>{yr.delete(e)});return yr.set(e,s),s}async function Vr(e){var s,l,c,v,m;if(!e||e.length===0)return[];const n=[];for(const f of e){if((s=f.textPreview)!=null&&s.startsWith("本地大文件路径：")){const $=f.textPreview.slice(8).trim();if($){n.push({name:((l=f.name)==null?void 0:l.trim())||"attachment",mimeType:f.mimeType||"application/octet-stream",dataBase64:"",size:f.sizeBytes??0,localPath:$});continue}}if(f.localPath){const $=await er(f.localPath);$.dataBase64&&n.push({name:((c=f.name)==null?void 0:c.trim())||$.filename||"attachment",mimeType:$.mimeType||f.mimeType||"application/octet-stream",dataBase64:$.dataBase64,size:$.sizeBytes||f.sizeBytes||Math.floor($.dataBase64.length*3/4)});continue}if(f.url.startsWith("data:")){const $=f.url.indexOf(",");if($>5){const k=((v=f.url.slice(5,$).split(";")[0])==null?void 0:v.trim())||f.mimeType||"application/octet-stream",E=f.url.slice($+1).trim();E&&n.push({name:((m=f.name)==null?void 0:m.trim())||"attachment",mimeType:k,dataBase64:E,size:f.sizeBytes??Math.floor(E.length*3/4)})}}}return n}function _b(e,n){if(Kt.has(e)&&Kt.delete(e),Kt.set(e,n),Kt.size<=60)return;const s=new Set;document.querySelectorAll("[data-cache-file]").forEach(l=>{const c=l.dataset.cacheFile;c&&s.add(c)}),a.kind==="media-preview"&&a.localPath&&s.add(a.localPath);for(const[l,c]of Kt){if(Kt.size<=60)break;l===e||s.has(l)||(Kt.delete(l),URL.revokeObjectURL(c))}}function Bb(e,n){if(Ut.has(e)&&Ut.delete(e),Ut.set(e,n),Ut.size<=12)return;const s=a.kind==="media-preview"?a.localPath||a.url:"";for(const[l,c]of Ut){if(Ut.size<=12)break;if(!(l===e||l===s)){Ut.delete(l);for(const v of c.pages)v.startsWith("blob:")&&URL.revokeObjectURL(v)}}}async function xl(e){const n=Kt.get(e);if(n)return _b(e,n),n;const s=await er(e),l=atob(s.dataBase64),c=new Uint8Array(l.length);for(let f=0;f<l.length;f+=1)c[f]=l.charCodeAt(f);const v=new Blob([c],{type:s.mimeType||"application/octet-stream"}),m=URL.createObjectURL(v);return _b(e,m),m}function h$(){document.querySelectorAll("[data-cache-file]").forEach(e=>{const n=e.dataset.cacheFile;if(n&&(e instanceof HTMLImageElement||e instanceof HTMLVideoElement||e instanceof HTMLAudioElement)&&!e.getAttribute("src")){const s=Kt.get(n);if(s){e.src=s;return}if(e.dataset.cacheLoading==="1")return;e.dataset.cacheLoading="1",xl(n).then(l=>{e.isConnected&&(e.src=l)}).catch(l=>{console.warn("[media-cache] hydrate failed:",n,l)}).finally(()=>{e.isConnected&&delete e.dataset.cacheLoading})}})}function Qf(e){return!e||e<=0?"":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`}function Zf(e){const n=(e.name||e.url.split("?")[0]||"").trim(),s=n.lastIndexOf(".");if(s>=0&&s<n.length-1&&n.length-s<=10)return n.slice(s+1).toUpperCase();const l=(e.mimeType||"").toLowerCase();return l.includes("pdf")?"PDF":l.includes("json")?"JSON":l.includes("markdown")?"MD":l.includes("csv")?"CSV":l.startsWith("text/")?"TXT":e.kind==="document"?"DOC":"FILE"}function y$(e){if(e.textPreview)return!0;const n=(e.mimeType||"").toLowerCase();if(n.startsWith("text/")||n.includes("pdf")||n.includes("json")||n.includes("xml")||n.includes("yaml")||n.includes("csv"))return!0;const s=`${e.name||""} ${e.url.split(/[?#]/)[0]||""}`.toLowerCase();return/\.(txt|md|markdown|pdf|csv|tsv|json|xml|ya?ml|log|html?|py|rs|tsx?|jsx?|css|sql|sh|toml|ini|conf)$/.test(s)}async function Nb(e){return Promise.all(e.map(async n=>{const s=n.dataBase64??(n.textContent!=null?I$(n.textContent):"");let l=n.extractedText;if((n.mimeType.toLowerCase().includes("pdf")||n.name.toLowerCase().endsWith(".pdf"))&&!l&&s){const v=await b$(s);v.trim()&&(l=v,n.extractedText=v)}return{name:n.name,mimeType:n.mimeType,dataBase64:s,size:n.size,localPath:n.localPath,...l?{extractedText:l}:{}}}))}function Jf(e){const n=e.lastIndexOf(".");if(n<0)return null;const s=e.slice(n+1).trim().toLowerCase();return{png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",bmp:"image/bmp",svg:"image/svg+xml",avif:"image/avif",ico:"image/x-icon",heic:"image/heic",heif:"image/heif"}[s]??null}function $$(e,n){const s=n.trim().toLowerCase();if(s==="image/heic"||s==="image/heif"||s==="image/heic-sequence"||s==="image/heif-sequence")return!0;const l=e.trim().toLowerCase();return l.endsWith(".heic")||l.endsWith(".heif")}function w$(e){const n=e.lastIndexOf(".");return n>0?`${e.slice(0,n)}.jpg`:`${e||"image"}.jpg`}function k$(e,n){const s=e.trim().toLowerCase();return s==="image/heic"||s==="image/heif"?n==="macos"||n==="ios":s.startsWith("image/")}function x$(e){return new Promise(n=>{const s=URL.createObjectURL(e),l=new Image;l.onload=()=>{try{const c=l.naturalWidth||l.width,v=l.naturalHeight||l.height;if(!c||!v){URL.revokeObjectURL(s),n(null);return}const m=document.createElement("canvas");m.width=c,m.height=v;const f=m.getContext("2d");if(!f){URL.revokeObjectURL(s),n(null);return}f.drawImage(l,0,0,c,v);const $=m.toDataURL("image/jpeg",.92);if(URL.revokeObjectURL(s),!$.startsWith("data:image/jpeg;base64,")){n(null);return}const I=$.slice(23);n({dataUrl:$,base64:I,size:Math.floor(I.length*3/4)})}catch{URL.revokeObjectURL(s),n(null)}},l.onerror=()=>{URL.revokeObjectURL(s),n(null)},l.src=s})}function vi(e){return e?!!(e.files&&e.files.length>0||e.items&&Array.from(e.items).some(n=>n.kind==="file")||e.types&&Array.from(e.types).includes("Files")):!1}function Kr(e){var s,l;if(!e)return[];const n=[];if((s=e.items)!=null&&s.length){for(const c of Array.from(e.items))if(c.kind==="file"){const v=c.getAsFile();v&&(v.size>0||v.name.trim().length>0)&&n.push(v)}}if(n.length===0&&((l=e.files)!=null&&l.length))for(const c of Array.from(e.files))c&&(c.size>0||c.name.trim().length>0)&&n.push(c);return n.map((c,v)=>{const m=(c.name||"").trim(),f=m.includes(".")&&!m.endsWith("."),$=(c.type.split("/")[1]||"png").split(";")[0].trim().toLowerCase(),I=$==="jpeg"?"jpg":$||"png";if(m&&f)return c;const k=m?`${m}.${I}`:`screenshot-${Date.now()}-${v}.${I}`;return new File([c],k,{type:c.type||Jf(k)||"image/png"})})}function Rb(e,n){if(!e)return;let s=0;e.addEventListener("dragenter",l=>{vi(l.dataTransfer)&&(l.preventDefault(),s+=1,e.classList.add("chat-drop-active"))}),e.addEventListener("dragover",l=>{vi(l.dataTransfer)&&(l.preventDefault(),l.dataTransfer&&(l.dataTransfer.dropEffect="copy"),e.classList.add("chat-drop-active"))}),e.addEventListener("dragleave",l=>{e.classList.contains("chat-drop-active")&&(l.relatedTarget&&e.contains(l.relatedTarget)||(s=Math.max(0,s-1),s===0&&e.classList.remove("chat-drop-active")))}),e.addEventListener("drop",l=>{if(s=0,e.classList.remove("chat-drop-active"),!vi(l.dataTransfer))return;l.preventDefault(),l.stopPropagation();const c=Kr(l.dataTransfer);c.length>0&&n(c)})}let gi=null;function S$(e){return new Promise((n,s)=>{const l=new FileReader;l.onload=()=>{const c=typeof l.result=="string"?l.result:"",v=c.indexOf(",");n({dataUrl:c,base64:v>=0?c.slice(v+1):""})},l.onerror=()=>s(l.error??new Error("read_failed")),l.readAsDataURL(e)})}function I$(e){const n=new TextEncoder().encode(e);let s="";const l=32768;for(let c=0;c<n.length;c+=l)s+=String.fromCharCode(...n.subarray(c,c+l));return btoa(s)}function lo(e){if(!e)return;e.style.height="auto";const n=Math.min(Math.max(e.scrollHeight,36),132);e.style.height=`${n}px`}function Yf(e,n){return!e||e.length===0?"":`<div class="composer-attach-tray">${e.map((l,c)=>{if(l.previewDataUrl)return`
          <div class="composer-attach-img-card">
            <img
              class="composer-attach-img-thumb"
              src="${r(l.previewDataUrl)}"
              alt="${r(l.name)}"
              title="${r(l.name)}"
              data-media-preview-btn="1"
              data-media-kind="image"
              data-media-url="${r(l.previewDataUrl)}"
              data-media-mime="${r(l.mimeType)}"
              data-media-name="${r(l.name)}"
            />
            <button class="composer-attach-del" ${n}="${c}" type="button" aria-label="${o("移除附件")}">×</button>
          </div>
        `;const v=Zf({name:l.name,url:l.name,mimeType:l.mimeType,kind:l.isBinary?"file":"document"}),m=Qf(l.size),f=l.localPath&&!l.dataBase64?`${m?`${m} · `:""}${u("路径")}`:m;return`
        <div class="composer-attach-file-card" title="${r(l.localPath||l.name)}">
          <span class="composer-attach-file-ext">${r(v)}</span>
          <div class="composer-attach-file-meta">
            <span class="composer-attach-file-name">${r(l.name)}</span>
            ${f?`<span class="composer-attach-file-size">${r(f)}</span>`:""}
          </div>
          <button class="composer-attach-del" ${n}="${c}" type="button" aria-label="${o("移除附件")}">×</button>
        </div>
      `}).join("")}</div>`}function Mi(e){return!e||e.length===0?"":`<div class="group-msg-media">${e.map(s=>{var T;const l=((T=s.name)==null?void 0:T.trim())||u("附件"),c=r(l),v=r(s.url),m=s.localPath?r(s.localPath):"",f=s.mimeType?r(s.mimeType):"",$=s.textPreview?r(s.textPreview.slice(0,1500)):"",I=Qf(s.sizeBytes),k=s.localPath?Kt.get(s.localPath)??"":"",E=k||s.url,y=s.localPath||s.url,h=y?jf.get(y):void 0,w=h?` width="${h.width}" height="${h.height}" style="width:${h.width}px;height:${h.height}px"`:"";if(s.kind==="image"){const G=s.localPath?`<img class="group-media-img" ${E?`src="${r(E)}"`:""} data-cache-file="${m}" data-dim-key="${r(y)}"${w} alt="${r(s.name||u("生成图片"))}" />`:`<img class="group-media-img" src="${v}" data-dim-key="${r(y)}"${w} alt="${r(s.name||u("生成图片"))}" />`;return`
          <div class="group-media-thumb-wrap">
            <button
              class="group-media-img-btn"
              type="button"
              data-media-preview-btn="1"
              data-media-kind="image"
              data-media-url="${v}"
              data-media-cache="${m}"
              data-media-mime="${f}"
              data-media-name="${c}"
              title="${r(s.name||u("点击查看大图"))}"
            >${G}</button>
            ${s.localPath?`<div class="group-media-doc-ops"><button class="mini-link-btn" data-media-save-cache="${m}" data-media-save-name="${c}" type="button">${o("保存")}</button></div>`:""}
          </div>
        `}if(s.kind==="video")return`
          <div class="group-media-video-wrap">
            <video class="group-media-video" ${s.localPath?`${k?`src="${r(k)}" `:""}data-cache-file="${m}"`:`src="${v}"`} controls preload="metadata"></video>
            <div class="group-media-doc-ops">
              ${s.localPath?`<button class="mini-btn" data-media-save-cache="${m}" data-media-save-name="${c}" type="button">${o("保存到下载")}</button>`:""}
              ${!s.localPath&&jr(s.url)?`<a class="mini-btn" href="${v}" target="_blank" rel="noopener noreferrer">${o("打开链接")}</a>`:""}
            </div>
          </div>
        `;if(s.kind==="audio")return`
          <div class="group-media-audio-wrap">
            <audio class="group-media-audio" ${s.localPath?`${k?`src="${r(k)}" `:""}data-cache-file="${m}"`:`src="${v}"`} controls preload="metadata"></audio>
            ${s.localPath?`<button class="mini-btn" data-media-save-cache="${m}" data-media-save-name="${c}" type="button">${o("保存")}</button>`:""}
          </div>
        `;const D=Zf(s),C=y$(s),x=s.textPreview?s.textPreview.trim().slice(0,140):"",L=s.localPath&&s.url.startsWith("data:")?"":v;return`
        <div class="group-media-doc-card">
          <div class="group-media-doc-head">
            <span class="group-media-ext-badge">${r(D)}</span>
            <div class="group-media-doc-meta">
              <span class="group-media-doc-name" title="${c}">${c}</span>
              ${I?`<span class="group-media-doc-size">${r(I)}</span>`:""}
            </div>
          </div>
          ${x?`<div class="group-media-doc-snippet">${r(x)}</div>`:""}
          <div class="group-media-doc-ops">
            ${C?`<button class="mini-btn primary-text" type="button" data-media-preview-btn="1" data-media-kind="${r(s.kind==="document"?"document":"file")}" data-media-url="${L}" data-media-cache="${m}" data-media-mime="${f}" data-media-name="${c}" data-media-preview-text="${$}" data-media-size="${s.sizeBytes??""}">${o("预览")}</button>`:""}
            ${s.localPath?`<button class="mini-btn" type="button" data-media-save-cache="${m}" data-media-save-name="${c}">${o("保存")}</button>`:""}
            ${!s.localPath&&jr(s.url)?`<a class="mini-btn" href="${v}" target="_blank" rel="noopener noreferrer">${o("打开")}</a>`:""}
          </div>
        </div>
      `}).join("")}</div>`}let $t=!1,bi=null,Ub="all",Hb="all",ps=!1;const Xf="maam_unread_counts_v2";let za=A$();function A$(){try{localStorage.removeItem("maam_unread_counts_v1");const e=localStorage.getItem(Xf);if(e){const n=JSON.parse(e);if(n&&typeof n=="object"&&!Array.isArray(n)){const s={};for(const[l,c]of Object.entries(n))typeof c=="number"&&c>0&&(s[l]=Math.floor(c));return s}}}catch{}return{}}function Sl(){try{localStorage.setItem(Xf,JSON.stringify(za))}catch{}}function La(e){return`group:${e}`}function dt(e,n){return`acc:${e}:${n}`}function Pa(e){return za[e]??0}function C$(e){if(!e)return;const n=new Set(e.providers.filter(c=>c.enabled).map(c=>c.id)),s=new Set;for(const c of e.groupChats)s.add(La(c.id));for(const c of e.accounts)n.has(c.providerId)&&s.add(dt(c.providerId,c.uuid));for(const c of jo(e)){const v=c.kind==="openai_api"?"api":"cli";s.add(dt(v,c.id))}let l=!1;for(const c of Object.keys(za))s.has(c)||(delete za[c],l=!0);l&&Sl()}function Il(){C$(b);let e=0;for(const n of Object.values(za))e+=n;return e}function At(e){return za[e]?(delete za[e],Sl(),!0):!1}function Ob(e){za[e]=(za[e]??0)+1,Sl()}function wr(e){return e?qe==="groups"&&e.activeGroupId?At(La(e.activeGroupId)):qe==="provider"&&e.activeAccount?At(dt(e.activeAccount.providerId,e.activeAccount.uuid)):!1:!1}function On(e,n="wx-unread-badge"){return e<=0?"":`<span class="${n}">${e>99?"99+":e}</span>`}let ye=!1,fi="",Me="",qn=!1,la=!1,ni="",_n=!1,wo="",ln=!1,Ge=null,hi=null,ms=!1,Ts="",ha="sms",qs="";function vs(){ko(),Ge=null,Ts="",qs=""}function ko(){hi!==null&&(window.clearInterval(hi),hi=null),ms=!1}async function eh(e){ko(),Ge={uuid:e,token:"",qrDataUrl:"",status:"loading"},B();try{const n=await O("start_xiaodou_qr_login",{uuid:e});if((Ge==null?void 0:Ge.uuid)!==e)return;Ge={uuid:e,token:n.token,qrDataUrl:n.qrDataUrl,status:"new"},B()}catch(n){if((Ge==null?void 0:Ge.uuid)!==e)return;Ge={uuid:e,token:"",qrDataUrl:"",status:"error",message:String(n)},B()}}function E$(e){if(!!!(e&&e.providerId==="xiaodou"&&e.account&&e.account.authState!=="authenticated"&&ha==="qr")||!e){ko();return}const s=e.uuid;if(!Ge||Ge.uuid!==s){eh(s);return}if(Ge.status!=="new"&&Ge.status!=="scanned"){ko();return}hi===null&&(hi=window.setInterval(async()=>{if(ms||!Ge||Ge.uuid!==s||!Ge.token||Ge.status!=="new"&&Ge.status!=="scanned")return;ms=!0;const l=Ge.token;try{const c=await O("poll_xiaodou_qr_login",{uuid:s,token:l});if(!Ge||Ge.uuid!==s||Ge.token!==l)return;if(c.status==="confirmed"){vs(),Me="",c.snapshot&&(b=c.snapshot),B();return}const v=Ge.status!==c.status||(Ge.message??"")!==(c.message??"");Ge.status=c.status,c.message!==void 0&&(Ge.message=c.message??void 0),(c.status==="expired"||c.status==="refused"||c.status==="error")&&ko(),v&&B()}catch(c){ko(),Ge&&Ge.uuid===s&&(Ge.status="error",Ge.message=String(c),B())}finally{ms=!1}},2e3))}let yi=!1,_s="",wa=!1,vn="",pa=!1,Va="",xo=!1;const Ra={},tn={},P$={muse:{src:"/logos/muse.png",fullBleed:!0},hark:{src:"/logos/hark.svg",fullBleed:!1,monoDark:!0},cue:{src:"/logos/cue.png",fullBleed:!0},xiaodou:{src:"/logos/xiaodou.png",fullBleed:!0},dot:{src:"/logos/dot.png",fullBleed:!1},gemini:{src:"/logos/gemini.svg",fullBleed:!0}},th=new Set(["grok","instinct","gemini"]);function kt(e){return e?!e.enabled||!e.isCustom&&th.has(e.id):!1}function Ti(e,n){if(!e)return!1;const s=n==null?void 0:n.providers.find(l=>l.id===e);return s?kt(s):th.has(e)}const ah=[{name:"极致简洁中文",description:"约束各成员直接给结论和关键点，禁止寒暄和铺垫。",content:"Reply in English; lead straight with the conclusion, key reasons and an actionable plan. No pleasantries, no warm-up."},{name:"架构与风险评审",description:"从稳定性、边界情况、安全性和性能四个维度输出意见。",content:"When reviewing a technical design, check edge cases, concurrency, permission safety and resource usage first, and state the trade-offs and risks clearly."},{name:"交叉事实核查",description:"要求先指出前序发言或前提中的漏洞，再补充新结论。",content:"If the shared context or an earlier member's message contains contradictions, flawed assumptions or omissions, point those out and correct them first, then add your own conclusion."}],Wi="00000000-0000-4000-8000-000000000b01",Ka="00000000-0000-4000-8000-000000000b02",nh=[{presetId:"magpie",label:"Magpie 本地",name:"内置大脑",baseUrl:"http://127.0.0.1:3425/v1",model:"claude-sonnet-4",supportsVision:!0},{presetId:"openai",label:"OpenAI",name:"内置大脑",baseUrl:"https://api.openai.com/v1",model:"gpt-4o",supportsVision:!0},{presetId:"openrouter",label:"OpenRouter",name:"内置大脑",baseUrl:"https://openrouter.ai/api/v1",model:"anthropic/claude-sonnet-4",supportsVision:!0},{presetId:"gemini",label:"Gemini 兼容",name:"内置大脑",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-2.5-pro",supportsVision:!0},{presetId:"deepseek",label:"DeepSeek",name:"内置大脑",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat",supportsVision:!1},{presetId:"ollama",label:"Ollama 本地",name:"内置大脑",baseUrl:"http://127.0.0.1:11434/v1",model:"qwen2.5vl:7b",supportsVision:!0}],oh=[{presetId:"openai",label:"OpenAI",kind:"openai_api",name:"GPT-4o",baseUrl:"https://api.openai.com/v1",model:"gpt-4o",command:"",args:"",supportsVision:!0},{presetId:"deepseek",label:"DeepSeek",kind:"openai_api",name:"DeepSeek",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat",command:"",args:"",supportsVision:!1},{presetId:"openrouter",label:"OpenRouter",kind:"openai_api",name:"OpenRouter-Claude",baseUrl:"https://openrouter.ai/api/v1",model:"anthropic/claude-sonnet-4",command:"",args:"",supportsVision:!0},{presetId:"gemini",label:"Gemini 兼容",kind:"openai_api",name:"Gemini-2.5-Pro",baseUrl:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-2.5-pro",command:"",args:"",supportsVision:!0},{presetId:"ollama",label:"Ollama 本地",kind:"openai_api",name:"Ollama-Qwen",baseUrl:"http://127.0.0.1:11434/v1",model:"qwen2.5vl:7b",command:"",args:"",supportsVision:!0},{presetId:"claude_cli",label:"Claude CLI",kind:"local_cli",name:"Claude-Code",baseUrl:"",model:"",command:"claude",args:"-p",supportsVision:!1},{presetId:"codex_cli",label:"Codex CLI",kind:"local_cli",name:"Codex-CLI",baseUrl:"",model:"",command:"codex",args:"exec {prompt}",supportsVision:!1}],Ro='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>',qi='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',fn='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',Al='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',ih='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',tr='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',sh='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',rh='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="6.34" y1="17.66" x2="4.93" y2="19.07"/><line x1="19.07" y1="4.93" x2="17.66" y2="6.34"/></svg>',lh='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',dh='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',Cl='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M6 12h12"/><path d="M10 18h4"/></svg>',Qa='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.5" r="3"/><path d="M6.8 20v-1.6A4.6 4.6 0 0 1 11.4 13.8h1.2a4.6 4.6 0 0 1 4.6 4.6V20"/><circle cx="5.2" cy="10" r="2.2"/><path d="M2 19.5v-.9a3.2 3.2 0 0 1 2.7-3.15"/><circle cx="18.8" cy="10" r="2.2"/><path d="M22 19.5v-.9a3.2 3.2 0 0 0-2.7-3.15"/></svg>',Bs='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="12" x2="12" y1="7" y2="13"/><line x1="15" x2="9" y1="10" y2="10"/></svg>',El='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',D$='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" x2="17" y1="12" y2="12"/></svg>',Gb='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',Wb='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4Z"/><path d="M20 17h-4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4Z"/></svg>',hn='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',L$='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',M$='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',Pl='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>',Zt='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',gs='<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="3.5" r="1.3"/><circle cx="10.5" cy="3.5" r="1.3"/><circle cx="5.5" cy="8" r="1.3"/><circle cx="10.5" cy="8" r="1.3"/><circle cx="5.5" cy="12.5" r="1.3"/><circle cx="10.5" cy="12.5" r="1.3"/></svg>',T$='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',zr='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',q$='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/><polyline points="14 9 11 12 14 15"/></svg>',ch='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="15" y1="3" x2="15" y2="21"/><polyline points="11 9 8 12 11 15"/></svg>',_$='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="15" y1="3" x2="15" y2="21"/><polyline points="10 9 13 12 10 15"/></svg>',kr='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',xr='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',Dl='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v7h-6"/></svg>',Ll='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.2-8.5C1 9.1 2.7 5 6.5 5c2.2 0 4 1.2 5.5 3 1.5-1.8 3.3-3 5.5-3C21.3 5 23 9.1 21.2 12.5 19 16.5 12 21 12 21z"/></svg>',B$='<svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.4"><line x1="2" y1="6" x2="10" y2="6"/></svg>',N$='<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2.5" y="2.5" width="7" height="7" rx="0.8"/></svg>',bs='<svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>',R$='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',Ml='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',U$='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',uh='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>',_i='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="15" y2="7"/></svg>',ph=[{name:"ChatGPT",shortName:"GPT",entryUrl:"https://chatgpt.com/",allowedHosts:"auth.openai.com, openai.com"},{name:"Claude",shortName:"Claude",entryUrl:"https://claude.ai/",allowedHosts:"accounts.google.com"},{name:"Gemini",shortName:"Gemini",entryUrl:"https://gemini.google.com/",allowedHosts:"accounts.google.com"},{name:"DeepSeek",shortName:"DS",entryUrl:"https://chat.deepseek.com/",allowedHosts:""},{name:"Manus",shortName:"Manus",entryUrl:"https://manus.im/",allowedHosts:"manus.im, accounts.google.com"},{name:"Perplexity",shortName:"Pplx",entryUrl:"https://www.perplexity.ai/",allowedHosts:"perplexity.ai, accounts.google.com"},{name:"Kimi",shortName:"Kimi",entryUrl:"https://kimi.moonshot.cn/",allowedHosts:"kimi.com"},{name:"Grok",shortName:"Grok",entryUrl:"https://grok.com/",allowedHosts:"x.ai, accounts.x.ai"},{name:"Copilot",shortName:"Cpt",entryUrl:"https://copilot.microsoft.com/",allowedHosts:"login.live.com, login.microsoftonline.com"},{name:"Mistral",shortName:"Mist",entryUrl:"https://chat.mistral.ai/",allowedHosts:"auth.mistral.ai"},{name:"Qwen",shortName:"Qwen",entryUrl:"https://chat.qwen.ai/",allowedHosts:""},{name:"Poe",shortName:"Poe",entryUrl:"https://poe.com/",allowedHosts:"accounts.poe.com"}];function mh(e){const n=["#25ebca","#3aedcf","#059669","#d97706","#db2777","#08b296"];let s=0;for(let l=0;l<e.length;l+=1)s=s*31+e.charCodeAt(l)>>>0;return n[s%n.length]}function Ko(e,n,s){const l=e.accounts.filter(c=>{if(c.providerId!==n||s&&c.uuid===s||c.authState!=="authenticated"||_t(e,c))return!1;const v=Gt(e,c);return!(v.state==="limited"||v.state==="offline")});return l.length===0?null:(l.sort((c,v)=>{const m=typeof c.quotaPercent=="number"?Math.max(0,100-c.quotaPercent):50;return(typeof v.quotaPercent=="number"?Math.max(0,100-v.quotaPercent):50)-m}),l[0])}function Sr(e,n){const s=e.replace(/\s+/g," ").trim(),l=s.toLowerCase().indexOf(n);if(l<0)return s.slice(0,72);const c=Math.max(0,l-18),v=Math.min(s.length,l+n.length+46);return`${c>0?"…":""}${s.slice(c,v)}${v<s.length?"…":""}`}function vh(e,n,s=24){const l=n.trim().toLowerCase();if(!l)return[];const c=[],v=new Map(e.providers.map($=>[$.id,$])),m=new Map(e.accounts.map($=>[`${$.providerId}:${$.uuid}`,$])),f=new Map((e.externalAgents??[]).map($=>[$.id,$]));for(const $ of e.groupChats)for(let I=$.messages.length-1;I>=0;I-=1){const k=$.messages[I];!k.content||!k.content.toLowerCase().includes(l)||c.push({kind:"group",groupId:$.id,msgId:k.id,title:$.name,badge:k.senderName||(k.role==="user"?u("我"):u("群聊")),snippet:Sr(k.content,l),createdAtMs:k.createdAtMs})}for(const $ of e.cueDirectChats??[]){const I=$.providerId??"cue",k=m.get(`${I}:${$.accountUuid}`),E=f.get($.accountUuid),y=v.get(I),h=(k==null?void 0:k.alias)||(E==null?void 0:E.name)||$.accountUuid,w=(y==null?void 0:y.shortName)||I;for(let D=$.messages.length-1;D>=0;D-=1){const C=$.messages[D];!C.content||!C.content.toLowerCase().includes(l)||c.push({kind:"direct",providerId:I,accountUuid:$.accountUuid,topicId:null,msgId:C.id,title:h,badge:w,snippet:Sr(C.content,l),createdAtMs:C.createdAtMs})}for(const D of $.archivedTopics??[])for(let C=D.messages.length-1;C>=0;C-=1){const x=D.messages[C];!x.content||!x.content.toLowerCase().includes(l)||c.push({kind:"direct",providerId:I,accountUuid:$.accountUuid,topicId:D.id,msgId:x.id,title:`${h} · ${D.title}`,badge:w,snippet:Sr(x.content,l),createdAtMs:x.createdAtMs})}}return c.sort(($,I)=>I.createdAtMs-$.createdAtMs),c.slice(0,s)}function Ns(e){const n=new Map(e.providers.filter(l=>l.enabled).map(l=>[l.id,l])),s=[];for(const l of e.accounts){const c=n.get(l.providerId);if(!c)continue;const v=_t(e,l),m=Gt(e,l),f=Wa(l);if(c.isCustom){v&&s.push({acc:l,providerName:Fe(c),issueType:"error",issueText:oe(v),replacement:Ko(e,l.providerId,l.uuid)});continue}l.authState==="logged_out"?s.push({acc:l,providerName:Fe(c),issueType:"logged_out",issueText:u("登录已失效"),replacement:Ko(e,l.providerId,l.uuid)}):v?s.push({acc:l,providerName:Fe(c),issueType:"error",issueText:oe(v),replacement:Ko(e,l.providerId,l.uuid)}):m.state==="limited"?s.push({acc:l,providerName:Fe(c),issueType:"limited",issueText:u("额度耗尽{0}",m.resetText?` (${m.resetText})`:""),replacement:Ko(e,l.providerId,l.uuid)}):f&&(f.tone==="expired"||f.tone==="critical")&&s.push({acc:l,providerName:Fe(c),issueType:f.tone==="expired"?"cookie_expired":"cookie_expiring",issueText:f.shortText,replacement:Ko(e,l.providerId,l.uuid)})}return s}const Gn=new Set,Tl="maam_theme_mode",gh=window.matchMedia("(prefers-color-scheme: dark)");let xt=H$(),Ir=Promise.resolve();function bh(){const e=Bo();return document.title="Zenari",Ir=Ir.then(()=>O("set_app_language",{language:e})).catch(()=>{}),Ir}function H$(){try{const e=localStorage.getItem(Tl);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function O$(){return xt==="system"?gh.matches?"dark":"light":xt}function Fi(){const e=O$();document.documentElement.dataset.theme=e,O("set_app_theme",{mode:xt,effectiveDark:e==="dark"}).catch(()=>{})}function G$(e){return u(e==="dark"?"深色":e==="light"?"浅色":"跟随")}function W$(e){return e==="dark"?sh:e==="light"?rh:lh}function Fb(){xt=xt==="system"?"light":xt==="light"?"dark":"system";try{localStorage.setItem(Tl,xt)}catch{}Fi(),B()}Fi();const fh="maam_appearance_v1",F$=[{label:"紫罗兰",color:"#28d9bb"},{label:"科技蓝",color:"#25ebca"},{label:"青碧",color:"#08b296"},{label:"翠绿",color:"#10b981"},{label:"暖橙",color:"#f97316"},{label:"霓虹粉",color:"#ec4899"},{label:"极简灰",color:"#648b84"}],ts={accent:"#25ebca",density:"comfortable",glassBlurPx:28,reduceMotion:!1,performanceMode:!1};function j$(){try{const e=localStorage.getItem(fh);if(!e)return{...ts};const n=JSON.parse(e),s=typeof n.accent=="string"&&/^#[0-9a-fA-F]{6}$/.test(n.accent.trim())?n.accent.trim():ts.accent,l=n.density==="compact"?"compact":"comfortable",c=Number.isFinite(Number(n.glassBlurPx))?Math.max(0,Math.min(60,Math.round(Number(n.glassBlurPx)))):ts.glassBlurPx;return{accent:s,density:l,glassBlurPx:c,reduceMotion:!!n.reduceMotion,performanceMode:!!n.performanceMode}}catch{return{...ts}}}let ct=j$();function V$(e,n=.14){const s=e.replace("#","");if(s.length!==6)return e;const l=Math.max(0,Math.round(parseInt(s.slice(0,2),16)*(1-n))),c=Math.max(0,Math.round(parseInt(s.slice(2,4),16)*(1-n))),v=Math.max(0,Math.round(parseInt(s.slice(4,6),16)*(1-n)));return`#${[l,c,v].map(m=>m.toString(16).padStart(2,"0")).join("")}`}function K$(e,n){const s=e.replace("#","");if(s.length!==6)return`rgba(37, 235, 202, ${n})`;const l=parseInt(s.slice(0,2),16),c=parseInt(s.slice(2,4),16),v=parseInt(s.slice(4,6),16);return`rgba(${l}, ${c}, ${v}, ${n})`}function ql(){const e=document.documentElement;e.style.setProperty("--primary",ct.accent),e.style.setProperty("--primary-hover",V$(ct.accent,.14)),e.style.setProperty("--primary-soft",K$(ct.accent,.14)),e.style.setProperty("--accent",ct.accent),e.style.setProperty("--glass-blur",`${ct.glassBlurPx}px`),e.dataset.density=ct.density,e.dataset.reduceMotion=ct.reduceMotion?"true":"false",e.dataset.perfMode=ct.performanceMode?"true":"false"}function co(e,n=!0){ct={...ct,...e,glassBlurPx:Math.max(0,Math.min(60,Math.round(Number(e.glassBlurPx??ct.glassBlurPx))))};try{localStorage.setItem(fh,JSON.stringify(ct))}catch{}ql(),n&&b&&B()}ql();gh.addEventListener("change",()=>{xt==="system"&&(Fi(),b&&B())});const Co=new Set;let Bi=0,b=null;function hh(e){return!(b&&typeof b.stateVersion=="number"&&typeof e.stateVersion=="number"&&e.stateVersion<b.stateVersion)}function ka(e){return hh(e)?(b=e,!0):!1}let We=null,Eo=!1,St=0,$i=null;function yh(e,n){const s=(e||"").trim().replace(/\/+$/,"").toLowerCase(),l=(n||"").trim().replace(/\/+$/,"").toLowerCase();return!!(s&&l&&s===l)}function jb(e){var c,v,m;const n=e.cloudAccount;if(!(n!=null&&n.loggedIn)||!n.isOfficial)return!1;const s=e.settings.webdav;return!s||!((c=s.url)!=null&&c.trim())||s.provider==="self_hosted"&&yh(s.url,n.serverUrl)?!0:!!!((v=s.authToken)!=null&&v.trim()||(m=s.password)!=null&&m.trim()||s.autoSyncEnabled)}async function Dn(e=!1){try{const s=await O(e?"plugin:pro|sync_pro_license_from_account":"plugin:pro|get_pro_license_status");return Eo=!0,We=s,s}catch(n){const s=String(n||"");return e&&Eo?We:(!s.includes("plugin:pro")&&!s.includes("not found")&&!s.includes("unknown")&&(Eo=!0),null)}}function ar(e){var c;const n=e.cloudAccount,s=!!(n!=null&&n.loggedIn)&&((c=n==null?void 0:n.plan)==null?void 0:c.toLowerCase())==="pro"&&(!n.planExpiresAtMs||n.planExpiresAtMs>Date.now()),l=!!((We==null?void 0:We.mode)==="licensed"&&(We!=null&&We.active));return s||l}function Qr(e){return!!(We!=null&&We.enforced||(We==null?void 0:We.mode)==="locked"||ar(e))}function $h(e){if(!e||e<=0)return"";try{const n=new Date(e);return Number.isNaN(n.getTime())?"":n.toLocaleDateString()}catch{return""}}function z$(e){const n=(e||"").trim().toLowerCase();return n==="macos"?"macOS":n==="windows"?"Windows":n==="android"?"Android":n==="ios"?"iOS":n==="linux"?"Linux":e||"-"}function Q$(e){if(!e||e<=0)return"";const n=Math.max(0,Date.now()-e);return n<6e4?u("刚刚"):n<36e5?u("{0} 分钟前",Math.floor(n/6e4)):n<864e5?u("{0} 小时前",Math.floor(n/36e5)):u("{0} 天前",Math.floor(n/864e5))}function as(){$i!==null&&(window.clearTimeout($i),$i=null)}let a={kind:"none"},Zr=[],xa=null,Sa=!1,qe="provider",jt=!1,lt="home",sa=!1,Wn="",Aa="",ja=!1;const wh="maam.mobile.collapsedGroups",kh="maam.desktop.collapsedGroups",xh="maam.desktop.pinnedIds",Sh="maam.desktop.chatSortMode",Ih="maam.desktop.chatOrder",Ah="maam.chat.lastTouchMs",Ch="maam_desktop_sidebar_layout_v1",Eh="maam_desktop_split_social_v1",Ph="maam_desktop_split_view_mode_v1",Dh="maam_desktop_split_width_v1",Lh="maam_desktop_split_social_list_v1",Mh="maam_desktop_social_switch_mode_v1",Th="maam_desktop_social_enabled_v1",oi="maam_sync_include_proxy",Jr="maam_sync_include_full_config_v1",Yr=60,qh=52,_h=124,Z$=36,Xr=268,Bh=180,Nh=400,J$=130,el=[{id:"crystal",label:"清脆琉璃",src:"/sounds/crystal.mp3"},{id:"pop",label:"轻快气泡",src:"/sounds/pop.mp3"},{id:"marimba",label:"温暖木琴",src:"/sounds/marimba.mp3"},{id:"piano",label:"柔和钢琴",src:"/sounds/piano.mp3"}];function Rs(e){const n=(e||"").trim().toLowerCase();return el.find(s=>s.id===n)??el[0]}let uo=null,zo=null,Qo=null,Vb=0;function So(){try{const e=window.AudioContext||window.webkitAudioContext;return e?((!uo||uo.state==="closed")&&(uo=new e),uo.state==="suspended"&&uo.resume().catch(()=>{}),uo):null}catch{return null}}async function Y$(e){const n=So();if(!n||e<=0)return;if(n.state==="suspended")try{await n.resume()}catch{}const s=n.currentTime,l=n.createGain();l.gain.setValueAtTime(1,s);const c=n.createDynamicsCompressor();c.threshold.setValueAtTime(-12,s),c.knee.setValueAtTime(12,s),c.ratio.setValueAtTime(6,s),l.connect(c),c.connect(n.destination);const v=(m,f,$,I,k)=>{const E=n.createOscillator(),y=n.createOscillator(),h=n.createGain(),w=n.createGain();E.type="triangle",E.frequency.setValueAtTime(m,s+f),y.type="sine",y.frequency.setValueAtTime(m*2,s+f),h.gain.setValueAtTime(1e-4,s+f),h.gain.exponentialRampToValueAtTime(Math.max(.001,I),s+f+.014),h.gain.exponentialRampToValueAtTime(1e-4,s+f+$),w.gain.setValueAtTime(1e-4,s+f),w.gain.exponentialRampToValueAtTime(Math.max(.001,k),s+f+.012),w.gain.exponentialRampToValueAtTime(1e-4,s+f+$*.85),E.connect(h),y.connect(w),h.connect(l),w.connect(l),E.start(s+f),y.start(s+f),E.stop(s+f+$+.03),y.stop(s+f+$+.03)};v(880,0,.18,.58*e,.24*e),v(1318.51,.11,.28,.62*e,.24*e)}function ii(e=!1,n){var $,I,k;const s=Date.now();if(!e&&s-Vb<1200)return;Vb=s;const l=(n==null?void 0:n.volume)??(($=b==null?void 0:b.settings)==null?void 0:$.replySoundVolume)??85,c=Math.max(0,Math.min(100,l))/100;if(c<=0)return;const v=n&&"customDataUrl"in n?n.customDataUrl??null:((I=b==null?void 0:b.settings)==null?void 0:I.replySoundCustomDataUrl)??null,m=Rs(n&&"preset"in n?n.preset:(k=b==null?void 0:b.settings)==null?void 0:k.replySoundPreset),f=v&&v.startsWith("data:audio/")?v:m.src;(async()=>{try{Qo!==null&&(clearTimeout(Qo),Qo=null),zo&&(zo.pause(),zo.currentTime=0);const E=new Audio(f);E.volume=c,zo=E,Qo=window.setTimeout(()=>{zo===E&&(E.pause(),E.currentTime=0),Qo=null},4e3),await E.play();return}catch{}try{const E=So();if(E){E.state==="suspended"&&await E.resume();const h=await(await fetch(f)).arrayBuffer(),w=await E.decodeAudioData(h),D=E.createBufferSource();D.buffer=w;const C=E.createGain();C.gain.value=c,D.connect(C),C.connect(E.destination),D.start(0,0,Math.min(4,w.duration||4));return}}catch{}await Y$(c)})()}function X$(){const e={railVisible:!0,listVisible:!0,railWidth:Yr,listWidth:Xr};try{const n=localStorage.getItem(Ch);if(!n)return e;const s=JSON.parse(n);return{railVisible:typeof s.railVisible=="boolean"?s.railVisible:!0,listVisible:typeof s.listVisible=="boolean"?s.listVisible:!0,railWidth:typeof s.railWidth=="number"&&Number.isFinite(s.railWidth)?Math.max(qh,Math.min(_h,Math.round(s.railWidth))):Yr,listWidth:typeof s.listWidth=="number"&&Number.isFinite(s.listWidth)?Math.max(Bh,Math.min(Nh,Math.round(s.listWidth))):Xr}}catch{return e}}let ze=X$(),Zo=null,po=null,Ba=null,Ar=null,gt="";function ew(){if(typeof ResizeObserver>"u"||!b||le(b.platform))return;const e=document.querySelector(".wx-workspace-body > .wx-stage")??document.querySelector(".glass-split-stage > .wx-stage")??document.querySelector(".wx-stage");if(!e){Ba==null||Ba.disconnect(),Ar=null;return}Ar===e&&Ba||(Ba==null||Ba.disconnect(),Ba=new ResizeObserver(()=>{st(!1)}),Ba.observe(e),Ar=e)}function ns(){try{localStorage.setItem(Ch,JSON.stringify(ze))}catch{}}function _l(){return ze.railVisible?62:0}function Rh(){const e=ze.listVisible?ze.listWidth:0;if(e<=0)return 0;const n=window.innerWidth;if(Number.isFinite(n)&&n>320){const s=_l(),l=Math.max(0,Math.floor(n-s-260));return Math.min(e,l)}return e}function Us(){return _l()+Rh()}const Uh=70,Hh=150,tl=5,tw=[80,90,100,110,125];function ma(e){const n=Number(e);return Number.isFinite(n)?Math.max(Uh,Math.min(Hh,Math.round(n))):100}function fs(e){if((b==null?void 0:b.platform)!=="android")return;const n=Math.max(75,Math.min(140,ma(e)));document.documentElement.style.zoom=n===100?"":String(n/100)}function Oh(){!b||le(b.platform)||(gt="",requestAnimationFrame(()=>{st(!0)}),window.setTimeout(()=>{gt="",st(!0)},80))}async function wi(e,n){const s=ma(e);fs(s);try{const l=await O("set_ui_zoom",{zoomPercent:s,persist:n});n&&(b=l,Xe(l),a.kind==="settings"&&(a.uiZoomPercent=s),B())}catch{}Oh()}function st(e=!1){if(!b||le(b.platform))return;const n=()=>{if(po=null,!b||le(b.platform))return;const s=document.querySelector(".wx-workspace-body > .wx-stage")??document.querySelector(".glass-split-stage > .wx-stage")??document.querySelector(".wx-stage"),l=(s==null?void 0:s.querySelector(".wx-stage-header"))??document.querySelector(".wx-stage-header")??document.querySelector(".glass-topbar"),c=s?s.getBoundingClientRect():null,v=Number.isFinite(window.innerWidth)?window.innerWidth:0,m=Number.isFinite(window.innerHeight)?window.innerHeight:0,f=c?c.left+1:Us(),$=l?l.getBoundingClientRect().bottom:52,I=c&&v>0?v-c.right+1:15,k=c&&m>0?m-c.bottom+1:15,E=Number.isFinite(f)?Math.max(0,f):Us(),y=Number.isFinite($)&&$>0?$:52,h=Number.isFinite(I)?Math.max(0,I):15,w=Number.isFinite(k)?Math.max(0,k):15,D=`${E.toFixed(1)}|${y.toFixed(1)}|${h.toFixed(1)}|${w.toFixed(1)}|${v.toFixed(1)}|${m.toFixed(1)}`;gt!==D&&(gt=D,O("set_desktop_left_pane_width",{width:E,topOffset:y,rightInset:h,bottomInset:w,viewportWidth:v>0?v:void 0,viewportHeight:m>0?m:void 0}).catch(()=>{}))};if(e){po!==null&&(cancelAnimationFrame(po),po=null),n();return}po===null&&(po=requestAnimationFrame(n))}function Io(e=!1){const n=document.querySelector(".desktop-shell.wx-desktop");if(!n)return;Zo!==null&&(clearTimeout(Zo),Zo=null),e?(n.classList.add("wx-layout-animating"),Zo=window.setTimeout(()=>{n.classList.remove("wx-layout-animating"),Zo=null,gt="",st(!0)},180)):n.classList.remove("wx-layout-animating");const s=_l(),l=Rh(),v=(b==null?void 0:b.platform)==="macos"?92:14,m=10,f=14;n.style.setProperty("--wx-rail-w",`${s}px`),n.style.setProperty("--wx-list-w",`${l}px`),n.style.setProperty("--wx-topbar-pl",`${v}px`),n.style.setProperty("--wx-list-search-pl",`${m}px`),n.style.setProperty("--wx-stage-header-pl",`${f}px`);const $=n.querySelector(".wx-left-rail");$&&($.classList.toggle("is-collapsed",!ze.railVisible),$.classList.toggle("is-compact",s>0&&s<=58),$.classList.toggle("is-wide",s>=95));const I=n.querySelector("#wx-rail-resizer");I&&(I.style.display=ze.railVisible?"":"none");const k=n.querySelector(".wx-middle-col");k&&(k.classList.toggle("is-collapsed",!ze.listVisible),k.classList.toggle("is-narrow",l>0&&l<215));const E=n.querySelector("#wx-list-resizer");E&&(E.style.display=ze.listVisible?"":"none"),n.querySelectorAll("[data-toggle-desktop-pane='rail']").forEach(y=>{y.classList.toggle("active",ze.railVisible)}),n.querySelectorAll("[data-toggle-desktop-pane='list']").forEach(y=>{const h=ze.listVisible,w=u(h?"收起左侧列表":"展开左侧列表");y.classList.toggle("active",h),y.setAttribute("aria-expanded",String(h)),y.setAttribute("aria-label",w),y.title=w}),ew()}function Bl(e){try{const n=localStorage.getItem(e);if(!n)return[];const s=JSON.parse(n);return Array.isArray(s)?s.filter(l=>typeof l=="string"):[]}catch{return[]}}function Nl(e,n){try{localStorage.setItem(e,JSON.stringify([...n]))}catch{}}const Gh="maam_chat_platform_filter_v1",Wh="maam_chat_filter_prefs_v1";let Fn=(()=>{try{return localStorage.getItem(Gh)||"all"}catch{return"all"}})(),Jn=(()=>{try{const e=localStorage.getItem(Wh);if(!e)return{order:[],hidden:[]};const n=JSON.parse(e);return{order:Array.isArray(n==null?void 0:n.order)?n.order.filter(s=>typeof s=="string"&&s!=="all"):[],hidden:Array.isArray(n==null?void 0:n.hidden)?n.hidden.filter(s=>typeof s=="string"&&s!=="all"):[]}}catch{return{order:[],hidden:[]}}})(),Rl=0;function aw(e){Jn={order:e.order.filter(n=>n!=="all"),hidden:e.hidden.filter(n=>n!=="all")};try{localStorage.setItem(Wh,JSON.stringify(Jn))}catch{}}function Kb(e){Fn=e;try{localStorage.setItem(Gh,e)}catch{}}const jn=new Set(Bl(wh));let De="hub",da="",yt=!1,Vn=!1,ft=(()=>{try{const e=localStorage.getItem(Ph);return e==="both"||e==="left"||e==="right"?e:localStorage.getItem(Eh)==="0"?"left":"both"}catch{return"both"}})(),Po=(()=>{try{const e=Number(localStorage.getItem(Dh));return Number.isFinite(e)?Math.max(320,Math.min(960,Math.round(e))):460}catch{return 460}})(),Hs=(()=>{try{const e=localStorage.getItem(Lh);if(e==="1")return!0;if(e==="0")return!1}catch{}return typeof window<"u"?window.innerWidth>=1120:!0})(),ki="",Uo=(()=>{try{return localStorage.getItem(Th)==="1"}catch{return!1}})(),Yn=(()=>{try{return localStorage.getItem(Mh)==="rail"?"rail":"split"}catch{return"split"}})();function nw(e){var s;if(Uo===e)return;Uo=e;try{localStorage.setItem(Th,e?"1":"0")}catch{}const n=nr();e?Yn==="split"&&b&&xi()&&((s=n==null?void 0:n.onSplitActivate)==null||s.call(n,it(b))):n&&De===n.id&&wt("chats"),ca=0,gt="",nt(),B(),st(!0)}function zb(e){var s,l;if(Yn===e)return;Yn=e;try{localStorage.setItem(Mh,e)}catch{}const n=Za();e==="rail"?n&&De==="chats"&&ft==="right"&&(wt(n.id),b&&((s=n.onSelect)==null||s.call(n,it(b)))):(n&&De===n.id&&(wt("chats"),ft==="left"&&(ft="both",Do())),b&&n&&xi()&&((l=n.onSplitActivate)==null||l.call(n,it(b)))),ca=0,gt="",nt(),B(),st(!0)}function Do(){try{localStorage.setItem(Ph,ft),localStorage.setItem(Eh,ft==="left"?"0":"1"),localStorage.setItem(Dh,String(Po)),localStorage.setItem(Lh,Hs?"1":"0")}catch{}}function wt(e){var s,l;const n=De;De=e,n!==e&&b&&((l=(s=ta(n))==null?void 0:s.onDeselect)==null||l.call(s,it(b)))}function nr(){return hl().find(e=>typeof e.renderSplitStage=="function")}function Za(){return Uo?nr():void 0}function Fh(){if(Uo)return hl().find(e=>typeof e.renderRailItems=="function")}function wn(){return!b||le(b.platform)||Yn==="rail"||!Za()||De!=="chats"?!1:window.innerWidth>=880}function kn(){return!wn()||ft!=="right"}function Go(){return wn()&&ft!=="left"}function xi(){return Go()}function mo(e){var s;if(!b||le(b.platform))return;if(e!=="left"&&window.innerWidth<880){b={...b,notice:u("当前窗口较窄，请拉宽窗口后使用分屏")},B();return}const n=Za();De!=="chats"&&wt("chats"),ft=e,Do(),e!=="left"&&n&&((s=n.onSplitActivate)==null||s.call(n,it(b))),gt="",nt(),B(),st(!0)}function Xn(){if(!Go())return{effectiveListVisible:!1,rightExtra:76,maxAllowed:960,minPaneW:260,splitWidth:Po};const n=kn(),s=n?Us():0,l=n?280:0,c=window.innerWidth-s-l-76-230,v=Hs&&c>=260,m=76+(v?230:0),f=window.innerWidth-s-l-m,$=Math.max(220,Math.min(960,f)),I=Math.min(260,$),k=Math.max(I,Math.min(Po,$));return{effectiveListVisible:v,rightExtra:m,maxAllowed:$,minPaneW:I,splitWidth:k}}let Si=!1;const al={};let si="";function ow(){try{return localStorage.getItem(Sh)==="manual"?"manual":"recent"}catch{return"recent"}}function Qb(e){try{localStorage.setItem(Sh,e)}catch{}}function iw(){try{const e=localStorage.getItem(Ah),n=e?JSON.parse(e):{};if(!n||typeof n!="object"||Array.isArray(n))return{};const s={};for(const[l,c]of Object.entries(n))typeof c=="number"&&Number.isFinite(c)&&c>0&&(s[l]=c);return s}catch{return{}}}let ea=iw();function Cr(e,n=Date.now()){if(!e||!Number.isFinite(n)||n<=0||(ea[e]??0)>=n)return;ea[e]=n;const s=Object.entries(ea);s.length>200&&(s.sort((l,c)=>c[1]-l[1]),ea=Object.fromEntries(s.slice(0,200)));try{localStorage.setItem(Ah,JSON.stringify(ea))}catch{}}function Lo(e){if(!e||e.length===0)return 0;let n=0;for(const s of e)typeof s.createdAtMs=="number"&&s.createdAtMs>n&&(n=s.createdAtMs);return n}function sw(){try{const e=localStorage.getItem(Ih),n=e?JSON.parse(e):[];return Array.isArray(n)?n.filter(s=>typeof s=="string"):[]}catch{return[]}}function rw(e){try{localStorage.setItem(Ih,JSON.stringify(e))}catch{}}function lw(e){if(!e)return[];const n=[];for(const s of e.groupChats)n.push(`group:${s.id}`);for(const s of e.accounts)n.push(`acc:${s.providerId}:${s.uuid}`);for(const s of jo(e))n.push(`ext:${s.id}`);return n}function jh(e){const n=new Map;nl.forEach((l,c)=>n.set(l,c));const s=(l,c)=>{const v=n.get(l.id),m=n.get(c.id);return v!==void 0&&m!==void 0?v-m:v!==void 0?-1:m!==void 0?1:l.orderRank!==c.orderRank?l.orderRank-c.orderRank:0};e.sort((l,c)=>{if(l.pinned!==c.pinned)return l.pinned?-1:1;if(l.pinned)return s(l,c);if(qt==="recent"){if(l.activityMs!==c.activityMs)return c.activityMs-l.activityMs;const v=n.get(l.id),m=n.get(c.id);return v!==void 0&&m!==void 0?v-m:v!==void 0?-1:m!==void 0?1:l.timeMs!==c.timeMs?c.timeMs-l.timeMs:l.orderRank-c.orderRank}return s(l,c)})}function Zb(e,n){if(e.length===0||e.length!==n.length)return;const s=new Set(n),l=[...nl],c=b?lw(b):e;for(const f of c)l.includes(f)||l.push(f);for(const f of e)l.includes(f)||l.push(f);let v=0;const m=l.map(f=>s.has(f)?n[v++]:f);nl=m,rw(m)}const Bn=new Set(Bl(kh)),Ot=new Set(Bl(xh));let qt=ow(),nl=sw(),Sn=null,Er=!1,ca=0,Nn=0,Pr=0,Dr=0,os=0;function Os(e=".wx-left-rail.lg-dock-rail"){const n=e.includes("wx-split-right-rail"),s=document.querySelector(e);if(s&&s.clientHeight>120){const l=s.querySelector(".wx-rail-footer"),c=s.querySelector(".lg-dock-domain-stack, .lg-dock-domain-switch, .wx-rail-dock-toggle"),v=((l==null?void 0:l.offsetHeight)??(n?194:236))+(c?c.offsetHeight+8:0)+40,m=Math.max(96,s.clientHeight-v);return n?Dr=m:Pr=m,m}return n&&Dr>96?Dr:!n&&Pr>96?Pr:Math.max(96,window.innerHeight-(n?360:340))}let ol=!1;function Jb(e){return e.kind==="group"?La(e.groupId):dt(e.providerId,e.uuid)}function hs(e){if(!e||le(e.platform))return;const n=wn(),s=Fh();if(!n&&s&&De===s.id)return;const l=Il(),c=ao(e);for(const v of c){const m=document.querySelector(`.wx-desktop .wx-rail-btn[data-chat-filter="${CSS.escape(v.id)}"] .wx-rail-icon`);if(!m)continue;if(v.id==="all"){const I=m.querySelector(".wx-badge-dot");if(l>0){const k=l>99?"99+":String(l);if(I)I.textContent=k;else{const E=document.createElement("span");E.className="wx-badge-dot",E.textContent=k,m.appendChild(E)}}else I&&I.remove();continue}const f=m.querySelector(".lg-dock-dot.unread"),$=m.querySelector(".lg-dock-dot.alert");if(v.hasUnread){if($&&$.remove(),!f){const I=document.createElement("span");I.className="lg-dock-dot unread",I.setAttribute("aria-hidden","true"),m.appendChild(I)}}else if(f&&f.remove(),v.hasAlert&&!$){const I=document.createElement("span");I.className="lg-dock-dot alert",I.setAttribute("aria-hidden","true"),m.appendChild(I)}else!v.hasAlert&&$&&$.remove()}}function it(e){return{snapshot:e,activeTab:De,searchQuery:da,splitLeftVisible:kn(),splitRightVisible:Go(),hasOverlayModal:a.kind!=="none"||Ls(),ensureSplitRightVisible(){var n,s;wn()&&ft==="left"&&(ft="both",Do(),gt="",nt(),b&&((s=(n=Za())==null?void 0:n.onSplitActivate)==null||s.call(n,it(b))),st(!0))},setActiveTab(n){var s,l;wt(n),yt=!1,b&&((l=(s=ta(n))==null?void 0:s.onSelect)==null||l.call(s,it(b))),nt(),B()},rerender:B,syncOverlay:nt,async closeHostModal(){await ue({kind:"none"})},clearUnread(n){const s=At(Jb(n));return s&&hs(b),s},getUnreadCount(n){return Pa(Jb(n))},t:u,tHtml:o,escapeHtml:r,modalOverlayClass:tt,showToast(n){b&&(b={...b,notice:n},B())}}}function nt(){var n;if(!b||le(b.platform))return;const e=a.kind!=="none"||Ls()||De==="hub"||De==="broadcast"||De==="compare"||Pf()||Gy()||a$()||!!((n=ta(De))!=null&&n.hidesNativeWebview)||!kn();ol!==e&&(ol=e,O("set_modal_active",{active:e}).then(s=>{ka(s)}).catch(()=>{}))}function Gs(){if(!kn())return!1;const e=wn()?Go()?(()=>{const n=Xn();return n.splitWidth+22+n.rightExtra})():76:0;return Vn&&window.innerWidth-Us()-e>=605}async function ys(e){Vn=e;try{await O("set_desktop_drawer_open",{open:e})}catch{}B()}function dw(){Nl(wh,jn)}function Yt(e,n){var l;return(e==null?void 0:e.dataset.providerId)||((l=e==null?void 0:e.closest("[data-provider-id]"))==null?void 0:l.dataset.providerId)||n}let Vh=0,Ws=!1,il=!1,Fs=0,js=0,Vs=0,Yb="none",Ni={};const Kh=[".group-member-picker",".tpl-list",".ext-list",".pool-list",".dashboard-body",".note-preview-box",".group-knowledge-body",".settings-tab-body"];function tt(){return Ws?"inline-modal animate-in":"inline-modal"}const Ft={},Ga={},va={},Bt={},It={},Mo={};let En="all",Ii=!1,ri="",li="",$s="",ws="",Ai=null;const yn={},Rt=new Set;let zt=!1,Oa=!1,zh=0,Jo=!1,sl=!1;function an(e){return e.isComposing||Oa||e.keyCode===229||Date.now()-zh<120}let Ks=null;const Lr=new Set;let Dt=null,ks,xs=null,Ci,Ho=!1,Qh=null,In=null,An=null;function or(){Ci!==void 0&&(window.clearTimeout(Ci),Ci=void 0)}function Zh(){or(),Ho=!1,xs=null,b!=null&&b.notice&&(b={...b,notice:null},B()),O("dismiss_notice").catch(()=>{})}function vt(e){b&&(b={...b,notice:e},B())}function Jh(e){or();const s=/失败|错误|异常|拒绝|无法|失效|超时|failed|error|denied|invalid|expired|timeout|forbidden/i.test(e)?5e3:2800;Ci=window.setTimeout(()=>{var l;Ci=void 0,!Ho&&((l=b==null?void 0:b.notice)==null?void 0:l.trim())===e&&Zh()},s)}function Xb(e){var s;const n=((s=e.notice)==null?void 0:s.trim())||null;if(!n){or(),Ho=!1,xs=null;return}n!==xs&&(xs=n,Ho=!1,Jh(n))}function Mr(e){var c;const n=(c=e.notice)==null?void 0:c.trim();if(!n)return"";const s=oe(n);return`
    <div id="wx-top-toast" class="wx-top-toast ${/失败|错误|异常|拒绝|无法|失效|超时|failed|error|denied|invalid|expired|timeout|forbidden/i.test(n)?"is-error":"is-info"}" role="status" aria-live="polite">
      <span class="wx-top-toast-dot" aria-hidden="true"></span>
      <span class="wx-top-toast-text" title="${r(s)}">${r(s)}</span>
      <button id="dismiss-notice-btn" class="wx-top-toast-close" type="button" title="${o("关闭提示")}" aria-label="${o("关闭提示")}">×</button>
    </div>
  `}function zs(){ks!==void 0&&(window.clearTimeout(ks),ks=void 0)}function Yh(){zs(),!(!Dt||Dt.status==="started")&&(ks=window.setTimeout(()=>{Dt=null,B()},12e3))}const he={checking:!1,installing:!1,result:null,progress:null,error:null,outcomeStatus:null,outcomeMessage:null,lastCheckedAt:0,lastFailedAt:0},gn={};function cw(e){Ot.has(e)?Ot.delete(e):Ot.add(e),Nl(xh,Ot)}function uw(e){Bn.has(e)?Bn.delete(e):Bn.add(e),Nl(kh,Bn)}function dn(e){return e.startsWith("custom-")}function Gt(e,n){var v;const s=_t(e,n);if(dn(n.providerId))return s?{state:"offline",label:u("异常"),resetText:""}:{state:"online",label:u("已就绪"),resetText:""};if(n.authState==="logged_out"||s)return{state:"offline",label:u(s?"异常":"需重登"),resetText:""};const l=Ya(n),c=Vl(((v=n.quotaDetail)==null?void 0:v.planSubtext)??null);return l.status==="critical"?{state:"limited",label:l.label||u("已限额"),resetText:c}:l.status==="low"?{state:"low",label:l.label||u("偏低"),resetText:c}:n.authState==="authenticated"?{state:"online",label:u("在线可聊"),resetText:c}:{state:"unknown",label:u("待检测"),resetText:c}}function ir(e){const n=e.resetText?`${e.label} · ${e.resetText}`:e.label;return e.state==="limited"?`<span class="wx-presence-dot limited" title="${r(n)}">${o("限")}</span>`:e.state==="offline"?`<span class="wx-presence-dot offline" title="${r(n)}">!</span>`:e.state==="low"?`<span class="wx-presence-dot low" title="${r(n)}"></span>`:e.state==="online"?`<span class="wx-presence-dot online" title="${r(n)}"></span>`:`<span class="wx-presence-dot unknown" title="${r(n)}"></span>`}function ef(e){const n=Vl(e);return!n||!/(重置|有效|后|天|小时|分|秒|reset|expire|valid|\d)/i.test(n)?"":n.replace(/^约\s*/,"").trim()}function Ul(e,n,s){if(n.state==="offline")return null;const l=e.quotaDetail;if(!!!(l||e.quotaText&&e.quotaText.trim()||typeof e.quotaPercent=="number"))return null;const v=n.state==="limited"?"limited":s.status==="extra"?"extra":s.status==="low"||n.state==="low"?"low":"normal",m=ef((l==null?void 0:l.planSubtext)??null);if(v==="limited"){const k=s.label&&s.label!==u("用尽")?s.label:u("已限额");return{tone:"limited",barPct:100,wideText:k,narrowText:u("已限额"),resetText:m,title:[e.quotaText?oe(e.quotaText):k,l!=null&&l.planSubtext?oe(l.planSubtext):""].filter(Boolean).join(" · ")}}if(l){if(!!(l.extraLabel&&/月|周|monthly|weekly/i.test(l.extraLabel))){const h=typeof l.planUsedPercent=="number"?Math.max(0,Math.min(100,l.planUsedPercent)):null,w=typeof l.extraUsedPercent=="number"?Math.max(0,Math.min(100,l.extraUsedPercent)):null,D=/5小时|5h/i.test(l.planLabel)?"5h {0}%":"日 {0}%",C=/周|weekly/i.test(l.extraLabel||"")?"周 {0}%":"月 {0}%",x=[];h!==null&&x.push(u(D,h)),w!==null&&x.push(u(C,w));const L=oe(Ys(l.planValue).main||e.quotaText||""),T=x.length>0?x.join(" · "):L,G=h!==null?u(D,h):L;return{tone:v,barPct:h,wideText:T,narrowText:G,resetText:m,title:[e.quotaText?oe(e.quotaText):T,l.planSubtext?oe(l.planSubtext):""].filter(Boolean).join(" · ")}}if(s.status==="extra"){const h=uy(l,s.extraDepleted)||u("用额外"),w=typeof l.extraUsedPercent=="number"?Math.max(0,Math.min(100,l.extraUsedPercent)):null;return{tone:"extra",barPct:w??100,wideText:h,narrowText:w!==null?u("额外 {0}%",w):u("用额外"),resetText:ef(l.extraSubtext??l.planSubtext??null),title:[l.extraLabel?oe(l.extraLabel):"",l.extraValue?oe(l.extraValue):"",l.extraSubtext?oe(l.extraSubtext):""].filter(Boolean).join(" · ")||h}}if(typeof l.planUsedPercent=="number"){const h=Math.max(0,Math.min(100,l.planUsedPercent)),w=!!(l.extraLabel||l.extraValue||l.extraUsedPercent!==null)&&!s.extraDepleted,D=u("已用 {0}%",h),C=w?`${D} · ${u("+额外")}`:D;return{tone:v,barPct:h,wideText:C,narrowText:`${h}%`,resetText:m,title:[e.quotaText?oe(e.quotaText):C,l.planSubtext?oe(l.planSubtext):""].filter(Boolean).join(" · ")}}const E=oe(Ys(l.planValue).main||e.quotaText||""),y=typeof e.quotaPercent=="number"?Math.max(0,Math.min(100,e.quotaPercent)):null;return{tone:v,barPct:y,wideText:E,narrowText:E,resetText:m,title:[e.quotaText?oe(e.quotaText):E,l.planSubtext?oe(l.planSubtext):""].filter(Boolean).join(" · ")}}const f=typeof e.quotaPercent=="number"?Math.max(0,Math.min(100,e.quotaPercent)):null,$=f!==null?Math.max(0,Math.min(100,100-f)):null,I=(e.quotaText?oe(e.quotaText.trim()):"")||($!==null?u("已用 {0}%",$):"");return I?{tone:v,barPct:$,wideText:I,narrowText:$!==null?`${$}%`:I,resetText:"",title:I}:null}function Hl(e,n){if(!n)return"";const s=n.barPct!==null?`<span class="wx-quota-bar ${n.tone}"><i style="width:${n.barPct}%"></i></span>`:"",l=n.resetText?`<span class="wx-quota-reset">${r(n.resetText)}</span>`:"";return`
    <div class="wx-quota-strip ${n.tone}" data-quota-hover-provider="${r(e.providerId)}" data-quota-hover-uuid="${r(e.uuid)}">
      ${s}
      <span class="wx-quota-text wx-quota-text-wide">${r(n.wideText)}</span>
      <span class="wx-quota-text wx-quota-text-narrow">${r(n.narrowText)}</span>
      ${l}
    </div>
  `}let Ia="",Ss="",Xh=0;function Ca(){Ia="",Ss="";const e=document.querySelector("#wx-quota-hover-popover");e&&(e.style.display="none")}function ey(e,n=!1){if(!b||le(b.platform)||a.kind!=="none"){Ca();return}const s=e.dataset.quotaHoverProvider,l=e.dataset.quotaHoverUuid;if(!s||!l){Ca();return}const c=b.accounts.find(X=>X.providerId===s&&X.uuid===l);if(!c||!c.quotaDetail&&!c.quotaText){Ca();return}const v=`${s}:${l}`;let m=document.querySelector("#wx-quota-hover-popover");m||(m=document.createElement("div"),m.id="wx-quota-hover-popover",m.className="wx-quota-popover",document.body.appendChild(m));const f=b.providers.find(X=>X.id===c.providerId),$=Ya(c),I=Gt(b,c),k=I.state==="limited"?"limited":$.status==="extra"?"extra":$.status==="low"||I.state==="low"?"low":"normal",E=u(k==="limited"?"已限额":k==="extra"?"用额外":k==="low"?"额度偏低":"在线可用"),y=c.quotaDetail?`${Kl(c.quotaDetail,$.status,$.extraDepleted)}${c.quotaDetail.extraSubtext?`<div class="wx-quota-popover-note">${r(oe(c.quotaDetail.extraSubtext))}</div>`:""}`:`<div class="wx-quota-popover-fallback">${r(oe(c.quotaText||""))}</div>`,h=`
    <div class="wx-quota-popover-head">
      <div class="wx-quota-popover-title-wrap">
        <span class="wx-quota-popover-title">${r(at(c.alias))}</span>
        <span class="wx-quota-popover-sub">${r(f?Fe(f):c.providerId)}</span>
      </div>
      <span class="wx-quota-popover-badge ${k}"><i></i>${r(E)}</span>
    </div>
    <div class="wx-quota-popover-body">${y}</div>
  `,w=(e.closest(".wx-chat-row, .wx-contact-row")||e).getBoundingClientRect(),D=e.closest(".wx-middle-col"),C=(D==null?void 0:D.getBoundingClientRect())??w,x=Math.max(8,Math.round(C.left+8)),L=Math.max(168,Math.round(C.width-16)),T=m.style.display==="block"&&m.style.visibility!=="hidden";if(T&&Ia===v&&Ss===h&&!n)return;Ia=v,Ss!==h&&(m.innerHTML=h,Ss=h),m.style.left=`${x}px`,m.style.width=`${L}px`,T||(m.style.visibility="hidden",m.style.display="block");const G=m.offsetHeight||96,Q=w.bottom+6+G<=window.innerHeight-8?Math.round(w.bottom+6):Math.max(8,Math.round(w.top-G-6));m.style.top=`${Q}px`,m.style.visibility="visible"}function Ol(e,n,s=""){const l=n.members.slice(0,4);if(l.length===0)return`<div class="wx-group-grid-empty ${s}">${o("群")}</div>`;const c=l.map(v=>{const m=rt(e,v),f=Ja(m.acc);if(f)return`<span class="wx-gg-cell"><img src="${r(f)}" alt="" /></span>`;const $=Array.from((m.alias||"A").trim())[0]||"A",I=v.providerId;return`<span class="wx-gg-cell ${I==="cue"?"cue":I==="hark"?"hark":I==="muse"?"muse":I==="xiaodou"?"xiaodou":I==="dot"?"dot":I==="gemini"?"cue":I==="api"||I==="cli"?"ext":"default"}">${r($.toUpperCase())}</span>`}).join("");return`<div class="wx-group-grid count-${l.length} ${s}">${c}</div>`}async function Yo(e=!1){await ue({kind:"community",loading:!0,data:null});try{const n=await O("get_community_qr",{force:e});a.kind==="community"&&(a={kind:"community",loading:!1,data:n},B())}catch(n){a.kind==="community"&&(a={kind:"community",loading:!1,data:null,error:String(n)},B())}}async function tf(e=!1){await ue({kind:"thanks",loading:!0,data:null});try{const n=await O("get_special_thanks",{force:e});a.kind==="thanks"&&(a={kind:"thanks",loading:!1,data:n},B())}catch{a.kind==="thanks"&&(a={kind:"thanks",loading:!1,data:{title:"Special Thanks",subtitle:"感谢每一赞赏与支持「Zenari」的朋友",footerTip:"排名不分先后，名单持续更新中；头像与昵称从远端配置实时同步。",updatedAt:null,qq:[],wechat:[],alipay:[],binance:[],source:"fallback"}},B())}}function Gl(e){return`<img class="${r(e)}" src="/zenari-logo-rounded.png" alt="Zenari" draggable="false" style="border-radius:22%;object-fit:cover;" />`}function af(e){return e==="webdav"?"webdav":"self_hosted"}function nf(e){try{const n=localStorage.getItem(oi);if(n==="1")return!0;if(n==="0")return!1}catch{}return e}function of(e){try{const n=localStorage.getItem(Jr);if(n==="1")return!0;if(n==="0")return!1}catch{}return e}function Qs(e){const n=e.settings.webdav;if(!n)return null;if(n.provider==="self_hosted"&&n.authToken){const s=e.selfHostedSyncStatus,l=!!(s!=null&&s.connected),c=!!(s!=null&&s.connecting),v=u(l?"已实时连接":c?"连接中...":"未实时连接");let m=n.url||"";try{m=new URL(n.url).host||m}catch{}const f=n.username||"-";return{dotClass:l?"online":c?"connecting":"idle",badgeClass:l?"online":c?"connecting":"offline",badgeText:v,subtitle:m?`${f} · ${m}`:f,tooltip:u("自建实时同步 · {0} ({1}) · {2}",f,m||"-",v)}}if(n.provider==="webdav"&&n.autoSyncEnabled){let s=n.url||"";try{s=new URL(n.url).host||s}catch{}return{dotClass:"online",badgeClass:"online",badgeText:u("WebDAV 已启用"),subtitle:s||u("WebDAV 自动同步"),tooltip:u("WebDAV 自动同步 · {0}",s||"-")}}return null}function pw(e){var Q,X,p,S,N;const n=Il(),s=ji(e),l=ao(e),c=Wo(l),v=it(e),m=wn(),f=Fh(),$=!!(!m&&f&&De===f.id),I=$?((Q=f.railAriaLabel)==null?void 0:Q.call(f,v))||f.label(v):u("AI 助手子分类"),k=$?(((X=f.renderRailItems)==null?void 0:X.call(f,v))??[]).map(_=>({html:_.html,hasAlert:!!_.hasAlert})):l.map(_=>{const U=De==="chats"&&kn()&&c===_.id,R=_.id!=="all"&&_.id!=="group"&&_.id!=="external"?e.providers.find(z=>z.id===_.id):void 0,F=!!(R&&kt(R)),ae=_.count>0?`${_.label} (${_.count})`:_.label,ne=F?`${ae} · ${u("暂未支持")}`:ae;let ee="";if(_.id==="all")ee=`
        ${T$}
        ${n>0?`<span class="wx-badge-dot">${n>99?"99+":n}</span>`:""}
      `;else if(_.id==="group")ee=`
        ${Qa}
        ${_.hasUnread?'<span class="lg-dock-dot unread" aria-hidden="true"></span>':_.hasAlert?'<span class="lg-dock-dot alert" aria-hidden="true"></span>':""}
      `;else if(_.id==="external")ee=`
        <span class="lg-dock-app-tile ext-api">API</span>
        ${_.hasUnread?'<span class="lg-dock-dot unread" aria-hidden="true"></span>':_.hasAlert?'<span class="lg-dock-dot alert" aria-hidden="true"></span>':""}
      `;else{const z=R?Ct(R,"lg-dock-provider-logo"):`<span class="lg-dock-provider-fallback">${r(Array.from(_.label.trim())[0]??"A")}</span>`;ee=`
        <span class="lg-dock-app-tile ai-prov ${F?"is-unsupported":""}">${z}</span>
        ${_.hasUnread?'<span class="lg-dock-dot unread" aria-hidden="true"></span>':_.hasAlert?'<span class="lg-dock-dot alert" aria-hidden="true"></span>':""}
      `}return{hasAlert:!!(_.hasUnread||_.hasAlert||_.id==="all"&&n>0),html:`
        <button class="wx-rail-btn ${U?"active":""} ${F?"is-unsupported":""}" data-chat-filter="${r(_.id)}" title="${r(ne)}" type="button" ${F?'disabled aria-disabled="true"':""}>
          <span class="wx-rail-icon">${ee}</span>
        </button>
      `}}),E='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3v3M20.5 4.5h-3"/></svg>',y=(f==null?void 0:f.railIconSvg)||'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>',w=window.innerWidth>=880?`<button class="wx-rail-dock-toggle" data-toggle-social-rail-dock="split" title="${o("拆分到两侧（左 AI / 右社交）")}" aria-label="${o("拆分到两侧")}" type="button"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/><polyline points="15 10 17 12 15 14"/><polyline points="9 10 7 12 9 14"/></svg></button>`:"",D=f&&!m?`
      <div class="lg-dock-domain-stack">
        <div class="lg-dock-domain-switch" role="tablist" aria-label="${o("工作区切换")}">
          <button class="lg-dock-domain-btn ${$?"":"active"}" data-dock-domain="ai" title="${o("AI 助手")}" aria-label="${o("AI 助手")}" type="button">${E}</button>
          <button class="lg-dock-domain-btn ${$?"active":""}" data-dock-domain="${r(f.id)}" title="${r(f.label(v))}" aria-label="${r(f.label(v))}" type="button">${y}</button>
        </div>
        ${w}
      </div>
    `:"",C=Os(".wx-left-rail.lg-dock-rail"),x=Math.max(2,Math.floor((C+6)/48));let L=k,T="";if(k.length>x){const _=Math.max(2,Math.floor((C-36+6)/48)),U=Math.max(1,Math.ceil(k.length/_)),R=Math.max(0,Math.min(U-1,ca));ca=R;const F=R*_,ae=F+_;L=k.slice(F,ae);const ne=k.some((me,ve)=>(ve<F||ve>=ae)&&me.hasAlert),z=R>=U-1?'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>':'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';T=`
      <button id="dock-rail-pager-btn" class="lg-dock-pager-btn" data-dock-pager-total="${U}" title="${o("切换平台页（第 {0}/{1} 页，点击翻页）",R+1,U)}" type="button">
        ${z}
        <span class="lg-dock-pager-text">${R+1}/${U}</span>
        ${ne?'<span class="lg-dock-dot unread" aria-hidden="true"></span>':""}
      </button>
    `}else ca=0;const G=L.map(_=>_.html).join("");return`
    <aside class="wx-rail wx-left-rail lg-dock-rail" data-wx-drag="1">
      ${D}
      <nav class="wx-rail-nav" aria-label="${r(I)}">
        ${G}
      </nav>
      ${T}
      <div class="wx-rail-footer">
        <button id="rail-brain-btn" class="wx-rail-util-btn ${a.kind==="brain"?"active":""}" title="${o("内置大脑 · 接入第三方模型与控制电脑")}" type="button">
          <span class="wx-rail-icon">
            ${uh}
            ${(p=e.settings.computerUse)!=null&&p.enabled?'<span class="brain-rail-dot" aria-hidden="true"></span>':""}
          </span>
        </button>
        ${s.length>2?`<button id="chat-filter-config-btn" class="wx-rail-util-btn" title="${o("自定义分类显示与排序")}" type="button">
                 <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
               </button>`:""}
        <button id="community-btn" class="wx-rail-util-btn" title="${o("Community")}" type="button">
          ${Dl}
        </button>
        <button id="sponsor-btn" class="wx-rail-util-btn" title="${o("Token 赞助 · 支持项目持续维护")}" type="button">
          ${Ll}
        </button>
        <button id="settings-btn" class="wx-rail-util-btn ${e.globalShortcutError||(S=he.result)!=null&&S.hasUpdate?"has-warn":""}" title="${e.globalShortcutError?r(e.globalShortcutError):u("设置与外观")}" type="button">
          ${tr}
          ${e.globalShortcutError||(N=he.result)!=null&&N.hasUpdate?'<span class="warn-dot" aria-hidden="true"></span>':""}
        </button>
      </div>
    </aside>
  `}function mw(e,n,s){var w,D,C,x;const l=(((w=n.renderRailItems)==null?void 0:w.call(n,s))??[]).map(L=>({html:L.html,hasAlert:!!L.hasAlert})),c=Os(".wx-split-right-rail.lg-dock-rail"),v=Math.max(2,Math.floor((c+6)/48));let m=l,f="";if(l.length>v){const L=Math.max(2,Math.floor((c-36+6)/48)),T=Math.max(1,Math.ceil(l.length/L)),G=Math.max(0,Math.min(T-1,Nn));Nn=G;const Q=G*L,X=Q+L;m=l.slice(Q,X);const p=l.some((_,U)=>(U<Q||U>=X)&&_.hasAlert),N=G>=T-1?'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>':'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';f=`
      <button id="dock-split-right-pager-btn" class="lg-dock-pager-btn" data-split-pager-total="${T}" title="${o("切换平台页（第 {0}/{1} 页，点击翻页）",G+1,T)}" type="button">
        ${N}
        <span class="lg-dock-pager-text">${G+1}/${T}</span>
        ${p?'<span class="lg-dock-dot unread" aria-hidden="true"></span>':""}
      </button>
    `}else Nn=0;const $=((D=n.railAriaLabel)==null?void 0:D.call(n,s))||n.label(s),I='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',k='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/><polyline points="16 9 13 12 16 15"/></svg>',E=kn(),y=Go(),h=o(E?"全屏查看社交平台":"切回左右分屏");return`
    <aside class="wx-rail wx-split-right-rail lg-dock-rail" data-wx-drag="1">
      <button class="wx-rail-dock-toggle" data-toggle-social-rail-dock="rail" title="${o("收归到左侧栏（合并双侧栏）")}" aria-label="${o("收归到左侧栏")}" type="button">${k}</button>
      <nav class="wx-rail-nav" aria-label="${r($)}">
        ${m.map(L=>L.html).join("")}
      </nav>
      ${f}
      <div class="wx-rail-footer">
        <button id="fp-split-rail-new-btn" class="wx-rail-util-btn" title="${o("添加社交账号")}" aria-label="${o("添加社交账号")}" type="button">
          ${Zt}
        </button>
        <button id="fp-split-rail-edit-btn" class="wx-rail-util-btn" title="${o("编辑当前社交账号")}" aria-label="${o("编辑当前社交账号")}" type="button">
          ${qi}
        </button>
        <button id="fp-split-rail-expand-btn" class="wx-rail-util-btn ${E?"":"active"}" title="${h}" aria-label="${h}" type="button">
          ${I}
        </button>
        ${E?y?`<button class="wx-rail-util-btn" data-collapse-split-side="right" title="${o("收起右侧内容")}" aria-label="${o("收起右侧内容")}" type="button">${_$}</button>`:`<button class="wx-rail-util-btn active" data-expand-split-side="right" title="${o("展开右侧社交内容")}" aria-label="${o("展开右侧社交内容")}" type="button">${ch}</button>`:`<button id="settings-btn" class="wx-rail-util-btn ${e.globalShortcutError||(C=he.result)!=null&&C.hasUpdate?"has-warn":""}" title="${e.globalShortcutError?r(e.globalShortcutError):u("设置与外观")}" type="button">
                 ${tr}
                 ${e.globalShortcutError||(x=he.result)!=null&&x.hasUpdate?'<span class="warn-dot" aria-hidden="true"></span>':""}
               </button>`}
      </div>
    </aside>
  `}function sf(e,n){if(!Xn().effectiveListVisible)return"";const s=e.renderList({...n,searchQuery:ki});return`
    <section class="wx-split-social-list-col">
      <div class="wx-search-bar" data-wx-drag="1">
        <div class="wx-search-box">
          <span class="wx-search-icon">${hn}</span>
          <input id="fp-split-list-search" class="wx-search-input" type="text" placeholder="${o("搜索社交账号...")}" value="${r(ki)}" autocomplete="off" />
          ${ki?`<button id="fp-split-list-search-clear" class="wx-search-clear" title="${o("清除搜索")}" type="button">×</button>`:""}
        </div>
        <button id="fp-split-list-plus-btn" class="wx-plus-btn" title="${r(e.plusTitle(n))}" type="button">${Zt}</button>
      </div>
      <div class="wx-list-scroll account-list">
        ${s}
      </div>
    </section>
  `}function vw(e){var w,D;const s=e.platform==="macos"?"⌘K":"Ctrl K",l=Qs(e),c=(e.remoteHosts??[]).length,v=kw(e.platform),m=it(e),f=nr(),$=hl().filter(C=>C.id!==(f==null?void 0:f.id)),I=Za(),k=ta(De),E=De==="chats",y=!I||k!=null&&k.fullWidthStage||Yn==="rail"?"":De===I.id?`<button class="lg-topbar-chip" data-split-view-mode="both" title="${o("回到左右分屏")}" type="button">${o("分屏")}</button>`:`
        <div class="glass-seg-pill wx-split-mode-seg" role="group" aria-label="${o("分屏布局")}">
          <button class="glass-seg-btn ${E&&ft==="left"?"active":""}" data-split-view-mode="left" title="${o("仅看左侧 AI（收起右侧）")}" type="button">${o("助手")}</button>
          <button class="glass-seg-btn ${E&&ft==="both"?"active":""}" data-split-view-mode="both" title="${o("左右分屏并行")}" type="button">${o("分屏")}</button>
          <button class="glass-seg-btn ${E&&ft==="right"?"active":""}" data-split-view-mode="right" title="${o("仅看右侧内容（收起左侧）")}" type="button">${r(u(((w=I.railLabel)==null?void 0:w.call(I,m))??I.label(m)))}</button>
        </div>
      `,h=$.map(C=>`<button class="lg-topbar-chip ${De===C.id?"active":""}" data-desktop-tab="${r(C.id)}" type="button">${r(u(C.label(m)))}</button>`).join("");return`
    <header class="glass-topbar" data-wx-drag="1">
      <div class="glass-topbar-left" data-wx-drag="1">
        ${Gl("glass-topbar-brand-img")}
        <span class="glass-topbar-title">Zenari</span>
        <div class="lg-topbar-nav-chips">
          <button class="lg-topbar-chip ${De==="hub"?"active":""}" data-desktop-tab="hub" type="button">Hub</button>
          <button class="lg-topbar-chip ${De==="chats"?"active":""}" data-desktop-tab="chats" type="button">Chats</button>
          <button class="lg-topbar-chip ${De==="broadcast"?"active":""}" data-desktop-tab="broadcast" type="button">Broadcast</button>
          <button class="lg-topbar-chip ${De==="compare"?"active":""}" data-desktop-tab="compare" type="button">Compare</button>
          <button class="lg-topbar-chip" data-ph-action="open-byok" type="button">API Studio</button>
          <button class="lg-topbar-chip ${De==="contacts"?"active":""}" data-desktop-tab="contacts" type="button">${o("通讯录")}</button>
          <button class="lg-topbar-chip ${De==="pools"?"active":""}" data-desktop-tab="pools" type="button">${o("代理池")}</button>
          <button class="lg-topbar-chip ${De==="notes"?"active":""}" data-desktop-tab="notes" type="button">${o("笔记本")}</button>
          ${h}
          ${y}
        </div>
        ${c>0?`<span class="wx-stage-route-pill">💻 ${c}</span>`:""}
      </div>
      <div class="glass-topbar-right">
        <button class="glass-icon-pill ${un()?"active":""}" data-ph-action="lock" title="${un()?"Lock Zenari workspace":"Set Privacy PIN Lock"}" type="button">${Pi}</button>
        <button id="glass-cmd-palette-btn" class="glass-cmd-pill" title="${o("打开快速命令与搜索")}" type="button">
          <span>${o("命令")}</span>
          <span class="glass-cmd-kbd">${s}</span>
        </button>
        <div class="glass-seg-pill" data-lg-lens="theme-seg" role="group" aria-label="${o("主题切换")}">
          <button class="glass-seg-btn icon-pill ${xt==="light"?"active":""}" data-appearance-theme="light" title="${o("白天")}" type="button">${rh}</button>
          <button class="glass-seg-btn icon-pill ${xt==="dark"?"active":""}" data-appearance-theme="dark" title="${o("夜晚")}" type="button">${sh}</button>
          <button class="glass-seg-btn icon-pill ${xt==="system"?"active":""}" data-appearance-theme="system" title="${o("跟随系统")}" type="button">${lh}</button>
        </div>
        ${(()=>{var Q;const C=e.cloudAccount,x=!!(C!=null&&C.loggedIn),L=((Q=C==null?void 0:C.username)==null?void 0:Q.trim())||"",T=L?L[0].toUpperCase():"U",G=ar(e);return x?`<button id="open-account-btn" class="glass-account-pill is-logged-in" title="${o("管理Zenari账号：{0}",L)}" type="button"><span class="glass-account-avatar">${r(T)}</span><span class="glass-account-name">${r(L)}</span>${G?'<span class="account-pro-badge">PRO</span>':""}</button>`:`<button id="open-account-btn" class="glass-account-pill" title="${o("登录或注册Zenari账号")}" type="button"><span class="glass-account-icon">${Pl}</span><span>${o("登录")}</span></button>`})()}
        <button id="sync-btn" class="glass-icon-pill ${(l==null?void 0:l.dotClass)==="online"?"active":""}" title="${r(l?l.tooltip:u("多端加密同步"))}" type="button">${El}</button>
        ${(D=he.result)!=null&&D.hasUpdate?`<button id="check-update-btn" class="lg-topbar-chip active" title="${o("发现新版本")}" type="button">${o("更新")}</button>`:""}
        ${v}
      </div>
    </header>
  `}function Wl(){return""}function gw(e){if(!yt)return"";const n=e.providers.filter(s=>s.enabled);return`
    <div id="desktop-quick-backdrop" class="wx-plus-backdrop"></div>
    <div class="wx-plus-menu" role="menu">
      <button class="wx-plus-item" data-desktop-quick-action="create-group" type="button">
        <span class="wx-plus-icon">${Qa}</span>
        <span>${o("发起多 AI 群聊")}</span>
      </button>
      <div class="wx-plus-divider"></div>
      ${n.map(s=>{const l=kt(s);return`
        <button class="wx-plus-item ${l?"is-unsupported":""}" data-desktop-quick-add="${r(s.id)}" ${l?`title="${o("暂未支持")}" disabled aria-disabled="true"`:""} type="button">
          <span class="wx-plus-icon">${Ct(s,"wx-plus-logo")}</span>
          <span>${o("新增 {0} 账号",r(Fe(s)))}</span>
        </button>
      `}).join("")}
      <div class="wx-plus-divider"></div>
      <button class="wx-plus-item" data-desktop-quick-action="custom-provider" type="button">
        <span class="wx-plus-icon">${Zt}</span>
        <span>${o("添加自定义 AI 站点")}</span>
      </button>
      <button class="wx-plus-item" data-desktop-quick-action="external" type="button">
        <span class="wx-plus-icon">${M$}</span>
        <span>${o("管理 API / CLI 成员")}</span>
      </button>
    </div>
  `}function ty(e){const n=[{id:"all",label:u("全部"),count:0,hasUnread:!1,hasAlert:!1}];e.groupChats.length>0&&n.push({id:"group",label:u("群聊"),count:e.groupChats.length,hasUnread:e.groupChats.some(c=>Pa(La(c.id))>0),hasAlert:e.groupChats.some(c=>Vi(c))});const s=new Map;for(const c of e.accounts){const v=s.get(c.providerId);v?v.push(c):s.set(c.providerId,[c])}for(const c of e.providers){if(!c.enabled)continue;const v=s.get(c.id)??[];c.isCustom&&v.length===0||n.push({id:c.id,label:Fe(c),count:v.length,hasUnread:v.some(m=>Pa(dt(m.providerId,m.uuid))>0),hasAlert:v.some(m=>{const f=Gt(e,m);return f.state==="offline"||f.state==="limited"})})}const l=e.externalAgents??[];return l.length>0&&n.push({id:"external",label:"API/CLI",count:l.length,hasUnread:l.some(c=>Pa(dt(c.kind==="openai_api"?"api":"cli",c.id))>0),hasAlert:!1}),n}function ji(e){const n=ty(e);if(Jn.order.length===0)return n;const s=n[0],l=n.slice(1),c=new Map;Jn.order.forEach((m,f)=>{c.has(m)||c.set(m,f)});const v=[...l].sort((m,f)=>{const $=c.get(m.id),I=c.get(f.id);return $!==void 0&&I!==void 0?$-I:$!==void 0?-1:I!==void 0?1:0});return[s,...v]}function ao(e){const n=new Set(Jn.hidden);return ji(e).filter(s=>s.id==="all"||!n.has(s.id))}function Wo(e){return Ti(Fn,b)?"all":e.some(n=>n.id===Fn)?Fn:"all"}function ay(e,n){return n==="all"?!0:n==="group"?e.kind==="group":n==="external"?e.kind!=="group"&&(e.providerId==="api"||e.providerId==="cli"):e.kind!=="group"&&e.providerId===n}function bw(e,n){if(ji(e).length<=2)return"";const c=ao(e).filter(m=>!Ti(m.id,e)),v=Wo(c);return`
    <div class="wx-chat-filter-bar is-mobile" data-lg-lens-axis="x" role="tablist">
      ${c.map(m=>{const f=Ti(m.id,e),$=!f&&m.id===v,I=!$&&!f&&m.hasUnread?'<span class="wx-filter-dot unread"></span>':!$&&!f&&m.hasAlert?'<span class="wx-filter-dot alert"></span>':"";return`<button class="wx-chat-filter-pill ${$?"active":""} ${f?"is-unsupported":""}" data-chat-filter="${r(m.id)}" role="tab" aria-selected="${$}" type="button" ${f?`disabled aria-disabled="true" title="${o("暂未支持")}"`:""}>${r(m.label)}${I}</button>`}).join("")}
      <button id="chat-filter-config-btn" class="wx-chat-filter-config-btn" type="button" title="${o("自定义显示与排序")}" aria-label="${o("自定义显示与排序")}">${tr}</button>
    </div>
  `}function fw(e,n){var k,E,y;const s=new Map(e.providers.map(h=>[h.id,h])),l=new Map;for(const h of e.cueDirectChats??[])l.set(`${h.providerId??"cue"}:${h.accountUuid}`,h);const c=n.trim().toLowerCase(),v=Wo(ao(e)),m=[],f=h=>!c&&(h||qt==="manual");if(v==="all"||v==="group")for(const h of e.groupChats){const w=h.members.map(N=>rt(e,N).alias).join(" ");if(c&&!h.name.toLowerCase().includes(c)&&!w.toLowerCase().includes(c))continue;const D=h.messages[h.messages.length-1],C=Lo(h.messages),x=C||((D==null?void 0:D.createdAtMs)??h.createdAtMs),L=D?D.content.trim()?`${D.senderName||(D.role==="user"?u("我"):"AI")}: ${D.content.trim()}`:D.media&&D.media.length>0?u("{0}: [附件 {1}]",D.senderName||"AI",D.media.length):u("{0} 成员协同",h.members.length):u("{0} 个 AI 成员 · 点击进入协同",h.members.length),T=qe==="groups"&&e.activeGroupId===h.id,G=Vi(h),Q=`group:${h.id}`,X=Ot.has(Q),p=Pa(La(h.id)),S=Math.max(C,ea[Q]??0);m.push({id:Q,pinned:X,active:T,orderRank:0,timeMs:x,activityMs:S,html:`
        <div class="wx-chat-row ${T?"active":""} ${X?"pinned":""}" data-select-group-id="${r(h.id)}" data-chat-entry-id="${r(Q)}" data-chat-pinned="${X?"1":"0"}" ${f(X)?'draggable="true"':""}>
          <div class="wx-chat-avatar wx-group-avatar-wrap">
            ${Ol(e,h)}
            ${p>0?On(p):G?`<span class="wx-presence-dot offline" title="${o("部分成员需重新认证")}">!</span>`:""}
          </div>
          <div class="wx-chat-body">
            <div class="wx-chat-top">
              <span class="wx-chat-name">${r(h.name)}</span>
              <span class="wx-brand-tag group">${o("群({0})",h.members.length)}</span>
              <span class="wx-chat-time">${r(aa(x))}</span>
            </div>
            <div class="wx-chat-sub">
              <span class="wx-chat-preview">${r(L)}</span>
              <button class="wx-pin-btn ${X?"pinned":""}" data-desktop-pin-id="${r(Q)}" title="${u(X?"取消置顶":"置顶会话")}" type="button">${u(X?"已置顶":"置顶")}</button>
            </div>
          </div>
        </div>
      `})}for(const h of e.accounts){if(v!=="all"&&v!==h.providerId)continue;const w=s.get(h.providerId);if(!w||!w.enabled)continue;const D=l.get(`${h.providerId}:${h.uuid}`),C=D==null?void 0:D.messages[D.messages.length-1],x=_t(e,h),L=Ya(h);if(c&&!h.alias.toLowerCase().includes(c)&&!w.name.toLowerCase().includes(c)&&!w.shortName.toLowerCase().includes(c)&&!(h.proxyUrl??"").toLowerCase().includes(c))continue;const T=qe==="provider"&&Jt(e.activeAccount,h),G=Jt(no(e),h),Q=ot(h),X=Gt(e,h),p=Ul(h,X,L),S=`acc:${h.providerId}:${h.uuid}`,N=Ot.has(S),_=X.state==="offline"||X.state==="limited";let U=u(Q?"⚡ 轻量原生对话":"网页隔离会话");X.state==="offline"?U=x?oe(x):u("登录态失效，请重登"):X.state==="limited"&&!C?U=u("已限额{0}",X.resetText?` · ${X.resetText}`:""):C?U=C.content.trim()?`${C.role==="user"?u("我: "):""}${C.content.trim()}`:u("[附件 {0}]",((k=C.media)==null?void 0:k.length)??1):!p&&h.quotaText?U=oe(h.quotaText):p&&(U=u(Q?"点击开始对话":"点击打开会话"));const R=Lo(D==null?void 0:D.messages),F=R||h.createdAtMs,ae=R?aa(R):"",ne=Pa(dt(h.providerId,h.uuid)),ee=Math.max(R,ea[S]??0);m.push({id:S,pinned:N,active:T,orderRank:1,timeMs:F,activityMs:ee,html:`
        <div class="wx-chat-row ${T?"active":""} ${G?"switching":""} ${N?"pinned":""} ${X.state==="limited"?"is-limited":""}" data-provider-id="${r(h.providerId)}" data-switch-uuid="${r(h.uuid)}" data-chat-entry-id="${r(S)}" data-chat-pinned="${N?"1":"0"}" ${f(N)?'draggable="true"':""}>
          ${(()=>{const z=Ja(h);return`<div class="wx-chat-avatar ${z?"has-photo":""} ${_?"warn":""}">
            ${z?`<img src="${r(z)}" alt="" class="wx-avatar-img" data-avatar-fallback="${r($n(h))}" />`:`<span>${r($n(h))}</span>`}
            <span class="wx-micro-badge">${Ct(w,"wx-micro-logo")}</span>
            ${ne>0?On(ne):ir(X)}
          </div>`})()}
          <div class="wx-chat-body">
            <div class="wx-chat-top">
              <span class="wx-chat-name">${r(at(h.alias))}</span>
              <span class="wx-brand-tag ${Q?"proto":"web"}">${r(Fe(w))}${u(Q?" ⚡协议":" · 网页")}</span>
              ${ae?`<span class="wx-chat-time">${r(ae)}</span>`:""}
            </div>
            <div class="wx-chat-sub">
              <span class="wx-chat-preview ${X.state==="limited"?"limited":_?"warn":""}">${r(U)}</span>
              <span class="wx-chat-sub-ops">
                <button class="wx-pin-btn ${N?"pinned":""}" data-desktop-pin-id="${r(S)}" title="${u(N?"取消置顶":"置顶会话")}" type="button">${u(N?"已置顶":"置顶")}</button>
                <button class="wx-chat-del-btn ${X.state==="offline"?"always-show":""}" data-provider-id="${r(h.providerId)}" data-remove-uuid="${r(h.uuid)}" title="${o("移除该账号")}" type="button">${fn}</button>
              </span>
            </div>
            ${Hl(h,p)}
          </div>
        </div>
      `})}for(const h of jo(e)){if(v!=="all"&&v!=="external")continue;const w=h.kind==="openai_api"?"api":"cli";if(c&&!h.name.toLowerCase().includes(c)&&!(h.model||"").toLowerCase().includes(c)&&!(h.command||"").toLowerCase().includes(c))continue;const D=l.get(`${w}:${h.id}`),C=D==null?void 0:D.messages[D.messages.length-1],x=qe==="provider"&&((E=e.activeAccount)==null?void 0:E.providerId)===w&&((y=e.activeAccount)==null?void 0:y.uuid)===h.id,L=`ext:${h.id}`,T=Ot.has(L),G=C!=null&&C.content.trim()?`${C.role==="user"?u("我: "):""}${C.content.trim()}`:h.kind==="openai_api"?h.model||h.baseUrl||"OpenAI API":[h.command,...h.args].join(" ")||u("本地 CLI"),Q=Lo(D==null?void 0:D.messages),X=Q||h.createdAtMs,p=Q?aa(Q):"",S=Math.max(Q,ea[L]??0),N=Pa(dt(w,h.id));m.push({id:L,pinned:T,active:x,orderRank:2,timeMs:X,activityMs:S,html:`
        <div class="wx-chat-row ${x?"active":""} ${T?"pinned":""}" data-desktop-ext-id="${r(h.id)}" data-chat-entry-id="${r(L)}" data-chat-pinned="${T?"1":"0"}" ${f(T)?'draggable="true"':""}>
          <div class="wx-chat-avatar wx-ext-avatar">
            <span>${r(Array.from(h.name.trim())[0]||"A")}</span>
            ${x?'<span class="wx-online-pip"></span>':""}
            ${On(N)}
          </div>
          <div class="wx-chat-body">
            <div class="wx-chat-top">
              <span class="wx-chat-name">${r(h.name)}</span>
              <span class="wx-brand-tag ext">${h.kind==="openai_api"?"API":"CLI"}</span>
              ${zi(e,h)}
              ${p?`<span class="wx-chat-time">${r(p)}</span>`:""}
            </div>
            <div class="wx-chat-sub">
              <span class="wx-chat-preview">${r(G)}</span>
              <button class="wx-pin-btn ${T?"pinned":""}" data-desktop-pin-id="${r(L)}" title="${u(T?"取消置顶":"置顶会话")}" type="button">${u(T?"已置顶":"置顶")}</button>
            </div>
          </div>
        </div>
      `})}jh(m);const $=c?vh(e,n).filter(h=>ay(h,v)):[],I=$.length>0?`
        <div class="wx-search-hits-section">
          <div class="wx-search-hits-title">${o("聊天记录 ({0})",$.length)}</div>
          ${$.map(h=>`
                <button class="wx-search-hit-row" ${h.kind==="group"?`data-jump-hit-group="${r(h.groupId)}" data-jump-msg-id="${r(h.msgId)}"`:`data-jump-hit-provider="${r(h.providerId)}" data-jump-hit-uuid="${r(h.accountUuid)}" data-jump-hit-topic="${r(h.topicId??"")}" data-jump-msg-id="${r(h.msgId)}"`} type="button">
                  <div class="wx-search-hit-top">
                    <span class="wx-search-hit-name">${r(h.title)}</span>
                    <span class="wx-brand-tag">${r(h.badge)}</span>
                    <span class="wx-chat-time">${r(aa(h.createdAtMs))}</span>
                  </div>
                  <div class="wx-search-hit-snippet">${r(h.snippet)}</div>
                </button>
              `).join("")}
        </div>
      `:"";if(m.length===0&&$.length===0){if(v!=="all"){const h=s.get(v);return`
        <div class="wx-empty-col">
          <div class="wx-empty-text">${o("当前分类下暂无匹配会话")}</div>
          <div class="wx-empty-actions">
            ${h&&h.enabled&&!kt(h)?`<button class="wx-pill-btn primary" data-desktop-quick-add="${r(h.id)}" type="button">${o("新增 {0} 账号",r(Fe(h)))}</button>`:""}
            <button class="wx-pill-btn ${h&&h.enabled&&!kt(h)?"":"primary"}" data-chat-filter="all" type="button">${o("查看全部会话")}</button>
          </div>
        </div>
      `}return`
      <div class="wx-empty-col">
        <div class="wx-empty-text">${u(c?"未找到匹配的会话或聊天记录":"暂无账号或群聊")}</div>
        <div class="wx-empty-actions">
          <button class="wx-pill-btn primary" data-desktop-quick-action="create-group" type="button">${o("+ 发起群聊")}</button>
          <button class="wx-pill-btn" data-desktop-quick-add="cue" type="button">${o("+ 添加账号")}</button>
        </div>
      </div>
    `}return`<div class="wx-chat-list">${m.map(h=>h.html).join("")}${I}</div>`}function hw(e,n,s){const l=s.trim().toLowerCase(),c=e.providers.filter(w=>w.enabled),v=a.kind==="none"&&e.conflicts.length===0&&!Sa,m=c.map((w,D)=>{const C=e.accounts.filter(p=>p.providerId===w.id),x=l?C.filter(p=>p.alias.toLowerCase().includes(l)||w.name.toLowerCase().includes(l)||w.shortName.toLowerCase().includes(l)||(p.proxyUrl??"").toLowerCase().includes(l)):C;if(l&&x.length===0&&!w.name.toLowerCase().includes(l))return"";const L=`provider:${w.id}`,T=!l&&Bn.has(L),G=w.id===n.id,Q=!l&&v&&c.length>1,X=!l&&v&&x.length>1;return`
        <div class="wx-contact-section ${G?"current-prov":""} ${kt(w)?"is-unsupported":""}">
          <div class="wx-group-head" data-toggle-desktop-group="${r(L)}">
            <span class="wx-chevron">${T?xr:kr}</span>
            <span class="wx-group-logo-wrap">${Ct(w,"wx-group-logo")}</span>
            <span class="wx-group-title">${r(Li(w))}</span>
            <span class="wx-group-count">${x.length}</span>
            ${Q?`
              <div class="reorder-stack section-reorder-stack">
                <button class="reorder-btn" data-move-provider-id="${r(w.id)}" data-move-dir="up" title="${o("上移")}" aria-label="${o("上移")}" type="button" ${D===0?"disabled":""}>▲</button>
                <button class="reorder-btn" data-move-provider-id="${r(w.id)}" data-move-dir="down" title="${o("下移")}" aria-label="${o("下移")}" type="button" ${D===c.length-1?"disabled":""}>▼</button>
              </div>
            `:""}
            ${w.isCustom?`<button class="wx-group-add-btn danger" data-delete-custom-provider="${r(w.id)}" title="${o("删除自定义站点「{0}」",r(Li(w)))}" type="button">${fn}</button>`:""}
            <button class="wx-group-add-btn ${kt(w)?"is-unsupported":""}" data-desktop-add-provider="${r(w.id)}" title="${kt(w)?o("暂未支持"):o("新增 {0} 账号",r(Fe(w)))}" type="button" ${kt(w)?'disabled aria-disabled="true"':""}>${Zt}</button>
          </div>
          ${T?"":`<div class="wx-contact-items">
                  ${x.length===0?kt(w)?`<div class="wx-contact-empty is-unsupported">${o("暂未支持")}</div>`:`<div class="wx-contact-empty" data-desktop-add-provider="${r(w.id)}">${o("点击添加第一个 {0} 账号",r(Fe(w)))}</div>`:x.map((p,S)=>{const N=qe==="provider"&&Jt(e.activeAccount,p),_=Jt(no(e),p),U=Ya(p),R=_t(e,p),F=Gt(e,p),ae=Ul(p,F,U),ne=F.state==="offline"||F.state==="limited",ee=wl(e,p),z=ee?ee.pinnedNodeName?u("池:{0}·{1}",ee.poolName,ee.pinnedNodeName):u("池:{0}",ee.poolName):p.proxyUrl?u("独立代理"):"",ve=[F.state==="offline"?R?oe(R):u("需重登"):ae?"":F.state==="limited"?u("已限额{0}",F.resetText?` · ${F.resetText}`:""):p.quotaText?oe(p.quotaText):"",z,ot(p)?u("⚡协议"):u("网页")].filter(Boolean);return`
                              <div class="wx-contact-row account-row ${N?"active":""} ${_?"switching":""} ${F.state==="limited"?"is-limited":""}" data-provider-id="${r(p.providerId)}" data-switch-uuid="${r(p.uuid)}" ${X?'draggable="true"':""}>
                                ${(()=>{const ie=Ja(p);return`<div class="wx-contact-avatar ${ie?"has-photo":""} ${ne?"warn":""}">
                                  ${ie?`<img src="${r(ie)}" alt="" class="wx-avatar-img" data-avatar-fallback="${r($n(p))}" />`:`<span>${r($n(p))}</span>`}
                                  ${ir(F)}
                                </div>`})()}
                                <div class="wx-contact-meta">
                                  <div class="wx-contact-name-row">
                                    <span class="wx-contact-name">${r(at(p.alias))}</span>
                                  </div>
                                  <div class="wx-contact-sub ${F.state==="limited"?"limited":ne?"warn":""}">${r(ve.join(" · ")||u("点击打开会话"))}</div>
                                  ${Hl(p,ae)}
                                </div>
                                <div class="wx-row-ops row-ops">
                                  ${X?`
                                    <div class="reorder-stack">
                                      <button class="reorder-btn" data-provider-id="${r(p.providerId)}" data-move-uuid="${r(p.uuid)}" data-move-dir="up" title="${o("上移")}" aria-label="${o("上移")}" type="button" ${S===0?"disabled":""}>▲</button>
                                      <button class="reorder-btn" data-provider-id="${r(p.providerId)}" data-move-uuid="${r(p.uuid)}" data-move-dir="down" title="${o("下移")}" aria-label="${o("下移")}" type="button" ${S===x.length-1?"disabled":""}>▼</button>
                                    </div>
                                  `:""}
                                  <button class="wx-row-op-btn" data-provider-id="${r(p.providerId)}" data-rename-uuid="${r(p.uuid)}" title="${o("编辑")}" type="button">${qi}</button>
                                  <button class="wx-row-op-btn danger" data-provider-id="${r(p.providerId)}" data-remove-uuid="${r(p.uuid)}" title="${o("移除")}" type="button">${fn}</button>
                                </div>
                              </div>
                            `}).join("")}
                </div>`}
        </div>
      `}).join(""),f=jo(e).filter(w=>!l||w.name.toLowerCase().includes(l)||(w.model||"").toLowerCase().includes(l)||(w.command||"").toLowerCase().includes(l)),$=!l&&Bn.has("ext:all"),I=`
    <div class="wx-contact-section">
      <div class="wx-group-head" data-toggle-desktop-group="ext:all">
        <span class="wx-chevron">${$?xr:kr}</span>
        <span class="wx-group-icon-pill ext">AI</span>
        <span class="wx-group-title">${o("内置大脑 · API / CLI")}</span>
        <span class="wx-group-count">${f.length}</span>
        <button class="wx-group-add-btn" data-desktop-quick-action="external" title="${o("管理 API / CLI")}" type="button">${qi}</button>
      </div>
      ${$?"":`<div class="wx-contact-items">
              ${f.length===0?`<div class="wx-contact-empty" data-desktop-quick-action="external">${o("点击接入 OpenAI API 或本地 CLI")}</div>`:f.map(w=>{var x,L;const D=w.kind==="openai_api"?"api":"cli",C=qe==="provider"&&((x=e.activeAccount)==null?void 0:x.providerId)===D&&((L=e.activeAccount)==null?void 0:L.uuid)===w.id;return`
                          <div class="wx-contact-row ${C?"active":""}" data-desktop-ext-id="${r(w.id)}">
                            <div class="wx-contact-avatar wx-ext-avatar">
                              <span>${r(Array.from(w.name.trim())[0]||"A")}</span>
                              ${C?'<span class="wx-online-pip"></span>':""}
                            </div>
                            <div class="wx-contact-meta">
                              <div class="wx-contact-name-row">
                                <span class="wx-contact-name">${r(w.name)}</span>
                                <span class="wx-brand-tag ext">${w.kind==="openai_api"?"API":"CLI"}</span>
                                ${zi(e,w)}
                              </div>
                              <div class="wx-contact-sub">${r(w.kind==="openai_api"?w.model||w.baseUrl:[w.command,...w.args].join(" "))}</div>
                            </div>
                          </div>
                        `}).join("")}
            </div>`}
    </div>
  `,k=e.groupChats.filter(w=>!l||w.name.toLowerCase().includes(l)),E=!l&&Bn.has("groups:all"),y=`
    <div class="wx-contact-section">
      <div class="wx-group-head" data-toggle-desktop-group="groups:all">
        <span class="wx-chevron">${E?xr:kr}</span>
        <span class="wx-group-icon-pill group">${Qa}</span>
        <span class="wx-group-title">${o("多 AI 协同群聊")}</span>
        <span class="wx-group-count">${k.length}</span>
        <button class="wx-group-add-btn" data-desktop-quick-action="create-group" title="${o("发起新群聊")}" type="button">${Zt}</button>
      </div>
      ${E?"":`<div class="wx-contact-items">
              ${k.length===0?`<div class="wx-contact-empty" data-desktop-quick-action="create-group">${o("点击发起第一个多 AI 群聊")}</div>`:k.map((w,D)=>{var L;const C=qe==="groups"&&e.activeGroupId===w.id,x=!l&&v&&k.length>1;return`
                          <div class="wx-contact-row group-row ${C?"active":""}" data-select-group-id="${r(w.id)}">
                            <div class="wx-contact-avatar wx-group-avatar-wrap">
                              ${Ol(e,w,"mini")}
                            </div>
                            <div class="wx-contact-meta">
                              <div class="wx-contact-name-row">
                                <span class="wx-contact-name">${r(w.name)}</span>
                              </div>
                              <div class="wx-contact-sub">${o("{0} 个成员 · {1} 条消息",w.members.length,w.messages.length+(((L=e.historyStarts)==null?void 0:L[`group:${w.id}`])??0))}</div>
                            </div>
                            ${x?`
                              <div class="wx-row-ops row-ops">
                                <div class="reorder-stack">
                                  <button class="reorder-btn" data-move-group-id="${r(w.id)}" data-move-dir="up" title="${o("上移")}" aria-label="${o("上移")}" type="button" ${D===0?"disabled":""}>▲</button>
                                  <button class="reorder-btn" data-move-group-id="${r(w.id)}" data-move-dir="down" title="${o("下移")}" aria-label="${o("下移")}" type="button" ${D===k.length-1?"disabled":""}>▼</button>
                                </div>
                              </div>
                            `:""}
                          </div>
                        `}).join("")}
            </div>`}
    </div>
  `,h=Ns(e).length;return`
    <div class="wx-contacts-toolbar">
      <button id="smart-switch-btn" class="wx-tool-chip" title="${o("智能切到 {0} 最高额度账号",r(Fe(n)))}" type="button">${dh}<span>${o("智能切号")}</span></button>
      <button id="sort-quota-btn" class="wx-tool-chip" title="${o("按剩余额度降序排列 {0}",r(Fe(n)))}" type="button">${Cl}<span>${o("额度排序")}</span></button>
      <button id="sync-all-btn" class="wx-tool-chip" title="${o("刷新全平台可用额度")}" type="button">${Ro}<span>${o("刷额度")}</span></button>
      <button id="open-dashboard-btn" class="wx-tool-chip ${h>0?"has-alert":""}" title="${o("额度与登录态总览看板")}" type="button"><span>${o("总览")}</span>${h>0?`<span class="wx-tool-alert-dot">${h>99?"99+":h}</span>`:""}</button>
      <button class="wx-tool-chip" data-desktop-quick-action="custom-provider" title="${o("添加自定义隔离网页站点")}" type="button">${Zt}<span>${o("自定义站点")}</span></button>
    </div>
    <div class="wx-contacts-scroll-body">
      ${m}
      ${I}
      ${y}
    </div>
  `}function yw(e,n){const s=e.proxyPools??[],l=n.trim().toLowerCase(),c=l?s.filter(f=>f.name.toLowerCase().includes(l)||f.proxies.some($=>$.toLowerCase().includes(l))||(f.subscriptionUrl??"").toLowerCase().includes(l)||(f.subscriptionNodes??[]).some($=>$.name.toLowerCase().includes(l))||(f.timezone??"").toLowerCase().includes(l)):s,v=new Map;for(const f of e.accounts)if(f.proxyPoolId){const $=v.get(f.proxyPoolId)??[];$.push(f),v.set(f.proxyPoolId,$)}const m=e.accounts.filter(f=>!f.proxyPoolId&&f.proxyUrl&&(!l||f.alias.toLowerCase().includes(l)||f.proxyUrl.toLowerCase().includes(l)));return`
    <div class="wx-pools-col">
      <div class="wx-pools-head-card">
        <div>
          <div class="wx-pools-title">${o("全局代理池")}</div>
          <div class="wx-pools-sub">${o("共 {0} 个代理池 · 自动健康检查与轮询隔离",s.length)}</div>
        </div>
        <button id="proxy-pool-btn" class="wx-pill-btn primary" type="button">${o("管理代理池")}</button>
      </div>
      ${c.length===0?`<div class="wx-empty-col">
               <div class="wx-empty-text">${u(l?"未找到匹配的代理池":"尚未创建代理池")}</div>
               <button class="wx-pill-btn primary" data-desktop-quick-action="proxy-pool-create" type="button">${o("+ 新建代理池")}</button>
             </div>`:`<div class="wx-pool-list">
              ${c.map(f=>{const $=v.get(f.id)??[],I=(f.subscriptionNodes??[]).filter(E=>E.enabled).length,k=f.proxies.length+I;return`
                    <div class="wx-pool-card" data-edit-proxy-pool-id="${r(f.id)}">
                      <div class="wx-pool-card-top">
                        <span class="wx-pool-name">${r(f.name)}</span>
                        <span class="wx-brand-tag">${o("{0} 节点{1}",k,I>0?u(" · 含订阅"):"")}</span>
                      </div>
                      <div class="wx-pool-meta">
                        <span>${o("时区: {0}",r(f.timezone||u("跟随系统")))}</span>
                        <span>${o("已绑 {0} 账号",$.length)}</span>
                      </div>
                      ${$.length>0?`<div class="wx-pool-accounts">${$.slice(0,4).map(E=>`<span class="wx-pool-acc-chip">${r(E.alias)}</span>`).join("")}${$.length>4?`<span class="wx-pool-acc-chip">+${$.length-4}</span>`:""}</div>`:""}
                    </div>
                  `}).join("")}
            </div>`}
      ${m.length>0?`<div class="wx-pool-standalone">
               <div class="wx-group-title">${o("独立代理账号 ({0})",m.length)}</div>
               ${m.map(f=>`
                 <div class="wx-contact-row" data-provider-id="${r(f.providerId)}" data-switch-uuid="${r(f.uuid)}">
                   <div class="wx-contact-avatar"><span>${r($n(f))}</span></div>
                   <div class="wx-contact-meta">
                     <div class="wx-contact-name">${r(f.alias)}</div>
                     <div class="wx-contact-sub">${r(f.proxyUrl||"")}</div>
                   </div>
                 </div>
               `).join("")}
             </div>`:""}
    </div>
  `}function $w(e,n){const s=e.notes??[],l=n.trim().toLowerCase(),c=l?s.filter(v=>v.title.toLowerCase().includes(l)||v.content.toLowerCase().includes(l)||(v.tags??[]).some(m=>m.toLowerCase().includes(l))||(v.sourceLabel??"").toLowerCase().includes(l)):s;return`
    <div class="wx-pools-col">
      <div class="wx-pools-head-card">
        <div>
          <div class="wx-pools-title">${o("全局笔记本")}</div>
          <div class="wx-pools-sub">${o("共 {0} 篇笔记 · 支持随账号加密云同步",s.length)}</div>
        </div>
        <button id="notes-new-btn" class="wx-pill-btn primary" type="button">${o("+ 新建笔记")}</button>
      </div>
      <label class="ai-note-toggle-row ${e.settings.aiNoteAccessEnabled?"is-on":""}">
        <span class="ai-note-toggle-text">
          <strong>${o("允许 AI 读写笔记本")}</strong>
          <small>${e.settings.aiNoteAccessEnabled?o("已开启：单聊与群聊 AI 可读取目录、新建/追加或申请改写笔记"):o("已关闭：AI 不会感知或修改你的笔记")}</small>
        </span>
        <input type="checkbox" class="setting-checkbox" data-ai-note-access-toggle="1" ${e.settings.aiNoteAccessEnabled?"checked":""} />
      </label>
      ${c.length===0?`<div class="wx-empty-col">
               <div class="wx-empty-text">${u(l?"未找到匹配的笔记":"暂无笔记，可从 AI 回复一键收藏或点击新建")}</div>
               ${l?"":`<button class="wx-pill-btn primary" data-desktop-quick-action="new-note" type="button">${o("+ 新建第一篇笔记")}</button>`}
             </div>`:`<div class="wx-note-list">
              ${c.map(v=>{const m=v.content.replace(/\s+/g," ").trim().slice(0,90),f=(v.tags??[]).slice(0,3).map($=>`<span class="wx-note-tag">#${r($)}</span>`).join("");return`
                    <div class="wx-note-card ${v.pinned?"is-pinned":""}" data-open-note-id="${r(v.id)}">
                      <div class="wx-note-card-top">
                        <span class="wx-note-title">${v.pinned?`<span class="wx-note-pin" title="${o("已置顶")}">★</span>`:""}${r(v.title)}</span>
                        <span class="wx-note-time">${r(aa(v.updatedAtMs))}</span>
                      </div>
                      ${m?`<div class="wx-note-preview">${r(m)}</div>`:""}
                      ${f||v.sourceLabel?`<div class="wx-note-meta">${f}${v.sourceLabel?`<span class="wx-note-src">${r(v.sourceLabel)}</span>`:""}</div>`:""}
                    </div>
                  `}).join("")}
            </div>`}
    </div>
  `}function ww(e,n){const s=ta(De),l=s?it(e):null;let c="";s&&l?c=s.renderList(l):De==="chats"?c=fw(e,da):De==="contacts"?c=hw(e,n,da):De==="notes"?c=$w(e,da):c=yw(e,da);const v=u(s&&l?s.searchPlaceholder(l):De==="chats"?"搜索会话、AI 或群聊...":De==="contacts"?"搜索平台、账号、代理...":De==="notes"?"搜索笔记标题、正文或标签...":"搜索代理池或节点...");let m=u("快速新建");if(s&&l)m=u(s.plusTitle(l));else if(De==="notes")m=u("新建笔记");else if(De==="pools")m=u("新建代理池");else if(De==="chats"){const f=Wo(ao(e));if(f==="group")m=u("发起群聊");else if(f==="external")m=u("管理 API / CLI 成员");else if(f!=="all"){const $=e.providers.find(I=>I.id===f);m=$?u("新增 {0} 账号",Fe($)):u("新增账号")}}return`
    <section class="middle-column wx-middle-col">
      <div class="wx-search-bar" data-wx-drag="1">
        <div class="wx-search-box">
          <span class="wx-search-icon">${hn}</span>
          <input id="desktop-search-input" class="wx-search-input" type="text" placeholder="${v}" value="${r(da)}" autocomplete="off" />
          ${da?`<button id="desktop-search-clear" class="wx-search-clear" title="${o("清除搜索")}" type="button">×</button>`:""}
        </div>
        ${De==="chats"?`<button id="desktop-chat-sort-toggle-btn" class="wx-plus-btn wx-sort-toggle-btn ${qt==="recent"?"active":""}" data-chat-sort-toggle="1" title="${o(qt==="recent"?"当前：新消息置前（点击切回固定顺序）":"当前：固定顺序，可拖动排序（点击切为新消息置前）")}" aria-label="${o("消息列表排序")}" type="button">${Cl}</button>`:""}
        <button id="desktop-quick-plus-btn" class="wx-plus-btn ${yt?"active":""}" title="${r(m)}" type="button">${Zt}</button>
      </div>
      ${gw(e)}
      ${Jl(e)}
      <div class="wx-list-scroll account-list">
        ${c}
      </div>
      <div id="wx-list-resizer" class="wx-col-resizer wx-list-resizer" title="${o("拖拽缩放账号列表宽度（双击恢复默认，拖至最左收起）")}"></div>
    </section>
  `}function rf(e,n,s){const l=`
    <div class="wx-drawer-header">
      <span>${o("详情信息")}</span>
      <button id="desktop-drawer-close-btn" class="wx-drawer-close" title="${o("收起详情")}" type="button">×</button>
    </div>
  `;if(s){const C=e.groupChats.find(p=>p.id===e.activeGroupId)??e.groupChats[0]??null;if(!C)return"";const x=C.workflowMode==="commander"?u("指挥官派活"):C.workflowMode==="review"?u("串行交叉评审"):C.workflowMode==="a2a_relay"?u("接力协同 (A2A)"):u("并行广播"),L=C.taskCards??[],T=L.filter(p=>p.status!=="done").length,G=En==="all"?L:L.filter(p=>p.status===En),Q=C.members.map(p=>{const S=rt(e,p),N=`${p.providerId}::${p.uuid}`;return`<option value="${r(N)}" ${li===N?"selected":""}>${r(S.alias)} (${r(S.providerShort)})</option>`}).join(""),X=G.slice().reverse().map(p=>{const S=(p.deliverables??[]).length>0?`<div class="wx-task-deliverables">${(p.deliverables??[]).map(N=>`<button class="wx-deliv-pill" data-copy-deliverable="${r(N.pathOrUrl)}" title="${r(`${N.pathOrUrl} (click to copy path/link)`)}" type="button">${N.kind==="image"?"🖼":N.kind==="url"?"🔗":"📄"} ${r(N.label||N.pathOrUrl)}</button>`).join("")}</div>`:"";return`
          <div class="wx-task-card status-${r(p.status)}">
            <div class="wx-task-card-head">
              <span class="wx-task-card-title" title="${r(p.title)}">${r(p.title)}</span>
              <select class="wx-task-status-select" data-task-card-status-id="${r(p.id)}" aria-label="${o("任务卡状态")}">
                <option value="todo" ${p.status==="todo"?"selected":""}>${o("待开始")}</option>
                <option value="in_progress" ${p.status==="in_progress"?"selected":""}>${o("进行中")}</option>
                <option value="blocked" ${p.status==="blocked"?"selected":""}>${o("卡住")}</option>
                <option value="done" ${p.status==="done"?"selected":""}>${o("已完成")}</option>
              </select>
            </div>
            <div class="wx-task-card-meta">
              <span>${r(p.currentOwnerName||u("未指派"))}</span>
              ${p.stepLabel?`<span>· ${r(p.stepLabel)}</span>`:""}
              ${p.hopCount>0?`<span>· ${o("{0}跳",p.hopCount)}</span>`:""}
            </div>
            ${p.lastError?`<div class="wx-task-card-err">${r(p.lastError)}</div>`:""}
            ${S}
            <div class="wx-task-card-ops">
              ${p.rootUserMsgId?`<button class="mini-btn" data-save-task-template-id="${r(p.id)}" type="button" title="${o("将该任务接力链路保存为模板")}">${o("存为模板")}</button>`:""}
              <button class="mini-btn danger-text" data-delete-task-card-id="${r(p.id)}" type="button">${o("删除")}</button>
            </div>
          </div>
        `}).join("");return`
      <aside class="wx-detail-drawer">
        ${l}
        <div class="wx-drawer-body">
          <div class="wx-drawer-card">
            <div class="wx-drawer-title-row">
              <span class="wx-drawer-name">${r(C.name)}</span>
              <span class="wx-brand-tag group">${r(x)}</span>
            </div>
            <div class="wx-drawer-kv"><span>${o("成员数量")}</span><strong>${o("{0} 个",C.members.length)}</strong></div>
            ${Mt()?`<div class="wx-drawer-kv"><span>${o("进行中任务")}</span><strong>${o("{0} / {1}",T,L.length)}</strong></div>`:""}
            <div class="wx-drawer-kv"><span>${o("共享技能")}</span><strong>${o("{0} 启用",C.sharedSkills.filter(p=>p.enabled).length)}</strong></div>
          </div>
          ${Mt()?`
          <div class="wx-drawer-section-head">
            <span class="wx-drawer-section-title" style="margin:0;">${o("任务卡 ({0})",L.length)}</span>
            <button id="drawer-task-new-toggle-btn" class="mini-btn primary-text" type="button">${o(Ii?"收起":"+ 新建")}</button>
          </div>
          ${Ii?`<div class="wx-task-create-box">
                  <input id="drawer-task-title-input" class="modal-input" maxlength="80" placeholder="${o("任务标题（必填）")}" value="${r(ri)}" />
                  <select id="drawer-task-owner-select" class="modal-input modal-select">
                    <option value="">${o("指派负责人（可选）")}</option>
                    ${Q}
                  </select>
                  <input id="drawer-task-step-input" class="modal-input" maxlength="60" placeholder="${o("当前阶段（可选，如：初稿）")}" value="${r($s)}" />
                  <input id="drawer-task-deliv-input" class="modal-input" maxlength="260" placeholder="${o("交付物路径/链接（可选）")}" value="${r(ws)}" />
                  <button id="drawer-task-create-submit-btn" class="mini-btn primary-text" type="button">${o("创建任务卡")}</button>
                </div>`:""}
          <div class="wx-task-filter-row">
            <button class="mini-btn ${En==="all"?"primary-text":""}" data-task-filter="all" type="button">${o("全部")}</button>
            <button class="mini-btn ${En==="in_progress"?"primary-text":""}" data-task-filter="in_progress" type="button">${o("进行中")}</button>
            <button class="mini-btn ${En==="blocked"?"primary-text":""}" data-task-filter="blocked" type="button">${o("卡住")}</button>
            <button class="mini-btn ${En==="done"?"primary-text":""}" data-task-filter="done" type="button">${o("已完成")}</button>
          </div>
          <div class="wx-task-cards-list">${X||`<div class="modal-hint" style="margin:4px 0;">${o("暂无任务卡（A2A 接力发送时自动建卡）")}</div>`}</div>
          `:""}
          <div class="wx-drawer-section-title">${o("群成员 ({0})",C.members.length)}</div>
          <div class="wx-drawer-member-grid">
            ${C.members.map(p=>{var ae;const S=rt(e,p),N=(ae=C.memberRoles.find(ne=>Ye(ne.member,p)))==null?void 0:ae.role,_=bn(p.providerId)?`data-desktop-ext-id="${r(p.uuid)}"`:`data-provider-id="${r(p.providerId)}" data-switch-uuid="${r(p.uuid)}"`,U=Array.from((S.alias||"A").trim())[0]||"A",R=bn(p.providerId)?void 0:Ui(e,p),F=R?Gt(e,R):null;return`
                  <button class="wx-drawer-grid-item" ${_} title="${r(`${S.alias} (${S.providerShort})${N?` · ${N}`:""}`)}" type="button">
                    ${(()=>{const ne=Ja(R);return`<span class="wx-drawer-grid-avatar ${ne?"has-photo":""}">
                      ${ne?`<img src="${r(ne)}" alt="" class="wx-avatar-img" data-avatar-fallback="${r(U.toUpperCase())}" />`:`<span>${r(U.toUpperCase())}</span>`}
                      ${F?ir(F):""}
                    </span>`})()}
                    <span class="wx-drawer-grid-name">${r(S.alias)}</span>
                  </button>
                `}).join("")}
            <button id="drawer-group-edit-add-btn" class="wx-drawer-grid-item add" title="${o("添加 / 调整群成员")}" type="button">
              <span class="wx-drawer-grid-avatar add">${Zt}</span>
              <span class="wx-drawer-grid-name">${o("调整")}</span>
            </button>
          </div>
          ${C.sharedContext.trim()?`<div class="wx-drawer-section-title">${o("共享上下文")}</div>
                 <div class="wx-drawer-context-box">${r(C.sharedContext.trim())}</div>`:""}
          <div class="wx-drawer-section-title">${o("群操作")}</div>
          <div class="wx-drawer-actions">
            <button id="drawer-group-edit-btn" class="wx-drawer-btn" type="button">${o("编辑群名与成员")}</button>
            <button id="drawer-group-knowledge-btn" class="wx-drawer-btn" type="button">${o("配置共享上下文与技能")}</button>
            <button class="wx-drawer-btn" data-desktop-pin-id="${r(`group:${C.id}`)}" type="button">${Ot.has(`group:${C.id}`)?u("取消置顶群聊"):u("置顶该群聊")}</button>
            <button id="drawer-group-export-btn" class="wx-drawer-btn" type="button" ${C.messages.length===0?"disabled":""}>${o("导出聊天记录 (MD)")}</button>
            <button id="drawer-group-clear-btn" class="wx-drawer-btn" type="button" ${C.messages.length===0?"disabled":""}>${o("清空群聊记录")}</button>
            <button id="drawer-group-delete-btn" class="wx-drawer-btn danger" type="button">${o("删除群聊")}</button>
          </div>
        </div>
      </aside>
    `}const c=no(e)??e.activeAccount;if(!c)return"";if(bn(c.providerId)){const C=Qi(e,c);if(!C)return"";const x=`ext:${C.id}`;return`
      <aside class="wx-detail-drawer">
        ${l}
        <div class="wx-drawer-body">
          <div class="wx-drawer-card">
            <div class="wx-drawer-title-row">
              <span class="wx-drawer-name">${r(C.name)}</span>
              <span class="wx-brand-tag ext">${C.kind==="openai_api"?"OpenAI API":u("本地 CLI")}</span>
            </div>
            ${C.kind==="openai_api"?`<div class="wx-drawer-kv"><span>${o("模型")}</span><strong>${r(C.model||"-")}</strong></div>
                   <div class="wx-drawer-kv"><span>${o("接口地址")}</span><strong>${r(C.baseUrl||"-")}</strong></div>`:`<div class="wx-drawer-kv"><span>${o("命令")}</span><strong>${r(C.command)}</strong></div>
                   <div class="wx-drawer-kv"><span>${o("工作目录")}</span><strong>${r(C.workdir||u("默认"))}</strong></div>`}
          </div>
          <div class="wx-drawer-section-title">${o("智能体操作")}</div>
          <div class="wx-drawer-actions">
            <button class="wx-drawer-btn" data-desktop-pin-id="${r(x)}" type="button">${Ot.has(x)?u("取消置顶"):u("置顶会话")}</button>
            <button id="drawer-ext-edit-btn" class="wx-drawer-btn" type="button">${o("编辑直连配置")}</button>
            <button class="wx-drawer-btn" data-desktop-quick-action="external" type="button">${o("管理全部 API / CLI")}</button>
          </div>
        </div>
      </aside>
    `}const v=Ui(e,c);if(!v)return"";const m=e.providers.find(C=>C.id===v.providerId),f=Ya(v),$=Wa(v),I=wl(e,v),k=yl.get($l(v.providerId,v.uuid)),E=I?k!=null&&k.routeLabel?k.routeLabel:I.pinnedNodeName?u("池 · {0} · {1} (固定)",I.poolName,I.pinnedNodeName):u("池 · {0} (自动)",I.poolName):v.proxyUrl||u("直连网络"),y=`acc:${v.providerId}:${v.uuid}`,h=ot(v),w=Gt(e,v),D=le(e.platform)?(v.providerId==="hark"||v.providerId==="muse")&&(v.authState==="authenticated"||!!v.lightweightChat):v.providerId==="xiaodou"||(v.providerId==="hark"||v.providerId==="muse")&&(v.authState==="authenticated"||!!v.lightweightChat);return`
    <aside class="wx-detail-drawer">
      ${l}
      <div class="wx-drawer-body">
        <div class="wx-drawer-card">
          <div class="wx-drawer-title-row">
            <span class="wx-drawer-name" title="${r(at(v.alias))}">${r(at(v.alias))}</span>
            <span class="wx-brand-tag">${r(m?Fe(m):v.providerId)}</span>
          </div>
          <div class="wx-drawer-kv"><span>${o("运行模式")}</span><strong>${v.providerId==="cue"||v.providerId==="dot"||v.providerId==="gemini"?u("⚡ 纯原生协议"):u(h?"⚡ 轻量原生协议":"网页隔离模式")}</strong></div>
          <div class="wx-drawer-kv"><span>${o("账号状态")}</span><strong class="${w.state==="offline"||w.state==="limited"?"text-warn":""}" title="${r(`${w.label}${w.resetText?` (${w.resetText})`:""}`)}">${r(w.label)}${w.resetText?` (${r(w.resetText)})`:""}</strong></div>
          ${$?`<div class="wx-drawer-kv"><span>Cookie</span><strong class="${$.tone==="critical"||$.tone==="expired"?"text-warn":""}" title="${r($.tooltip)}">${r($.shortText)}</strong></div>`:""}
        </div>

        ${v.quotaDetail?`<div class="wx-drawer-section-title">${o("额度与套餐")}</div>
               <div class="wx-drawer-card">${Kl(v.quotaDetail,f.status,f.extraDepleted)}</div>`:v.quotaText?`<div class="wx-drawer-section-title">${o("可用额度")}</div>
                 <div class="wx-drawer-card"><div class="wx-drawer-kv"><span>${o("状态")}</span><strong title="${r(oe(v.quotaText))}">${r(oe(v.quotaText))}</strong></div></div>`:""}

        <div class="wx-drawer-section-title">${o("网络与环境隔离")}</div>
        <div class="wx-drawer-card">
          <div class="wx-drawer-kv"><span>${o("代理路由")}</span><strong title="${r(E)}">${r(E)}</strong></div>
          <div class="wx-drawer-kv"><span>${o("伪装时区")}</span><strong title="${r(v.timezone||u("跟随系统"))}">${r(v.timezone||u("跟随系统"))}</strong></div>
        </div>

        <div class="wx-drawer-section-title">${o("快捷操作")}</div>
        <div class="wx-drawer-actions">
          <button class="wx-drawer-btn" data-desktop-pin-id="${r(y)}" type="button">${Ot.has(y)?u("取消置顶"):u("置顶该账号")}</button>
          <button class="wx-drawer-btn" data-provider-id="${r(v.providerId)}" data-rename-uuid="${r(v.uuid)}" type="button">${o("编辑名称 / 代理 / Cookie")}</button>
          ${D?`<button class="wx-drawer-btn" data-provider-id="${r(v.providerId)}" data-toggle-lightweight-uuid="${r(v.uuid)}" data-lightweight-enabled="${h?"1":"0"}" type="button">${u(h?"切换网页隔离模式":"切换轻量原生对话")}</button>`:""}
          ${v.providerId!=="cue"&&(Oo(e.platform)||le(e.platform))?`<button class="wx-drawer-btn" data-provider-id="${r(v.providerId)}" data-copy-cookie-uuid="${r(v.uuid)}" type="button">${o("复制 Cookie")}</button>`:""}
          <button class="wx-drawer-btn" data-provider-id="${r(v.providerId)}" data-reload-uuid="${r(v.uuid)}" type="button">${o("刷新账号页面")}</button>
          <button class="wx-drawer-btn" data-provider-id="${r(v.providerId)}" data-relogin-uuid="${r(v.uuid)}" type="button">${o("清理会话并重登")}</button>
          ${v.providerId==="cue"?`<button id="cue-browser-login-btn" class="wx-drawer-btn" type="button" ${ye?"disabled":""}>${o("重新授权登录")}</button>
                 <button id="cue-toggle-paste-btn" class="wx-drawer-btn" type="button">${o("粘贴 Token / Cookie")}</button>
                 <button id="cue-logout-btn" class="wx-drawer-btn danger" type="button" ${ye?"disabled":""}>${o("退出当前账号")}</button>`:""}
          ${v.providerId==="xiaodou"?`<button id="xiaodou-logout-btn" class="wx-drawer-btn danger" type="button" ${ye?"disabled":""}>${o("退出当前账号")}</button>`:""}
          ${v.providerId==="dot"?`<button id="dot-browser-login-btn" class="wx-drawer-btn" type="button" ${ye?"disabled":""}>${o("重新授权登录")}</button>
                 <button id="dot-toggle-paste-btn" class="wx-drawer-btn" type="button">${o("粘贴回调 / Token")}</button>
                 <button id="dot-logout-btn" class="wx-drawer-btn danger" type="button" ${ye?"disabled":""}>${o("退出当前账号")}</button>`:""}
          ${v.providerId==="gemini"?`<button id="gemini-open-browser-btn" class="wx-drawer-btn" type="button" ${ye?"disabled":""}>${o("在外部浏览器打开")}</button>
                 <button id="gemini-toggle-paste-btn" class="wx-drawer-btn" type="button">${o("导入 / 更新 Cookie")}</button>
                 <button id="gemini-logout-btn" class="wx-drawer-btn danger" type="button" ${ye?"disabled":""}>${o("退出当前账号")}</button>`:""}
          <button class="wx-drawer-btn danger" data-provider-id="${r(v.providerId)}" data-remove-uuid="${r(v.uuid)}" type="button">${o("移除该账号")}</button>
        </div>
      </div>
    </aside>
  `}function kw(e){return e!=="windows"?"":`
    <div class="wx-win-controls">
      <button id="win-minimize-btn" class="wx-win-btn" title="${o("最小化")}" aria-label="${o("最小化")}" type="button">${B$}</button>
      <button id="win-maximize-btn" class="wx-win-btn" title="${o("最大化 / 还原")}" aria-label="${o("最大化")}" type="button">${N$}</button>
      <button id="win-close-btn" class="wx-win-btn close" title="${o("关闭")}" aria-label="${o("关闭")}" type="button">${bs}</button>
    </div>
  `}function lf(){return wn()?ft==="both"?`<button class="wx-hdr-btn icon-only" data-collapse-split-side="left" title="${o("收起左侧内容")}" aria-label="${o("收起左侧内容")}" type="button">${q$}</button>`:ft==="left"?`<button class="wx-hdr-btn icon-only" data-expand-split-side="right" title="${o("展开右侧社交")}" aria-label="${o("展开右侧社交")}" type="button">${ch}</button>`:"":""}function xw(e,n,s){if(De==="hub"||De==="broadcast"||De==="compare")return`
      <main class="wx-stage">
        <div class="wx-stage-split">
          <div class="wx-stage-primary">${De==="hub"?qf(e,"desktop",T=>ot(T)):De==="broadcast"?_f(e,"desktop",T=>ot(T)):Bf(e,"desktop",T=>ot(T))}</div>
        </div>
      </main>
    `;const l=ta(De);if(l){const L=it(e);return`
      <main class="wx-stage">
        <div class="wx-stage-split">
          <div class="wx-stage-primary">
            ${l.renderStage(L)}
          </div>
        </div>
      </main>
    `}const c=Gs(),v=no(e),m=v??e.activeAccount,f=s?void 0:Ui(e,e.activeAccount),$=s?void 0:Ui(e,m),I=s?void 0:Qi(e,m),k=s?e.groupChats.find(L=>L.id===e.activeGroupId)??e.groupChats[0]:void 0,E=!s&&!!f&&!ot(f)&&!v&&e.conflicts.length===0,y="";if(E&&f){const L=e.providers.find(N=>N.id===f.providerId)??n,T=Ya(f),G=Gt(e,f),Q=wl(e,f),X=Q?Q.pinnedNodeName?u("代理池: {0} · {1}",Q.poolName,Q.pinnedNodeName):u("代理池: {0}",Q.poolName):f.proxyUrl?u("独立代理"):"",S=f.providerId==="xiaodou"||(f.providerId==="hark"||f.providerId==="muse")&&(f.authState==="authenticated"||!!f.lightweightChat)?`
        <div class="wx-mode-seg" role="group" aria-label="${o("对话模式切换")}">
          <button class="wx-mode-opt" data-provider-id="${r(f.providerId)}" data-toggle-lightweight-uuid="${r(f.uuid)}" data-lightweight-enabled="0" title="${o("切换到轻量原生协议对话")}" type="button">${o("⚡ 协议")}</button>
          <span class="wx-mode-opt active">${o("网页")}</span>
        </div>
      `:`<span class="wx-stage-mode-pill webview">${o("网页隔离")}</span>`;return`
      <main class="wx-stage wx-stage-webview">
        <header class="wx-stage-header" data-wx-drag="1">
          <div class="wx-stage-title-wrap" data-wx-drag="1">
            ${Wl()}
            <span class="wx-hdr-presence ${G.state}" title="${r(G.label)}"></span>
            <span class="wx-stage-title">${r(at(f.alias))}</span>
            <span class="wx-brand-tag">${r(Fe(L))}</span>
            ${S}
            ${G.state==="limited"?`<button class="wx-limit-switch-btn" data-smart-switch-provider="${r(f.providerId)}" type="button" title="${o("当前账号已达限额，点击智能切到有余量的账号")}">${o("已限额{0} · 智能切号",G.resetText?` · ${r(G.resetText)}`:"")}</button>`:f.quotaText?`<span class="wx-stage-quota-pill ${T.status}">${r(oe(f.quotaText))}</span>`:""}
            ${X?`<span class="wx-stage-route-pill">${r(X)}</span>`:""}
          </div>
          <div class="wx-stage-actions">
            ${G.state==="offline"?`<button class="wx-hdr-btn icon-only danger" data-provider-id="${r(f.providerId)}" data-remove-uuid="${r(f.uuid)}" type="button" title="${o("移除该账号")}">${fn}</button>`:""}
            <button class="wx-hdr-btn icon-only" data-provider-id="${r(f.providerId)}" data-reload-uuid="${r(f.uuid)}" type="button" title="${o("刷新网页")}">${Ro}</button>
            <button id="desktop-drawer-toggle-btn" class="wx-hdr-btn icon-only ${c?"active":""}" type="button" title="${u(c?"收起详情面板":"展开详情面板")}">${zr}</button>
            ${lf()}
            ${y}
          </div>
        </header>
        <div class="wx-stage-split">
          <div class="wx-webview-mount-hole"></div>
          ${c?rf(e,n,!1):""}
        </div>
      </main>
    `}const h=s?!!k:!!($||I),w=s?Ay(e):Hw(e,n),D=lf(),C=h&&e.conflicts.length===0?`<button id="desktop-drawer-toggle-btn" class="wx-drawer-corner-btn ${c?"active":""}" type="button" title="${u(c?"收起详情面板":"展开详情面板")}">${zr}</button>`:"",x=C||D?`<div class="wx-stage-corner-actions">${C}${D}</div>`:"";return`
    <main class="wx-stage">
      <div class="wx-stage-split">
        <div class="wx-stage-primary ${C&&D?"has-split-corner-btn":""}">
          ${w}
          ${y}
          ${x}
        </div>
        ${c&&h&&e.conflicts.length===0?rf(e,n,s):""}
      </div>
    </main>
  `}function Jt(e,n){return!!(e&&e.providerId===n.providerId&&e.uuid===n.uuid)}function Ye(e,n){return e.providerId===n.providerId&&e.uuid===n.uuid}function le(e){return e==="android"||e==="ios"}function Xe(e){e&&(e.activeGroupId?qe="groups":(e.activeAccount||e.switchingAccount)&&(qe="provider"))}function sr(e){const n=(e??"").trim(),s=n.indexOf("#");if(s>0){const l=n.slice(0,s).trim(),c=n.slice(s+1).trim();return{baseUuid:l,roleUid:c||null}}return{baseUuid:n,roleUid:null}}function Fl(e){if(e.providerId==="cue"){const{baseUuid:n}=sr(e.uuid);return{providerId:e.providerId,uuid:n}}return e}function _t(e,n){if(!(e!=null&&e.accountErrors))return null;const s=Fl(n),l=e.accountErrors.find(c=>c.providerId===s.providerId&&c.uuid===s.uuid);return l&&l.message.trim()?l.message.trim():null}function rl(e,n){const s=e.providers.find(l=>l.id===n.providerId);return!(!s||!s.enabled||n.authState!=="authenticated"||typeof n.cookieExpiresAtMs=="number"&&n.cookieExpiresAtMs<=Date.now()||_t(e,n))}function aa(e){const n=new Date(e),s=l=>String(l).padStart(2,"0");return`${s(n.getHours())}:${s(n.getMinutes())}`}function jl(e){const n=new Date(e),s=new Date,l=aa(e),c=n.getFullYear()===s.getFullYear(),v=new Date(s.getFullYear(),s.getMonth(),s.getDate()).getTime(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime(),f=Math.round((v-m)/864e5);return f===0?l:f===1?u("昨天 {0}",l):c?u("{0}月{1}日 {2}",n.getMonth()+1,n.getDate(),l):u("{0}年{1}月{2}日 {3}",n.getFullYear(),n.getMonth()+1,n.getDate(),l)}function ny(e,n){if(e===null||n-e>=300*1e3)return!0;const s=new Date(e),l=new Date(n);return s.getFullYear()!==l.getFullYear()||s.getMonth()!==l.getMonth()||s.getDate()!==l.getDate()}function oy(){return`<div class="chat-user-avatar" aria-hidden="true">${Pl}</div>`}function Vi(e){return e.messages.some(n=>n.status==="needs_auth")}function bn(e){return e==="api"||e==="cli"}function Sw(e){const n=e.trim();if(!n)return!1;try{const l=new URL(n.includes("://")?n:`https://${n}`).hostname.toLowerCase();if(l==="localhost"||l==="127.0.0.1"||l==="::1"||l==="0.0.0.0"||l.endsWith(".local")||l.endsWith(".localhost")||/^10\./.test(l)||/^192\.168\./.test(l)||/^172\.(1[6-9]|2\d|3[01])\./.test(l))return!0}catch{}return!1}function Ri(e,n){var c,v;const s=(c=n.hostDeviceId)==null?void 0:c.trim();if(!s)return!1;const l=(v=e.localDeviceId)==null?void 0:v.trim();return l?s!==l:le(e.platform)}function iy(e,n){if(!Ri(e,n))return{isRemote:!1};const s=!!e.remoteControlSyncAllowed,l=s?(e.remoteHosts??[]).find(f=>f.deviceId===n.hostDeviceId):void 0,c=!!(s&&l&&Date.now()-l.lastSeenMs<=12e4),v=!!(s&&(l!=null&&l.remoteControlEnabled)),m=n.hostDeviceName||(l==null?void 0:l.deviceName)||u("远程电脑");return{isRemote:!0,allowed:s,hostName:m,online:c,remoteControlEnabled:v}}const Zs=new Set(["muse","hark","cue","xiaodou","dot","gemini"]);function Is(e,n){if(e==="muse")return"Muse";if(e==="hark")return"Hark";if(e==="cue")return"Cue";if(e==="xiaodou")return u("小豆");if(e==="dot")return"Dot";if(e==="gemini")return"Gemini";const s=n==null?void 0:n.providers.find(l=>l.id===e);return s?Fe(s):e}function Kn(e,n){return`${e}:${n}`}function Ki(e){return`${e.kind==="local_cli"?"cli":"api"}:${e.id}`}function sy(e,n=[]){const s=new Set(n);return e.accounts.filter(c=>{const v=Kn(c.providerId,c.uuid);return s.has(v)?!0:c.authState!=="logged_out"}).sort((c,v)=>{const m=c.authState==="authenticated"?0:1,f=v.authState==="authenticated"?0:1;if(m!==f)return m-f;const $=Zs.has(c.providerId)?0:1,I=Zs.has(v.providerId)?0:1;return $!==I?$-I:c.alias.localeCompare(v.alias)})}function rr(e,n){const s=n.indexOf(":");if(s<=0)return null;const l=n.slice(0,s).trim(),c=n.slice(s+1).trim();if(!c)return null;if(l==="api"||l==="cli"){const m=(e.externalAgents??[]).find($=>$.id===c);if(!m||le(e.platform)&&m.kind==="local_cli")return null;const f=m.kind==="local_cli"?"cli":"api";return{kind:"external",key:Ki(m),providerId:f,uuid:m.id,tag:f==="cli"?"CLI":"API",label:m.name}}const v=e.accounts.find(m=>m.providerId===l&&m.uuid===c);return v?{kind:"account",key:Kn(v.providerId,v.uuid),providerId:v.providerId,uuid:v.uuid,tag:Is(v.providerId,e),label:at(v.alias)}:null}function Fo(e){var c;const n=((c=e.settings.computerUse)==null?void 0:c.localBrainAgentKeys)??[],s=new Set,l=[];for(const v of n){const m=rr(e,v);m&&!s.has(m.key)&&(s.add(m.key),l.push(m.key))}return l}function ry(e){const n=le(e.platform);return(e.externalAgents??[]).filter(s=>!(s.kind!=="openai_api"||Ri(e,s)||n&&Sw(s.baseUrl)))}function lr(e){var c;const n=ry(e),s=(c=e.settings.computerUse)==null?void 0:c.localBrainAgentId;if(s){const v=n.find(m=>m.id===s);if(v)return v}const l=le(e.platform)?Ka:Wi;return n.find(v=>v.id===l)}function ly(e){const n=Fo(e),s=n.map(c=>rr(e,c)).filter(c=>!!c),l=lr(e);if(s.length===1&&!l)return`${s[0].tag} · ${s[0].label}`;if(s.length>0){const c=s.length+(l&&!n.includes(Ki(l))?1:0);return c===1?`${s[0].tag} · ${s[0].label}`:u("已选 {0} 个 Agent（{1} 等）",c,s[0].label)}return l?`${l.name} · ${l.model||u("已配置")}`:""}function To(e){return le(e.platform)?Ka:Wi}function dy(e){return Fo(e).map(s=>rr(e,s)).find(s=>!!s)??null}function cy(e){var f;const n=To(e);if((e.externalAgents??[]).some($=>$.id===n))return null;const s=Fo(e);if(s.length===0)return null;const l=s.map($=>rr(e,$)).filter($=>!!$);if(l.length===0)return null;const c=le(e.platform),v=l[0],m=v.kind==="account"&&v.providerId==="muse"?u("Muse 旁聊 · {0}",v.label):l.length>1?u("已选 {0} 个 Agent（{1} 等）",l.length,v.label):`${v.tag} · ${v.label}`;return{id:n,kind:"openai_api",name:u(c?"本机内置大脑":"内置大脑"),baseUrl:"",apiKey:"",model:m,command:"",args:[],workdir:null,createdAtMs:0,providerPreset:"brain-channel",supportsVision:!0,enableComputerUse:!c&&!!((f=e.settings.computerUse)!=null&&f.enabled),hostDeviceId:e.localDeviceId||null,hostDeviceName:null}}function jo(e){const n=[...e.externalAgents??[]],s=cy(e);return s&&n.unshift(s),n}function Rn(e,n){if(!n)return;const s=(e.externalAgents??[]).find(c=>c.id===n);if(s)return s;const l=cy(e);return l&&l.id===n?l:void 0}function zi(e,n){const s=iy(e,n);if(s.isRemote){const $=s.online?s.remoteControlEnabled?"ok":"warn":"offline",I=s.online?s.remoteControlEnabled?u("远程在线"):u("未开远程权限"):u("离线");return`<span class="ext-host-tag">💻 ${r(s.hostName)}</span><span class="ext-remote-pill ${$}">${r(I)}</span>`}const l=le(e.platform),c=To(e),v=lr(e),m=Fo(e),f=dy(e);if(n.id===c){const $=(f==null?void 0:f.kind)==="account"&&f.providerId==="muse"?`<span class="ext-remote-pill ok">${o("Muse 旁聊")}</span>`:(f==null?void 0:f.kind)==="account"?`<span class="ext-remote-pill ok">${o("协议直连")}</span>`:"";return`<span class="ext-local-pill">${o("本机大脑")}</span>${$}`}return l&&n.id===Wi?`<span class="ext-host-tag">💻 ${o("电脑端大脑")}</span>`:!l&&n.id===Ka?`<span class="ext-host-tag">📱 ${o("手机端大脑")}</span>`:(v==null?void 0:v.id)===n.id||m.includes(Ki(n))?`<span class="ext-local-pill">${o("本机大脑")}</span>`:n.hostDeviceId&&e.localDeviceId&&n.hostDeviceId===e.localDeviceId?`<span class="ext-local-pill">${o("本机")}</span>`:""}function Ui(e,n){if(!n||bn(n.providerId))return;const s=Fl(n);return e.accounts.find(l=>l.providerId===s.providerId&&l.uuid===s.uuid)}function Qi(e,n){if(!(!n||!bn(n.providerId)))return(e.externalAgents??[]).find(s=>s.id===n.uuid)}function rt(e,n){if(bn(n.providerId)){const I=Qi(e,n);return{key:n,isExternal:!0,ext:I,alias:(I==null?void 0:I.name)??n.uuid.slice(0,6),providerShort:n.providerId==="api"?"API":"CLI",loggedOut:!I,pageError:null,warm:!!I}}const s=Ui(e,n),l=e.providers.find(I=>I.id===n.providerId),c=!s||!dn(n.providerId)&&s.authState==="logged_out",{roleUid:v}=n.providerId==="cue"?sr(n.uuid):{roleUid:null},m=v?((s==null?void 0:s.cueAgents)??[]).find(I=>I.agentUid===v):void 0,f=(s==null?void 0:s.alias)??n.uuid.slice(0,6),$=m!=null&&m.name?`${m.name}·${f}`:f;return{key:n,isExternal:!1,acc:s,alias:$,providerShort:(l==null?void 0:l.shortName)??n.providerId.toUpperCase(),loggedOut:c,pageError:c?null:_t(e,n),warm:e.warmAccounts.some(I=>Ye(I,Fl(n)))}}function ya(e,n){if(n.providerId==="api")return{id:"api",label:"OpenAI API"};if(n.providerId==="cli")return{id:"cli",label:u("本地 CLI")};const s=e.providers.find(l=>l.id===n.providerId);return{id:(s==null?void 0:s.id)??n.providerId,label:(s==null?void 0:s.shortName)??n.providerId.toUpperCase()}}function Js(e,n){const s=new Map;for(const v of n){const m=ya(e,v.key);let f=s.get(m.id);f||(f={...m,items:[]},s.set(m.id,f)),f.items.push(v)}const l=[...e.providers.map(v=>v.id),"api","cli"],c=[];for(const v of l){const m=s.get(v);m&&m.items.length>0&&(c.push(m),s.delete(v))}for(const v of s.values())v.items.length>0&&c.push(v);return c}function Ma(e,n){var s;if(n.sender&&bn(n.sender.providerId))return((s=Qi(e,n.sender))==null?void 0:s.name)||n.senderName;if(n.sender){const l=rt(e,n.sender);if(l.acc)return l.alias}return n.senderName}const go=new Map,is=new Set;function Iw(e){if(!e.startsWith("data:image/png;base64,"))return!1;try{const n=e.slice(22,150),s=n.length%4===0?n:n.slice(0,n.length-n.length%4);return atob(s).includes("acTL")}catch{return!1}}function Aw(e,n,s,l){const c=Math.min(n,s),v=(n-c)/2,m=(s-c)/2;let f=c,$=null;if(f>l*2){let E=Math.max(l,Math.round(f/2));const y=document.createElement("canvas");y.width=E,y.height=E;const h=y.getContext("2d");if(h)for(h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.drawImage(e,v,m,c,c,0,0,E,E),$=y,f=E;f>l*2;){E=Math.max(l,Math.round(f/2));const w=document.createElement("canvas");w.width=E,w.height=E;const D=w.getContext("2d");if(!D)break;D.imageSmoothingEnabled=!0,D.imageSmoothingQuality="high",D.drawImage($,0,0,f,f,0,0,E,E),$=w,f=E}}const I=document.createElement("canvas");I.width=l,I.height=l;const k=I.getContext("2d");return k&&(k.imageSmoothingEnabled=!0,k.imageSmoothingQuality="high",$?k.drawImage($,0,0,f,f,0,0,l,l):k.drawImage(e,v,m,c,c,0,0,l,l)),I}function Cw(e){if(go.has(e)||is.has(e))return;is.add(e);const n=new Image;n.onload=()=>{try{const s=n.naturalWidth||n.width||192,l=n.naturalHeight||n.height||192,c=Math.max(128,Math.min(256,Math.min(s,l))),v=Aw(n,s,l,c),m=v.getContext("2d");if(!m)throw new Error("no ctx");const f=m.getImageData(0,0,c,c),$=f.data;let I=0,k=0;const E=h=>$[h+3]>20&&Math.max($[h],$[h+1],$[h+2])<=20;for(let h=0;h<c;h++)for(const w of[0,c-1]){const D=(w*c+h)*4;$[D+3]>20&&(I++,E(D)&&k++)}for(let h=1;h<c-1;h++)for(const w of[0,c-1]){const D=(h*c+w)*4;$[D+3]>20&&(I++,E(D)&&k++)}let y=e;if(I>=8&&k/I>=.65){const h=c*c,w=new Uint8Array(h),D=new Int32Array(h);let C=0,x=0;const L=(_,U)=>{const R=U*c+_;if(w[R])return;const F=R*4;if($[F+3]===0){w[R]=1,D[x++]=R;return}const ae=Math.max($[F],$[F+1],$[F+2]),ne=Math.min($[F],$[F+1],$[F+2]);ae<=18&&ae-ne<=14&&(w[R]=1,D[x++]=R)};for(let _=0;_<c;_++)L(_,0),L(_,c-1);for(let _=1;_<c-1;_++)L(0,_),L(c-1,_);for(;C<x;){const _=D[C++],U=_%c,R=(_-U)/c;$[_*4+3]=0,U>0&&L(U-1,R),U+1<c&&L(U+1,R),R>0&&L(U,R-1),R+1<c&&L(U,R+1)}const T=new Uint8Array(h);let G=c,Q=c,X=-1,p=-1;for(let _=0;_<c;_++)for(let U=0;U<c;U++){const R=_*c+U,F=R*4;if(!w[R]&&$[F+3]>0&&(U>0&&w[R-1]||U+1<c&&w[R+1]||_>0&&w[R-c]||_+1<c&&w[R+c])){T[R]=1;const ne=Math.max($[F],$[F+1],$[F+2]);ne<=46&&($[F+3]=Math.round($[F+3]*Math.max(.08,(ne-12)/36)))}}for(let _=0;_<c;_++)for(let U=0;U<c;U++){const R=_*c+U,F=R*4;if(!w[R]&&!T[R]&&$[F+3]>0&&(U>0&&T[R-1]||U+1<c&&T[R+1]||_>0&&T[R-c]||_+1<c&&T[R+c])){const ne=Math.max($[F],$[F+1],$[F+2]);ne<=32&&($[F+3]=Math.round($[F+3]*Math.max(.45,(ne-8)/28)))}$[F+3]>24&&(U<G&&(G=U),_<Q&&(Q=_),U>X&&(X=U),_>p&&(p=_))}m.putImageData(f,0,0);const S=document.createElement("canvas");S.width=c,S.height=c;const N=S.getContext("2d");if(N&&X>=G&&p>=Q){N.imageSmoothingEnabled=!0,N.imageSmoothingQuality="high";const _=(G+X+1)/2,U=(Q+p+1)/2,R=Math.max(X-G+1,p-Q+1,Math.round(c*.4)),F=Math.min(c,Math.round(R*1.12)),ae=F/2,ne=Math.max(0,Math.floor(_-ae)),ee=Math.max(0,Math.floor(U-ae)),z=Math.min(c,Math.ceil(_+ae)),me=Math.min(c,Math.ceil(U+ae)),ve=Math.max(1,z-ne),ie=Math.max(1,me-ee),fe=c/F;N.drawImage(v,ne,ee,ve,ie,(ne-(_-ae))*fe,(ee-(U-ae))*fe,ve*fe,ie*fe);const pe=S.toDataURL("image/webp",.92)||S.toDataURL("image/png");pe.startsWith("data:image/")&&(y=pe)}}go.size>64&&go.clear(),go.set(e,y),y!==e&&document.querySelectorAll("img").forEach(h=>{h.getAttribute("src")===e&&(h.src=y)})}catch{go.set(e,e)}finally{is.delete(e)}},n.onerror=()=>{is.delete(e)},n.src=e}function Ja(e){if(e!=null&&e.avatarUrl){if(e.providerId==="muse"&&e.avatarUrl.startsWith("data:image/")&&!Iw(e.avatarUrl)){const n=go.get(e.avatarUrl);if(n)return n;Cw(e.avatarUrl)}return e.avatarUrl}if((e==null?void 0:e.providerId)==="dot")return"/logos/dot.png"}function cn(e,n,s,l="",c){var $;if(c){const I=c==="openai_api"?"ext-api":"ext-cli",k=c==="openai_api"?"API":"CLI";return`<div class="avatar ${I} ${r(l)}">${k}</div>`}const v=Ja(n),m=n?n.providerId:"custom",f=(($=Array.from(((n==null?void 0:n.alias)||s).trim())[0])==null?void 0:$.toUpperCase())||"#";return v?`<div class="avatar has-photo ${r(l)}"><img src="${r(v)}" class="avatar-photo" alt="" draggable="false" data-avatar-fallback="${r(f)}" /></div>`:`<div class="avatar ${m} ${r(l)}">${r(f)}</div>`}function no(e){return e.switchingAccount??xa}function Ct(e,n=""){var I;const s=kt(e)?"icon-unsupported":"",l=P$[e.id];if(l){const k=`${n} ${l.fullBleed?"full-bleed":""} ${l.monoDark?"mono-dark-logo":""} ${s}`.trim();return`<img src="${l.src}" alt="${r(e.shortName)}" class="${k}" draggable="false" />`}const c=Fy(e,n);if(c)return c;const v=((I=Array.from(e.shortName.trim())[0])==null?void 0:I.toUpperCase())||"A",m=e.isCustom?mh(e.id):"",f=m?` style="background:${m};color:#fff"`:"",$=`group-provider-tag ${n} ${s}`.trim();return`<span class="${r($)}"${f}>${r(v)}</span>`}function Tr(e,n){var c;if(n.id==="api")return'<span class="cat-ext-icon ext-api" aria-hidden="true">API</span>';if(n.id==="cli")return'<span class="cat-ext-icon ext-cli" aria-hidden="true">&gt;_</span>';const s=e.providers.find(v=>v.id===n.id);if(s)return Ct(s,"cat-logo-img");const l=((c=Array.from(n.label.trim())[0])==null?void 0:c.toUpperCase())||"A";return`<span class="group-provider-tag">${r(l)}</span>`}function $n(e){if(e.autoAlias)return"@";const n=e.alias.trim(),s=Array.from(n)[0];return s?s.toUpperCase():"#"}function Ys(e){const n=e.trim().match(/^(.*?)\s*[（(]([^）)]+)[）)]\s*$/);return n&&n[1].trim()?{main:n[1].trim(),note:n[2].trim()}:{main:e.trim(),note:null}}function Ya(e){var n,s;if(e.quotaDetail){const l=e.quotaDetail,c=l.planUsedPercent,v=l.planValue||"",m=c!==null&&c>=100||v.includes("用尽")||v.includes("DEPLETED"),f=!m&&(c!==null&&c>=85||v.includes("偏低")||v.includes("LOW")),$=!!(l.extraLabel||l.extraValue||l.extraUsedPercent!==null),I=l.extraUsedPercent,k=l.extraValue||"",E=$&&(I!==null&&I>=100||k.includes("用尽")||k.includes("耗尽")||k.includes("DEPLETED")||/剩余\s*0(\s|个|口|$)/.test(k)),y=$&&!E&&(I!==null&&I>=85||k.includes("偏低")||k.includes("LOW"));return l.extraLabel&&/月|周|monthly|weekly/i.test(l.extraLabel)?m?{status:"critical",label:/5小时|5h/i.test(l.planLabel)?u("已限额"):u("日满"),extraDepleted:E}:E?{status:"critical",label:l.extraLabel&&/周|weekly/i.test(l.extraLabel)?u("周满"):u("月满"),extraDepleted:E}:f||y?{status:"low",label:u("偏低"),extraDepleted:E}:{status:"normal",label:"",extraDepleted:E}:m?!$||E?{status:"critical",label:u("用尽"),extraDepleted:E}:y?{status:"low",label:u("偏低"),extraDepleted:E}:{status:"extra",label:u("用额外"),extraDepleted:E}:f?!$||E?{status:"low",label:u("偏低"),extraDepleted:E}:{status:"normal",label:"",extraDepleted:E}:{status:"normal",label:"",extraDepleted:E}}return e.quotaPercent===0||(n=e.quotaText)!=null&&n.includes("用尽")?{status:"critical",label:u("用尽"),extraDepleted:!1}:typeof e.quotaPercent=="number"&&e.quotaPercent<=15||(s=e.quotaText)!=null&&s.includes("偏低")?{status:"low",label:u("偏低"),extraDepleted:!1}:{status:"normal",label:"",extraDepleted:!1}}function ll(e,n){if(e.authState==="logged_out"||n)return{tier:0,score:-1,available:!1};const s=Ya(e);if(s.status==="critical")return{tier:1,score:0,available:!1};const l=e.quotaDetail;if(l){if(l.planUsedPercent===null&&/无限|UNLIMITED/i.test(l.planValue))return{tier:6,score:100,available:!0};const c=!!(l.extraLabel&&/月|周|monthly|weekly/i.test(l.extraLabel));if(s.status==="extra")return{tier:2,score:200+(typeof l.extraUsedPercent=="number"?Math.max(0,100-l.extraUsedPercent):50),available:!0};let v=typeof l.planUsedPercent=="number"?Math.max(0,100-l.planUsedPercent):typeof e.quotaPercent=="number"?e.quotaPercent:50;return c&&typeof l.extraUsedPercent=="number"&&(v=Math.min(v,Math.max(0,100-l.extraUsedPercent))),{tier:s.status==="low"?3:5,score:v,available:!0}}return typeof e.quotaPercent=="number"?{tier:s.status==="low"?3:5,score:e.quotaPercent,available:!0}:e.authState==="authenticated"?{tier:4,score:50,available:!0}:{tier:2,score:50,available:!0}}function df(e,n,s){const l=ll(e,s?_t(s,e):null),c=ll(n,s?_t(s,n):null);return c.tier!==l.tier?c.tier-l.tier:c.score-l.score}function Vl(e){const n=(e??"").trim();if(!n)return"";const s=n.match(/^(?:每周限额将在|周限额重置时间[:：]?|将在)\s*(.+?)\s*$/);if(s&&s[1]){const l=s[1].trim(),c=l.endsWith("重置")?l:u("{0}重置",l);return oe(c)}return oe(n)}function uy(e,n){if(!e.extraLabel&&!e.extraValue&&e.extraUsedPercent===null)return null;const s=e.extraLabel&&/月|monthly/i.test(e.extraLabel)?u("月"):e.extraLabel&&/周|weekly/i.test(e.extraLabel)?u("周"):u("额外");if(n)return u("{0} 100% · 已耗尽",s);const l=Ys(e.extraValue??""),c=typeof e.extraUsedPercent=="number"?`${e.extraUsedPercent}%`:oe(l.main.replace(/^已使用\s*/,"").trim()),v=l.note?l.note.replace(/个?口令$/,"").replace(/\s*tokens?$/i,"").trim():"",m=v.match(/^剩余\s*(.+)$/),f=m?u("余 {0}",m[1].trim()):oe(v);return c&&f?`${s} ${c} · ${f}`:f?`${s} · ${f}`:c?`${s} ${c}`:e.extraLabel?oe(e.extraLabel):u("额外额度")}function di(e){const n=new Date(e),s=l=>String(l).padStart(2,"0");return`${n.getFullYear()}-${s(n.getMonth()+1)}-${s(n.getDate())} ${s(n.getHours())}:${s(n.getMinutes())}`}function Wa(e){if(dn(e.providerId)||e.authState==="logged_out")return null;if(typeof e.cookieExpiresAtMs=="number"){const n=e.cookieExpiresAtMs-Date.now(),s=di(e.cookieExpiresAtMs);if(n<=0)return{tone:"expired",shortText:u("Cookie 已过期"),detailText:u("Cookie 已于 {0} 过期（需重新登录或刷新）",s),tooltip:u("Cookie 过期时间：{0}",s)};const l=Math.floor(n/864e5),c=Math.floor(n%864e5/36e5),v=Math.max(1,Math.floor(n%36e5/6e4)),m=l>=365?u("Cookie 约 {0} 年",(l/365).toFixed(1).replace(/\.0$/,"")):l>=1?u("Cookie 剩 {0} 天",l):c>=1?u("Cookie 剩 {0} 小时",c):u("Cookie 剩 {0} 分钟",v),f=l>=1&&c>0?u("{0} 天 {1} 小时",l,c):l>=1?u("{0} 天",l):c>=1?u("{0} 小时 {1} 分钟",c,v):u("{0} 分钟",v);return{tone:n<=24*36e5?"critical":n<=7*864e5?"warn":"normal",shortText:m,detailText:u("Cookie 有效期至 {0}（剩余 {1}）",s,f),tooltip:u("Cookie 有效期至 {0}",s)}}return e.cookieSessionOnly?{tone:"session",shortText:u("仅本次会话有效"),detailText:u("会话级 Cookie（关闭应用后可能需重新登录）"),tooltip:u("浏览器会话级 Cookie，未设置固定过期时间")}:null}function Kl(e,n,s){const l=typeof e.planUsedPercent=="number"?`${e.planUsedPercent}%`:oe(Ys(e.planValue).main),c=typeof e.planUsedPercent=="number"?Math.max(0,Math.min(100,e.planUsedPercent)):null,v=c!==null?`<div class="quota-bar-track ${n}"><div class="quota-bar-fill ${n} ${c>0?"has-fill":""}" style="width:${c}%"></div></div>`:'<div class="quota-compact-spacer"></div>',m=oe(e.planSubtext??""),f=Vl(e.planSubtext??null),$=uy(e,s),I=[e.extraLabel?oe(e.extraLabel):"",e.extraValue?oe(e.extraValue):"",e.extraSubtext?oe(e.extraSubtext):""].filter(Boolean).join(" · "),k=f||$?`
        <div class="quota-compact-meta">
          <span class="quota-sub-text" title="${r(m)}">${r(f)}</span>
          ${$?`<span class="quota-extra-pill ${n}" title="${r(I)}">${r($)}</span>`:""}
        </div>
      `:"";return`
    <div class="quota-compact-main">
      <span class="quota-plan-label ${n}">${r(oe(e.planLabel))}</span>
      ${v}
      <span class="quota-val ${n}">${r(l)}</span>
    </div>
    ${k}
  `}function zn(e,n,s){const l=e.dataset.chatScrollKey;delete e.dataset.userInteracted,e.scrollTop=n,e.dataset.progScrollExpected=String(e.scrollTop),l&&e.clientHeight>0&&(yn[l]={scrollTop:s?e.scrollTop:n,atBottom:s})}function cf(e){const n=e.closest(".group-messages[data-chat-scroll-key]");if(!n||n.clientHeight<=0)return;const s=n.dataset.chatScrollKey;if(!s)return;const l=yn[s];Rt.has(s)||!l||l.atBottom?zn(n,n.scrollHeight,!0):n.dataset.userScrolled!=="1"&&zn(n,l.scrollTop,!1)}function py(){document.querySelectorAll(".group-messages[data-chat-scroll-key]").forEach(e=>{const n=e.dataset.chatScrollKey;if(!n)return;const s=()=>{e.dataset.userInteracted="1"};e.addEventListener("wheel",s,{passive:!0}),e.addEventListener("touchstart",s,{passive:!0}),e.addEventListener("pointerdown",s,{passive:!0}),e.addEventListener("scroll",()=>{const l=e.dataset.progScrollExpected;if(e.dataset.userInteracted!=="1"&&l!==void 0&&Math.abs(e.scrollTop-Number(l))<=2){delete e.dataset.progScrollExpected;return}if(delete e.dataset.progScrollExpected,e.dataset.userInteracted!=="1")return;e.dataset.userScrolled="1";const c=e.scrollHeight-e.scrollTop-e.clientHeight<=96;yn[n]={scrollTop:e.scrollTop,atBottom:c},c||Rt.delete(n)})}),document.querySelectorAll(".group-messages img.group-media-img").forEach(e=>{const n=()=>{if(e.naturalWidth>0&&e.naturalHeight>0){const s=f$(e.naturalWidth,e.naturalHeight),l=e.dataset.dimKey;l&&jf.set(l,s),(!e.style.width||!e.style.height)&&(e.style.width=`${s.width}px`,e.style.height=`${s.height}px`),cf(e)}};e.complete&&e.naturalWidth>0&&n(),e.addEventListener("load",n)}),document.querySelectorAll(".group-messages video.group-media-video").forEach(e=>{const n=()=>cf(e);e.readyState>=1&&n(),e.addEventListener("loadedmetadata",n)})}function Ew(){document.querySelectorAll(".group-messages[data-chat-scroll-key]").forEach(e=>{const n=e.dataset.chatScrollKey;if(!n||e.clientHeight<=0||yn[n]&&e.dataset.userScrolled!=="1")return;const s=e.scrollHeight-e.scrollTop-e.clientHeight<=96;yn[n]={scrollTop:e.scrollTop,atBottom:s}})}function Pw(){if(document.querySelectorAll(".group-messages[data-chat-scroll-key]").forEach(e=>{const n=e.dataset.chatScrollKey;if(!n)return;const s=yn[n],l=Rt.has(n);l||!s||s.atBottom?(zn(e,e.scrollHeight,!0),l&&e.clientHeight>0&&Rt.delete(n),e.clientHeight>0&&requestAnimationFrame(()=>{var c;e.isConnected&&e.dataset.userScrolled!=="1"&&(((c=yn[n])==null?void 0:c.atBottom)??!0)&&e.scrollHeight-e.scrollTop-e.clientHeight>2&&zn(e,e.scrollHeight,!0)})):zn(e,s.scrollTop,!1)}),bi){const e=bi,n=document.querySelector(`.group-msg[data-msg-id="${CSS.escape(e)}"]`);n&&(bi=null,n.scrollIntoView({behavior:"smooth",block:"center"}),n.classList.add("is-search-hit"),window.setTimeout(()=>{n.classList.remove("is-search-hit")},2200))}}function Qn(e=!0){if(!b)return;const n=document.querySelector(".account-list");n&&(qe==="groups"?Vh=n.scrollTop:gn[b.selectedProviderId]=n.scrollTop);const s=document.querySelector(".mobile-im-scroll");s&&(gn[`mobile:${lt}`]=s.scrollTop);const l=document.querySelector(".wx-list-scroll");l&&(gn[`desktop:${De}`]=l.scrollTop);const c=document.querySelector(".wx-chat-filter-bar");if(c&&(Rl=c.scrollLeft),Ew(),e){const v=document.querySelector(".inline-modal");v&&(Fs=v.scrollTop);const m=document.querySelector(".group-member-picker");m&&(js=m.scrollTop);const f=document.querySelector(".modal-card");f&&(Vs=f.scrollTop);const $={};for(const I of Kh){const k=document.querySelector(I);k&&($[I]=k.scrollTop)}Ni=$}else Fs=0,js=0,Vs=0,Ni={}}function Tt(){if(!b)return;Xh=Date.now()+180;const e=document.querySelector(".account-list");e&&(e.scrollTop=qe==="groups"?Vh:gn[b.selectedProviderId]??0);const n=document.querySelector(".mobile-im-scroll");n&&(n.scrollTop=gn[`mobile:${lt}`]??0);const s=document.querySelector(".wx-list-scroll");s&&(s.scrollTop=gn[`desktop:${De}`]??0);const l=document.querySelector(".wx-chat-filter-bar");if(l&&(l.scrollLeft=Rl),Pw(),a.kind!=="none"){const c=document.querySelector(".inline-modal");c&&(c.scrollTop=Fs);const v=document.querySelector(".group-member-picker");v&&(v.scrollTop=js);const m=document.querySelector(".modal-card");m&&(m.scrollTop=Vs);for(const f of Kh){const $=Ni[f];if(typeof $=="number"){const I=document.querySelector(f);I&&(I.scrollTop=$)}}}}function B(){M()}function As(e){if(!Number.isFinite(e)||e<=0)return"0 B";const n=["B","KB","MB","GB"];let s=0,l=e;for(;l>=1024&&s<n.length-1;)l/=1024,s+=1;return s===0?`${Math.round(l)} B`:`${l.toFixed(1)} ${n[s]}`}function my(e){if(e.stage==="verifying")return u("校验中");if(e.stage==="installing")return u("正在替换");if(e.stage==="ready")return u("完成");if(e.stage==="needs_permission")return u("待授权");const n=typeof e.percent=="number"?`${e.percent}%`:"",s=e.total?`${As(e.downloaded)} / ${As(e.total)}`:e.downloaded>0?As(e.downloaded):"";return n&&s?`${n} · ${s}`:n||s}async function qo(e){var n;if(!(he.checking||he.installing)){he.checking=!0,e||(he.error=null,he.outcomeStatus=null,he.outcomeMessage=null,a.kind==="update"&&B());try{const s=await O("check_for_updates");he.result=s,he.error=null,he.lastCheckedAt=Date.now(),he.lastFailedAt=0}catch(s){he.lastFailedAt=Date.now(),e||(he.error=String(s))}finally{he.checking=!1,(!e||(n=he.result)!=null&&n.hasUpdate||a.kind==="update")&&B()}}}async function ss(){var s;if(he.checking||he.installing)return;const e=Date.now();if(he.lastCheckedAt===0){(he.lastFailedAt===0||e-he.lastFailedAt>=120*1e3)&&await qo(!0);return}const n=(s=he.result)!=null&&s.hasUpdate?7200*1e3:1800*1e3;e-he.lastCheckedAt>=n&&await qo(!0)}async function Dw(){const e=he.result;if(!(!(e!=null&&e.downloadUrl)||he.checking||he.installing)){he.installing=!0,he.error=null,he.outcomeStatus=null,he.outcomeMessage=null,Ks="downloading",he.progress={stage:"downloading",downloaded:0,total:e.size,percent:0,message:u("正在准备下载...")},B();try{const n=await O("download_and_install_update",{request:{version:e.latestVersion,downloadUrl:e.downloadUrl,sha256:e.sha256,filename:e.filename}});he.outcomeStatus=n.status,he.outcomeMessage=n.message}catch(n){he.error=String(n)}finally{he.installing=!1,B()}}}function zl(e){return e.kind==="none"?!1:e.kind==="update"?he.installing:e.kind==="add"||e.kind==="rename"||e.kind==="group"||e.kind==="group-knowledge"||e.kind==="brain"||e.kind==="external-agents"||e.kind==="custom-provider"||e.kind==="prompt-templates"||e.kind==="note-editor"?!!e.saving:e.kind==="settings"?!!(e.saving||e.bridgeSaving||e.imSaving):e.kind==="sync"?!!(e.lanShareBusy||e.lanPullBusy||e.lanScanBusy||e.webdavTestBusy||e.webdavPushBusy||e.webdavPullBusy||e.webdavAutoSaving||e.selfHostedAuthBusy||e.selfHostedPullEventsBusy||e.selfHostedDevicesBusy||e.selfHostedLogoutBusy||e.selfHostedRevokingId||e.cloudConfigQrBusy||e.cloudConfigImportBusy||e.fileExportBusy||e.fileImportBusy):!1}let Ql=null;typeof document<"u"&&document.addEventListener("pointerdown",e=>{var s;const n=(s=e.target)==null?void 0:s.closest("button, .wx-rail-btn, .wx-rail-util-btn, .account-row, [role='button']");n&&!n.closest(".inline-modal")&&(Ql=n.getBoundingClientRect())},!0);async function Zl(){const e=Zr.pop();if(e){await ue(e,{preserveReturnStack:!0});return}if(b&&!le(b.platform)){const n=document.querySelector(".wx-desktop > .inline-modal .modal-card");n&&await u$(n,Ql)}await ue({kind:"none"})}async function ue(e,n){var f,$,I,k;if(a.kind==="sync"&&e.kind!=="sync"&&a.lanShareInfo&&O("stop_lan_sync_share").catch(()=>{}),!(n!=null&&n.preserveReturnStack)){const E=a.kind==="cue-auth"||a.kind==="notes-mobile",y=e.kind==="media-preview"||e.kind==="note-picker"||e.kind==="note-editor";E&&y?Zr.push(a):e.kind==="none"&&(Zr=[])}const s=a.kind,l=s!=="none",c=e.kind!=="none";if(c&&Ca(),s==="cue-auth"&&e.kind!=="cue-auth"&&(ye=!1,la=!1),e.kind!==s){if(s==="settings"&&a.kind==="settings"&&e.kind!=="settings"){ia+=1,ul();const E=ma((f=b==null?void 0:b.settings)==null?void 0:f.uiZoomPercent);a.uiZoomPercent!==E&&wi(E,!1)}Ws=c,Fs=0,js=0,Vs=0,Ni={}}const v=l,m=c;if(a=e,v!==m){ol=m,il=!0;try{const E=await O("set_modal_active",{active:m});ka(E)}catch(E){b&&(b={...b,notice:String(E)})}finally{il=!1}}if(M(),e.kind==="add"||e.kind==="rename"){const E=document.querySelector("#modal-alias-input");E&&(E.focus(),E.select())}else if(e.kind==="group"){const E=document.querySelector("#modal-group-name-input");E&&(E.focus(),E.select())}else e.kind==="group-knowledge"?($=document.querySelector("#modal-group-context-input"))==null||$.focus():e.kind==="settings"?(I=document.querySelector("#modal-shortcut-input"))==null||I.focus():(e.kind==="remove"||e.kind==="delete-group")&&((k=document.querySelector("#modal-confirm-btn"))==null||k.focus())}let rs=0;async function de(e,n={},s=null){const l=e==="switch_account"||e==="select_group_chat"||e==="select_provider",c=e==="send_group_message";if(l){const v=++rs;Qn(),s&&(xa=s,b&&(b={...b,activeAccount:null}),M(),Tt());try{const m=await O(e,n);return v!==rs||ka(m)&&Xe(b),!0}catch(m){return v===rs&&b&&(b={...b,notice:String(m)}),!1}finally{v===rs&&(xa=null,M(),Tt())}}if(c){Qn();try{const v=await O(e,n);return ka(v)&&Xe(b),!0}catch(v){return b&&(b={...b,notice:String(v)}),!1}finally{M(),Tt()}}if(Sa)return!1;Sa=!0,Qn(),s&&(xa=s,b&&(b={...b,activeAccount:null}),M(),Tt());try{const v=await O(e,n);return ka(v)&&Xe(b),!0}catch(v){return e==="add_account"&&a.kind==="add"||e==="rename_account"&&a.kind==="rename"||e==="clear_account_data"&&a.kind==="rename"||e==="import_account_cookies"&&a.kind==="rename"||(e==="create_group_chat"||e==="update_group_chat")&&a.kind==="group"||(e==="update_group_knowledge"||e==="reset_group_thread_binding"||e==="plugin:pro|save_group_relay_template"||e==="plugin:pro|delete_group_relay_template"||e==="plugin:pro|update_group_automation"||e==="plugin:pro|trigger_group_daily_report")&&a.kind==="group-knowledge"||(e==="upsert_external_agent"||e==="delete_external_agent")&&(a.kind==="external-agents"||a.kind==="brain")||e==="update_app_settings"&&a.kind==="settings"?a.error=String(v):b&&(b={...b,notice:String(v)}),!1}finally{xa=null,Sa=!1,M(),Tt()}}function Lw(e){return e.providers.find(n=>n.id===e.selectedProviderId)??e.providers[0]}function Mw(){const e=he.result,n=e?e.currentVersion:"...",s=!!(e!=null&&e.hasUpdate),l=s?u("发现新版本 v{0}",r(e.latestVersion)):u("检查更新"),c=e?`
      <div class="update-version-row">
        <span class="update-version-pill">${o("当前 v{0}",r(n))}</span>
        ${s?`<span>→</span><span class="update-version-pill latest">${o("最新 v{0}",r(e.latestVersion))}</span>`:""}
        ${e.size?`<span class="update-size-label">${r(As(e.size))}</span>`:""}
      </div>
    `:`<div class="modal-desc">${o("正在连接 GitHub Releases 检查版本信息...")}</div>`;let v="";if(he.checking&&!e)v=`
      <div class="update-progress-wrap">
        <div class="update-progress-track"><div class="update-progress-fill indeterminate"></div></div>
      </div>
    `;else if(e){const y=e.releaseNotes.trim();s?(v+=`<div class="update-notes">${r(y||u("包含稳定性改进与问题修复。"))}</div>`,e.downloadUrl||(v+=`<div class="modal-desc">${o("当前发布尚未包含本平台自动安装包，请点击「发布页」手动下载。")}</div>`)):v+=`<div class="modal-desc">${r(y||u("当前已是最新版本。"))}</div>`}const m=he.progress;if(m&&m.stage!=="error"&&(he.installing||he.outcomeStatus==="restarting"||m.stage==="ready")){Ks=m.stage;const y=m.percent===null,h=y?"":`style="width:${Math.max(0,Math.min(100,m.percent))}%"`;v+=`
      <div class="update-progress-wrap">
        <div class="update-progress-meta">
          <span id="update-progress-text">${r(oe(m.message))}</span>
          <span id="update-progress-pct" class="update-progress-pct">${r(my(m))}</span>
        </div>
        <div class="update-progress-track">
          <div id="update-progress-bar" class="update-progress-fill ${y?"indeterminate":""}" ${h}></div>
        </div>
      </div>
    `}he.outcomeMessage&&(v+=`<div class="update-outcome-box">${r(oe(he.outcomeMessage))}</div>`),he.error&&(v+=`<div class="update-error-box">${r(oe(he.error))}</div>`);const $=s&&!!(e!=null&&e.downloadUrl),I=he.checking||he.installing||he.outcomeStatus==="restarting",k=$?`<button id="update-install-btn" class="btn primary" type="button" ${I?"disabled":""}>${he.installing?u("更新中..."):he.outcomeStatus==="needs_permission"?u("已授权，继续安装"):(b==null?void 0:b.platform)==="ios"?u("前往下载 IPA"):u("立即下载并更新")}</button>`:`<button id="update-recheck-btn" class="btn primary" type="button" ${I?"disabled":""}>${he.checking?u("检查中..."):u("重新检查")}</button>`,E=e!=null&&e.releasePageUrl?`<button id="update-open-page-btn" class="btn" type="button">${o("发布页")}</button>`:"";return`
    <div class="${tt()}" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-title">${l}</div>
        ${c}
        ${v}
        <div class="modal-footer">
          <button id="modal-cancel-btn" class="btn" type="button" ${he.installing?"disabled":""}>${o("关闭")}</button>
          <button id="update-community-btn" class="btn" type="button">${o("交流群")}</button>
          ${E}
          ${k}
        </div>
      </div>
    </div>
  `}function Oo(e){return e==="macos"||e==="windows"||e==="ios"||e==="android"}function vy(e,n,s,l){return e===0&&!l?u("暂无可用成员，请先登录网页账号或添加 API / CLI 成员。"):n>0?u("已自动过滤 {0} 个未登录或登录失效网页账号（已选 {1}/30）。",n,s):u("支持网页账号与 API / CLI 混合协同（已选 {0}/30）。",s)}function qr(e,n){var l,c,v,m,f,$,I,k,E,y,h,w,D,C,x,L,T,G,Q,X;const s=e.platform;if(a.kind==="none"){if(!le(s)){const p=it(e);for(const S of $a()){const N=(l=S.renderModal)==null?void 0:l.call(S,p);if(N)return N}}return""}if(a.kind==="update")return Mw();if(a.kind==="community")return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div class="modal-title">Community</div>
          <div class="modal-desc">No community group is set up for Zenari yet.</div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn primary" type="button">${o("关闭")}</button>
          </div>
        </div>
      </div>
    `;if(a.kind==="sponsor")return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card sponsor-modal-card">
          <div class="modal-title">Support Zenari</div>
          <div class="modal-desc">Support Zenari via Binance Pay — scan the QR code with the Binance app. Thank you!<br><br>Made with ❤️ by <b>Shihab Mahmud</b> 🇧🇩<br><a href="https://github.com/shihabx01" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.facebook.com/rm.shihab.37" target="_blank" rel="noreferrer">Facebook</a></div>
          <div class="sponsor-qr-grid">
            <img class="sponsor-qr-img" src="/sponsor-binance.png" alt="Binance Pay QR code to support Zenari" />
          </div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn primary" type="button">${o("关闭")}</button>
          </div>
        </div>
      </div>
    `;if(a.kind==="thanks"){const p=a.data,S=(_,U,R)=>{const F=R.length===0?`<div class="thanks-empty">${o("No supporters yet — be the first!")}</div>`:`
            <div class="thanks-avatar-grid">
              ${R.map(ae=>{var z;const ne=((z=Array.from(ae.name.trim())[0])==null?void 0:z.toUpperCase())||"★",ee=ae.note?`${ae.name} · ${ae.note}`:ae.name;return`
                    <div class="thanks-avatar-card" title="${r(ee)}">
                      <div class="thanks-avatar-circle ${U}">
                        ${ae.avatarDataUrl?`<img src="${r(ae.avatarDataUrl)}" alt="${r(ae.name)}" class="thanks-avatar-img" draggable="false" />`:`<span>${r(ne)}</span>`}
                      </div>
                      <div class="thanks-avatar-name">${r(ae.name)}</div>
                    </div>
                  `}).join("")}
            </div>
          `;return`
        <div class="thanks-section">
          <div class="thanks-section-head">
            <span class="thanks-cat-badge ${U}">${r(_)}</span>
            <span class="thanks-cat-count">${o("{0} ",R.length)}</span>
          </div>
          ${F}
        </div>
      `},N=a.loading?`<div class="community-qr-placeholder"><div class="community-spinner"></div><span>${o("正在拉取Special Thanks名单…")}</span></div>`:a.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(a.error))}</div>`:`
          <div class="thanks-sections-wrap">
            ${S(u("QQ 用户"),"qq",(p==null?void 0:p.qq)??[])}
            ${S(u("WeChat supporters"),"wechat",(p==null?void 0:p.wechat)??[])}
            ${S(u("Alipay supporters"),"alipay",(p==null?void 0:p.alipay)??[])}
            ${S(u("Binance supporters"),"binance",(p==null?void 0:p.binance)??[])}
          </div>
        `;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card thanks-modal-card">
          <div class="modal-title">♥ ${r(u((p==null?void 0:p.title)||"Special Thanks"))}</div>
          <div class="modal-desc">${r(u((p==null?void 0:p.subtitle)||"感谢每一赞赏与支持「Zenari」的朋友"))}</div>
          ${N}
          <div class="community-tip-box">${r(u((p==null?void 0:p.footerTip)||"排名不分先后，名单持续更新中；头像与昵称从远端配置实时同步。"))}</div>
          ${p!=null&&p.updatedAt?`<div class="modal-hint">${o("更新时间：{0}",r(p.updatedAt))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button">${o("关闭")}</button>
            <button id="thanks-open-sponsor-btn" class="btn" type="button">${o("Token 赞助")}</button>
            <button id="thanks-refresh-btn" class="btn primary" type="button" ${a.loading?"disabled":""}>${a.loading?u("刷新中..."):u("Refresh list")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="sync"){const p=!!(a.lanShareBusy||a.lanPullBusy||a.lanScanBusy||a.webdavTestBusy||a.webdavPushBusy||a.webdavPullBusy||a.webdavAutoSaving||a.selfHostedAuthBusy||a.selfHostedPullEventsBusy||a.selfHostedDevicesBusy||a.selfHostedLogoutBusy||a.selfHostedRevokingId||a.cloudConfigQrBusy||a.cloudConfigImportBusy||a.fileExportBusy||a.fileImportBusy),S=a.lanShareInfo,N=(S==null?void 0:S.mode)==="relay",_=a.fileExportResult,U=a.importSummary,R=new Set(a.selectedAccountKeys.map(z=>z.toLowerCase())),F=e.accounts.length,ae=e.accounts.filter(z=>R.has(`${z.providerId}:${z.uuid}`.toLowerCase())).length,ne=F>0?`
          <div class="sync-account-picker">
            <div class="sync-account-picker-head">
              <span id="sync-account-picker-count">${o("同步 / 导出账号：{0}",ae===F?u("全部 {0} 个",F):u("已选 {0} / {1} 个",ae,F))}</span>
              <button id="sync-account-picker-toggle" class="mini-btn" type="button" ${p?"disabled":""}>${a.accountPickerExpanded?u("收起"):u("选择账号")}</button>
            </div>
            ${a.accountPickerExpanded?`
              <div class="sync-account-picker-actions">
                <button id="sync-account-select-all" class="mini-btn" type="button" ${p?"disabled":""}>${o("全选")}</button>
                <button id="sync-account-select-none" class="mini-btn" type="button" ${p?"disabled":""}>${o("清空")}</button>
              </div>
              <div class="sync-account-picker-list">
                ${e.accounts.map(z=>{const me=`${z.providerId}:${z.uuid}`,ve=R.has(me.toLowerCase()),ie=e.providers.find(we=>we.id===z.providerId),fe=ie?Fe(ie):z.providerId==="muse"?"Muse":z.providerId==="hark"?"Hark":z.providerId==="cue"?"Cue":z.providerId==="xiaodou"?u("小豆"):z.providerId==="dot"?"Dot":z.providerId==="gemini"?"Gemini":z.providerId,pe=dn(z.providerId),Te=pe?u("免校验"):z.authState==="authenticated"?u("已登录"):u("未登录");return`
                      <label class="sync-account-pick-item">
                        <input class="sync-account-pick-cb" type="checkbox" data-account-key="${r(me)}" ${ve?"checked":""} ${p?"disabled":""} />
                        <span class="sync-account-pick-tag">${r(fe)}</span>
                        <span class="sync-account-pick-name">${r(at(z.alias))}</span>
                        <span class="sync-account-pick-auth ${pe||z.authState==="authenticated"?"ok":""}">${Te}</span>
                      </label>
                    `}).join("")}
              </div>
            `:""}
          </div>
        `:"",ee=a.tab==="lan"?`
          <div class="sync-section">
            <div class="sync-section-title">${o("作为发送端（生成临时加密共享）")}</div>
            <label class="sync-relay-toggle">
              <input id="sync-relay-toggle" type="checkbox" ${a.relayEnabled?"checked":""} ${p?"disabled":""} />
              <span>${o("启用官网 / Cloudflare 加密中转通道（默认关闭，跨网或开代理时可选）")}</span>
            </label>
            ${a.relayEnabled?`
              <div class="sync-privacy-note">${o("不收集任何用户数据：每次同步均在本地随机生成一次性 256-bit 密钥进行 AES-256-GCM 端到端加密，密钥仅包含在二维码/同步串中，绝不上传服务端；服务端仅临时暂存纯密文，无法解密，3 分钟或拉取完成后立即销毁。")}</div>
              <div class="sync-inline-row">
                <input id="sync-relay-url" class="modal-input" maxlength="260" placeholder="${o("官网或自建 Cloudflare Worker 地址（https://...）")}" value="${r(a.relayUrlDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
                <button id="sync-lan-start-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.lanShareBusy?u("上传密文中..."):u(N?"重新生成":"生成随机加密中转码")}</button>
              </div>
            `:`
              <div class="modal-hint">${o("默认仅通过本地局域网点对点直连（3 分钟或最多 3 次拉取后自动关闭）。")}</div>
              <div class="sync-inline-row">
                <input id="sync-lan-share-pass" class="modal-input" maxlength="64" placeholder="${o("同步口令（留空自动生成 6 数字 PIN）")}" value="${r(a.lanSharePassDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
                <button id="sync-lan-start-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.lanShareBusy?u("开启中..."):u(S&&!N?"重新开启":"开启共享")}</button>
              </div>
            `}
            ${S?`
              <div class="sync-qr-wrap">
                <div class="sync-qr-box">${S.qrSvg}</div>
                <div class="sync-meta-grid">
                  <span class="sync-meta-label">${u(N?"中转通道":"局域网地址")}</span>
                  <span class="sync-meta-val">${r(S.address)}</span>
                  <span class="sync-meta-label">${u(N?"端到端加密":"同步口令")}</span>
                  <span class="sync-meta-val">${r(S.passphrase)}</span>
                  <span class="sync-meta-label">${o("打包内容")}</span>
                  <span>${o("{0} 个账号（含 {1} 个登录态）",S.accountCount,S.cookieAccountCount)}</span>
                  <span class="sync-meta-label">${u(N?"销毁策略":"有效期")}</span>
                  <span>${o("约 3 分钟 / 最多 {0} 次拉取{1}",S.maxDownloads,N?u("后自动销毁"):"")}</span>
                </div>
                <div class="sync-ops-row">
                  <button id="sync-lan-copy-uri-btn" class="mini-btn" type="button">${o("复制同步串")}</button>
                  <button id="sync-lan-stop-btn" class="mini-btn danger-btn" type="button">${u(N?"立即销毁并停止":"停止共享")}</button>
                </div>
              </div>
            `:""}
          </div>
          <div class="sync-section">
            <div class="sync-section-title">${o("作为接收端（扫码或输入同步串拉取）")}</div>
            ${le(e.platform)?`<button id="sync-lan-scan-btn" class="btn primary sync-scan-btn" type="button" ${p?"disabled":""}>${D$}<span>${a.lanScanBusy?u("正在识别并同步..."):u("扫码直接同步")}</span></button>`:""}
            <input id="sync-lan-pull-addr" class="modal-input" maxlength="512" placeholder="${o("输入局域网地址或粘贴 maam-sync:// 同步串（支持局域网与中转码）")}" value="${r(a.lanPullAddrDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
            <div class="sync-inline-row">
              <input id="sync-lan-pull-pass" class="modal-input" maxlength="128" placeholder="${o("口令或二维码自动填入的端到端密钥片段")}" value="${r(a.lanPullPassDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
              <button id="sync-lan-pull-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.lanPullBusy?u("拉取中..."):u("拉取并合并")}</button>
            </div>
          </div>
        `:a.tab==="webdav"?(()=>{var pe,Te,we,Se,Ue,J,Y,j,H,ge,ke,Pe,Ne,Ve;const z=a,me=(He,Re)=>`
          <details class="sync-section sync-collapse-box" ${z.cloudConfigQr?"open":""}>
            <summary class="sync-collapse-summary">${He}</summary>
            <div class="sync-collapse-body">
              <div class="modal-hint">${o("配置码包含当前服务地址、账号凭据与端到端加密口令，仅限本人设备间绑定。")}</div>
              <div class="sync-ops-row">
                ${Re?`<button id="sync-cloud-cfg-gen-btn" class="btn" type="button" ${p?"disabled":""}>${z.cloudConfigQrBusy?u("生成中..."):u("生成配置二维码")}</button>`:""}
                ${le(e.platform)?`<button id="sync-cloud-cfg-scan-btn" class="btn primary" type="button" ${p?"disabled":""}>${z.cloudConfigImportBusy?u("识别中..."):u("扫码导入云配置")}</button>`:""}
              </div>
              ${z.cloudConfigQr?`
                <div class="sync-qr-wrap">
                  <div class="sync-qr-box">${z.cloudConfigQr.qrSvg}</div>
                  <div class="sync-ops-row">
                    <button id="sync-cloud-cfg-copy-btn" class="mini-btn" type="button">${o("复制配置串")}</button>
                  </div>
                </div>
              `:""}
              <div class="sync-inline-row">
                <input id="sync-cloud-cfg-input" class="modal-input" maxlength="8192" placeholder="${o("粘贴另一台设备生成的 maam-cloud-cfg://... 配置串")}" value="${r(z.cloudConfigImportDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
                <button id="sync-cloud-cfg-import-btn" class="btn primary" type="button" ${p?"disabled":""}>${z.cloudConfigImportBusy?u("导入中..."):u("导入并拉取同步")}</button>
              </div>
            </div>
          </details>
        `,ve=!!((pe=e.cloudAccount)!=null&&pe.loggedIn&&e.cloudAccount.isOfficial),ie=ve?e.cloudAccount:null,fe=ve?`
            <div class="cloud-provider-tabs">
              <button class="cloud-provider-tab ${z.cloudMode==="official"?"active":""}" data-cloud-mode="official" type="button" ${p?"disabled":""}>${o("官方云同步")}</button>
              <button class="cloud-provider-tab ${z.cloudMode==="webdav"?"active":""}" data-cloud-mode="webdav" type="button" ${p?"disabled":""}>WebDAV</button>
              <button class="cloud-provider-tab ${z.cloudMode==="self_hosted"?"active":""}" data-cloud-mode="self_hosted" type="button" ${p?"disabled":""}>${o("自建同步服务")}</button>
            </div>
        `:`
            <div class="cloud-provider-tabs">
              <button class="cloud-provider-tab ${z.cloudMode==="self_hosted"?"active":""}" data-cloud-mode="self_hosted" type="button" ${p?"disabled":""}>${o("自建同步服务")}</button>
              <button class="cloud-provider-tab ${z.cloudMode==="webdav"?"active":""}" data-cloud-mode="webdav" type="button" ${p?"disabled":""}>WebDAV</button>
            </div>
        `;if(z.cloudMode==="official"&&ie){const He=e.selfHostedSyncStatus,Re=((Te=e.settings.webdav)==null?void 0:Te.provider)==="self_hosted"&&!!((we=e.settings.webdav)!=null&&we.authToken),ut=!!((Se=e.settings.webdav)!=null&&Se.autoSyncEnabled),be=ut?He!=null&&He.connected?"online":He!=null&&He.connecting?"connecting":"offline":"offline",pt=ut?He!=null&&He.connected?u("已实时连接"):He!=null&&He.connecting?u("连接中..."):u("未实时连接"):u("未开启"),mt=(He==null?void 0:He.latestSeq)??((Ue=e.settings.webdav)==null?void 0:Ue.syncEventsCursor)??0,bt=a.webdavSyncPassDraft.trim().length>=4||(((J=e.settings.webdav)==null?void 0:J.syncPassphrase)??"").trim().length>=4;return`
          <div class="sync-section">
            ${fe}
            <div class="self-hosted-status-card">
              <div class="self-hosted-status-head">
                <div>
                  <div class="self-hosted-account-label">${o("官方账号：{0}",r(ie.username))}</div>
                  <div class="self-hosted-server-url">${o("官方端到端加密实时同步 · 本地加密上传，服务端仅存密文")}</div>
                </div>
                <span class="self-hosted-badge ${be}">${r(pt)}${ut?` · seq #${mt}`:""}</span>
              </div>
              ${He!=null&&He.lastError?`<div class="modal-hint">${r(oe(He.lastError))}</div>`:""}
              ${(Y=e.settings.webdav)!=null&&Y.lastSyncStatus?`<div class="modal-hint">${o("最近同步：{0}{1}",r(oe(e.settings.webdav.lastSyncStatus)),e.settings.webdav.lastSyncAtMs?` (${r(di(e.settings.webdav.lastSyncAtMs))})`:"")}</div>`:""}
              ${Re&&bt?`
                <div class="sync-ops-row">
                  <button id="sync-sh-pull-events-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.selfHostedPullEventsBusy?u("同步中..."):u("立即同步")}</button>
                  <button id="sync-webdav-push-btn" class="btn" type="button" ${p?"disabled":""}>${a.webdavPushBusy?u("上传中..."):u("上传快照")}</button>
                  <button id="sync-webdav-pull-btn" class="btn" type="button" ${p?"disabled":""}>${a.webdavPullBusy?u("拉取中..."):u("拉取全量快照")}</button>
                </div>
              `:""}
            </div>
            ${a.webdavHint?`<div class="modal-hint">${r(oe(a.webdavHint))}</div>`:""}
          </div>
          <div class="sync-section">
            <div class="sync-section-title">${o("实时同步与端到端加密口令")}</div>
            <label class="sync-relay-toggle">
              <input id="sync-sh-realtime" type="checkbox" ${a.selfHostedRealtimeEnabled?"checked":""} ${p?"disabled":""} />
              <span>${o("开启官方实时同步（消息 / 笔记 / 账号 / 加密附件）")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-webdav-auto-full" type="checkbox" ${a.webdavAutoIncludeFullConfig?"checked":""} ${p?"disabled":""} />
              <span>${o("后台自动备份包含全量配置（Cookie + 内置大脑 + MCP + 网关 / IM + 代理池）")}</span>
            </label>
            <div class="sync-inline-row">
              <input id="sync-webdav-sync-pass" class="modal-input" type="password" maxlength="128" placeholder="${o("设置端到端加密口令（至少 4 ，本机加密不传服务端）")}" value="${r(a.webdavSyncPassDraft)}" autocomplete="off" ${p?"disabled":""} />
              <button id="sync-webdav-auto-save-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.webdavAutoSaving?u("保存中..."):u(ut?"保存设置":"开启官方同步")}</button>
            </div>
          </div>
          ${Re?me(o("跨设备一键绑定（二维码 / 配置串）"),!1):""}
        `}if(z.cloudMode==="self_hosted"){const He=((j=e.settings.webdav)==null?void 0:j.provider)==="self_hosted"&&!!((H=e.settings.webdav)!=null&&H.authToken),Re=e.selfHostedSyncStatus,ut=Re!=null&&Re.connected?"online":Re!=null&&Re.connecting?"connecting":"offline",be=Re!=null&&Re.connected?u("已实时连接"):Re!=null&&Re.connecting?u("连接中..."):u("未实时连接"),pt=(Re==null?void 0:Re.latestSeq)??((ge=e.settings.webdav)==null?void 0:ge.syncEventsCursor)??0,mt=a.selfHostedRevokingId,bt=a.selfHostedDevicesOpen&&a.selfHostedDevices?`<div class="self-hosted-device-list">
                        ${a.selfHostedDevices.length===0?`<div class="modal-hint">${o("暂无其他设备记录")}</div>`:a.selfHostedDevices.map(ht=>`
                              <div class="self-hosted-device-row">
                                <div class="self-hosted-device-meta">
                                  <div class="self-hosted-device-name">${r(ht.deviceName)} ${ht.current?`<span class="self-hosted-badge online">${o("本机")}</span>`:""}</div>
                                  <div class="self-hosted-device-sub">${r(ht.platform)} · ${r(di(ht.lastSeenMs))}</div>
                                </div>
                                <button class="mini-btn danger" data-revoke-device="${r(ht.deviceId)}" type="button" ${p?"disabled":""}>${mt===ht.deviceId?u("处理中..."):u("踢出")}</button>
                              </div>
                            `).join("")}
                      </div>`:"";return He?`
          <div class="sync-section">
            ${fe}
            <div class="self-hosted-status-card">
              <div class="self-hosted-status-head">
                <div>
                  <div class="self-hosted-account-label">${o("已登录：{0}",r(((ke=e.settings.webdav)==null?void 0:ke.username)||"-"))}</div>
                  <div class="self-hosted-server-url">${r(((Pe=e.settings.webdav)==null?void 0:Pe.url)||"")}</div>
                </div>
                <span class="self-hosted-badge ${ut}">${r(be)} · seq #${pt}</span>
              </div>
              ${Re!=null&&Re.lastError?`<div class="modal-hint">${r(oe(Re.lastError))}</div>`:""}
              ${(Ne=e.settings.webdav)!=null&&Ne.lastSyncStatus?`<div class="modal-hint">${o("最近同步：{0}{1}",r(oe(e.settings.webdav.lastSyncStatus)),e.settings.webdav.lastSyncAtMs?` (${r(di(e.settings.webdav.lastSyncAtMs))})`:"")}</div>`:""}
              <div class="sync-ops-row">
                <button id="sync-sh-pull-events-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.selfHostedPullEventsBusy?u("同步中..."):u("立即同步")}</button>
                <button id="sync-webdav-push-btn" class="btn" type="button" ${p?"disabled":""}>${a.webdavPushBusy?u("上传中..."):u("上传快照")}</button>
                <button id="sync-webdav-pull-btn" class="btn" type="button" ${p?"disabled":""}>${a.webdavPullBusy?u("拉取中..."):u("拉取全量快照")}</button>
                <button id="sync-sh-devices-btn" class="btn" type="button" ${p?"disabled":""}>${a.selfHostedDevicesBusy?u("加载中..."):u("已登录设备")}</button>
                <button id="sync-sh-logout-btn" class="btn danger" type="button" ${p?"disabled":""}>${a.selfHostedLogoutBusy?u("退出中..."):u("退出账号")}</button>
              </div>
              ${bt}
            </div>
            ${a.webdavHint?`<div class="modal-hint">${r(oe(a.webdavHint))}</div>`:""}
          </div>
          <div class="sync-section">
            <div class="sync-section-title">${o("实时同步与端到端加密设置")}</div>
            <label class="sync-relay-toggle">
              <input id="sync-sh-realtime" type="checkbox" ${a.selfHostedRealtimeEnabled?"checked":""} ${p?"disabled":""} />
              <span>${o("开启 WebSocket 毫秒级实时推拉（消息 / 笔记 / 账号 / 附件）")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-webdav-auto-full" type="checkbox" ${a.webdavAutoIncludeFullConfig?"checked":""} ${p?"disabled":""} />
              <span>${o("后台自动备份包含全量配置（Cookie + 内置大脑 + MCP + 网关 / IM + 代理池）")}</span>
            </label>
            <div class="sync-inline-row">
              <input id="sync-webdav-sync-pass" class="modal-input" type="password" maxlength="128" placeholder="${o("端到端加密口令（至少 4 ，本机加密不传服务端）")}" value="${r(a.webdavSyncPassDraft)}" autocomplete="off" ${p?"disabled":""} />
              <button id="sync-webdav-auto-save-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.webdavAutoSaving?u("保存中..."):u("保存设置")}</button>
            </div>
          </div>
          ${me(o("跨设备一键绑定（二维码 / 配置串）"),!0)}
        `:`
          <div class="sync-section">
            ${fe}
            <div class="modal-hint">${o("连接你自己部署的同步服务端（Docker 或 Cloudflare），基于 WebSocket 实时同步群聊、单聊、笔记、账号与加密附件，服务端只存密文。")}</div>
            <input id="sync-webdav-url" class="modal-input" maxlength="512" placeholder="${o("自建服务端地址（如 https://hub.example.com 或 http://127.0.0.1:8787）")}" value="${r(a.webdavUrlDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
            <div class="self-hosted-auth-card">
              <div class="self-hosted-mode-tabs">
                <button class="cloud-provider-tab ${a.selfHostedAuthMode==="login"?"active":""}" data-sh-auth-mode="login" type="button" ${p?"disabled":""}>${o("登录已有账号")}</button>
                <button class="cloud-provider-tab ${a.selfHostedAuthMode==="register"?"active":""}" data-sh-auth-mode="register" type="button" ${p?"disabled":""}>${o("注册新账号")}</button>
              </div>
              <div class="sync-inline-row">
                <input id="sync-webdav-user" class="modal-input" maxlength="64" placeholder="${o("同步用户名（3~64 ）")}" value="${r(a.webdavUserDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
                <input id="sync-sh-pass" class="modal-input" type="password" maxlength="256" placeholder="${o("账号登录密码（至少 6 ）")}" value="${r(a.selfHostedPassDraft)}" autocomplete="off" ${p?"disabled":""} />
              </div>
              ${a.selfHostedAuthMode==="register"?`<input id="sync-sh-invite" class="modal-input" maxlength="128" placeholder="${o("注册邀请码（若服务端未设置 INVITE_CODE 可留空）")}" value="${r(a.selfHostedInviteDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />`:""}
              <input id="sync-sh-e2ee-pass" class="modal-input" type="password" maxlength="128" placeholder="${o("端到端加密口令（至少 4 ，本机加密不传服务端）")}" value="${r(a.webdavSyncPassDraft)}" autocomplete="off" ${p?"disabled":""} />
              <div class="sync-ops-row">
                <button id="sync-sh-submit-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.selfHostedAuthBusy?u("连接中..."):a.selfHostedAuthMode==="register"?u("注册并连接同步"):u("登录并连接同步")}</button>
              </div>
            </div>
            ${a.webdavHint?`<div class="modal-hint">${r(oe(a.webdavHint))}</div>`:""}
          </div>
          ${me(o("已有设备？扫码或粘贴配置串快速接入"),!1)}
        `}return`
          <div class="sync-section">
            <div class="sync-section-title">${o("WebDAV 私有云配置")}</div>
            <div class="modal-hint">${o("支持坚果云、Nextcloud、AList / OpenList、NAS 等标准 WebDAV，所有数据均在本机 AES-256-GCM 端到端加密后上传。")}</div>
            ${fe}
            <input id="sync-webdav-url" class="modal-input" maxlength="512" placeholder="${o("WebDAV 地址（如 https://dav.jianguoyun.com/dav/diehao/）")}" value="${r(a.webdavUrlDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
            <div class="sync-inline-row">
              <input id="sync-webdav-user" class="modal-input" maxlength="128" placeholder="${o("用户名 / 邮箱")}" value="${r(a.webdavUserDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
              <input id="sync-webdav-pass" class="modal-input" type="password" maxlength="256" placeholder="${o("应用密码")}" value="${r(a.webdavPassDraft)}" autocomplete="off" ${p?"disabled":""} />
            </div>
            <div class="sync-inline-row">
              <input id="sync-webdav-filename" class="modal-input" maxlength="128" placeholder="${o("同步文件名（默认 maam-sync.maam）")}" value="${r(a.webdavFilenameDraft)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
              <button id="sync-webdav-test-btn" class="btn" type="button" ${p?"disabled":""}>${a.webdavTestBusy?u("测试中..."):u("测试连接")}</button>
            </div>
            ${a.webdavHint?`<div class="modal-hint">${r(oe(a.webdavHint))}</div>`:""}
          </div>
          <div class="sync-section">
            <div class="sync-section-title">${o("端到端加密上传与合并")}</div>
            <input id="sync-webdav-sync-pass" class="modal-input" type="password" maxlength="128" placeholder="${o("设置/输入端到端加密口令（至少 4 ，两端需一致）")}" value="${r(a.webdavSyncPassDraft)}" autocomplete="off" ${p?"disabled":""} />
            <div class="sync-ops-row">
              <button id="sync-webdav-push-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.webdavPushBusy?u("加密上传中..."):u("加密上传到云端")}</button>
              <button id="sync-webdav-pull-btn" class="btn" type="button" ${p?"disabled":""}>${a.webdavPullBusy?u("拉取解密中..."):u("从云端拉取并合并")}</button>
            </div>
          </div>
          <div class="sync-section webdav-auto-box">
            <div class="sync-section-title">${o("WebDAV 定时自动同步")}</div>
            <label class="sync-relay-toggle">
              <input id="sync-webdav-auto-enabled" type="checkbox" ${a.webdavAutoEnabled?"checked":""} ${p?"disabled":""} />
              <span>${o("开启后台定时自动推送变更")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-webdav-auto-pull" type="checkbox" ${a.webdavAutoPullStartup?"checked":""} ${p?"disabled":""} />
              <span>${o("应用启动时自动从云端拉取并合并")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-cloud-auto-push-auth" type="checkbox" ${a.cloudAutoPushOnAuth?"checked":""} ${p?"disabled":""} />
              <span>${o("账号登录 / 导入 Cookie 后即时自动推送最新登录态")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-cloud-auto-pull-resume" type="checkbox" ${a.cloudAutoPullOnResume?"checked":""} ${p?"disabled":""} />
              <span>${o("切回前台或切到失效账号时自动拉取云端最新登录态恢复")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-webdav-auto-proxy" type="checkbox" ${a.webdavAutoIncludeProxy?"checked":""} ${p?"disabled":""} />
              <span>${o("自动同步中包含代理与代理池配置")}</span>
            </label>
            <label class="sync-relay-toggle">
              <input id="sync-webdav-auto-full" type="checkbox" ${a.webdavAutoIncludeFullConfig?"checked":""} ${p?"disabled":""} />
              <span>${o("自动同步中包含全量配置（内置大脑 / MCP / 网关 / IM / 应用设置）")}</span>
            </label>
            <div class="sync-inline-row">
              <label class="modal-desc" for="sync-webdav-auto-interval">${o("定时同步间隔（分钟）")}</label>
              <select id="sync-webdav-auto-interval" class="modal-input webdav-interval-select" ${p?"disabled":""}>
                ${(()=>{const He=a.webdavAutoIntervalMins;return[5,15,30,60].map(Re=>`<option value="${Re}" ${He===Re?"selected":""}>${o("每 {0} 分钟",Re)}</option>`).join("")})()}
              </select>
              <button id="sync-webdav-auto-save-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.webdavAutoSaving?u("保存中..."):u("保存自动同步设置")}</button>
            </div>
            ${(Ve=e.settings.webdav)!=null&&Ve.lastSyncStatus?`<div class="modal-hint">${o("最近同步：{0}{1}",r(oe(e.settings.webdav.lastSyncStatus)),e.settings.webdav.lastSyncAtMs?` (${r(di(e.settings.webdav.lastSyncAtMs))})`:"")}</div>`:""}
          </div>
          ${me(o("跨设备一键绑定（二维码 / 配置串）"),!0)}
        `})():`
          <div class="sync-section">
            <div class="sync-section-title">${o("导出加密备份（.maam）")}</div>
            <div class="modal-hint">${o("AES-256-GCM 端到端加密包含所有账号、时区、群聊与 Cookie 登录态（代理配置按上方开关决定）。")}</div>
            <div class="sync-inline-row">
              <input id="sync-file-export-pass" class="modal-input" type="password" maxlength="128" placeholder="${o("设置加密口令（至少 4 ）")}" value="${r(a.fileExportPassDraft)}" autocomplete="off" ${p?"disabled":""} />
              <button id="sync-file-export-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.fileExportBusy?u("导出中..."):u("导出备份")}</button>
            </div>
            ${_?`
              <div class="modal-hint">${o("已加密 {0} 个账号（{1} 个含 Cookie）。{2}",_.accountCount,_.cookieAccountCount,_.savedPath?`<br/>${o("已保存：")}<code>${r(_.savedPath)}</code>`:"")}</div>
              <div class="sync-ops-row">
                ${_.downloadId!=null?`<button id="sync-file-reveal-btn" class="mini-btn" type="button">${o("打开文件置")}</button>`:""}
                ${_.savedPath?"":`<button id="sync-file-download-btn" class="mini-btn" type="button">${o("保存 .maam 文件")}</button>`}
                <button id="sync-file-copy-btn" class="mini-btn" type="button">${o("复制密文")}</button>
              </div>
            `:""}
          </div>
          <div class="sync-section">
            <div class="sync-section-title">${o("导入并解密备份")}</div>
            <input id="sync-file-picker" class="sync-file-input" type="file" accept=".maam,.json,application/json,text/plain" ${p?"disabled":""} />
            ${a.fileImportFileName?`<div class="modal-hint">${o("已读取文件：{0}",r(a.fileImportFileName))}${a.fileImportJsonDraft.length>262144?` (${(a.fileImportJsonDraft.length/(1024*1024)).toFixed(1)} MB)`:""}</div>`:""}
            <textarea id="sync-file-import-json" class="modal-textarea compact-cookie-textarea" rows="3" placeholder="${a.fileImportFileName&&a.fileImportJsonDraft.length>262144?o("已从文件载入大体积备份，直接输入口令点击「解密并导入」即可"):o("或直接在此粘贴 .maam 加密备份全文")}" spellcheck="false" ${p?"disabled":""}>${a.fileImportFileName&&a.fileImportJsonDraft.length>262144?"":r(a.fileImportJsonDraft)}</textarea>
            <div class="sync-inline-row">
              <input id="sync-file-import-pass" class="modal-input" type="password" maxlength="128" placeholder="${o("输入备份时的解密口令")}" value="${r(a.fileImportPassDraft)}" autocomplete="off" ${p?"disabled":""} />
              <button id="sync-file-import-btn" class="btn primary" type="button" ${p?"disabled":""}>${a.fileImportBusy?u("导入中..."):u("解密并导入")}</button>
            </div>
          </div>
        `;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card sync-modal-card">
          <div class="settings-mobile-head">
            <div class="modal-title">${o("多端加密同步")}</div>
            <button id="sync-close-x-btn" class="ghost-icon-btn modal-close-x" type="button" aria-label="${o("关闭")}" title="${o("关闭")}" ${p?"disabled":""}>${bs}</button>
          </div>
          <div class="sync-tabs">
            <button id="sync-tab-lan" class="sync-tab-btn ${a.tab==="lan"?"active":""}" type="button" ${p?"disabled":""}>${o("扫码 / 局域网")}</button>
            <button id="sync-tab-webdav" class="sync-tab-btn ${a.tab==="webdav"?"active":""}" type="button" ${p?"disabled":""}>${o("云端自动同步")}</button>
            <button id="sync-tab-file" class="sync-tab-btn ${a.tab==="file"?"active":""}" type="button" ${p?"disabled":""}>${o("加密备份文件")}</button>
          </div>
          <label class="sync-relay-toggle">
            <input id="sync-full-config-toggle" type="checkbox" ${a.includeFullConfig?"checked":""} ${p?"disabled":""} />
            <span>${o("一键全量备份 / 恢复（总开关：Cookie 登录态 + 内置大脑 + MCP + 网关 / IM + 代理池 + 应用设置）")}</span>
          </label>
          <label class="sync-relay-toggle">
            <input id="sync-include-proxy-toggle" type="checkbox" ${a.includeProxy||a.includeFullConfig?"checked":""} ${p||a.includeFullConfig?"disabled":""} />
            <span>${a.includeFullConfig?o("已由全量总开关自动包含账号代理与代理池配置"):o("同步 / 导出时包含账号代理与代理池配置（默认关闭，跨设备建议关闭）")}</span>
          </label>
          ${ne}
          ${ee}
          ${U?`<div class="sync-summary-box">${o("同步成功：新增 {0} 个账号，更新 {1} 个账号，写入 {2} 个登录态{3}{4}{5}{6}",U.addedAccounts,U.updatedAccounts,U.importedCookieAccounts,U.mergedGroups>0?u("，合并 {0} 个群聊",U.mergedGroups):"",(U.mergedProxyPools??0)>0?u("，合并 {0} 个代理池",U.mergedProxyPools??0):"",U.restoredAppConfig?u("，已恢复全量配置{0}",(U.mergedMcpServers??0)>0?u("（含 {0} 个 MCP）",U.mergedMcpServers??0):""):"",U.skippedCookieAccounts>0?u("（{0} 个 Cookie 写入跳过）",U.skippedCookieAccounts):"")}</div>`:""}
          ${a.copyHint?`<div class="modal-hint">${r(oe(a.copyHint))}</div>`:""}
          ${a.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(a.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button" ${p?"disabled":""}>${o("关闭")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="settings"){const p=!!a.saving,S=[{label:u("默认"),val:"CommandOrControl+Shift+M"},{label:"Alt+Space",val:"Alt+Space"},{label:"Cmd/Ctrl+Alt+A",val:"CommandOrControl+Alt+A"},{label:u("禁用"),val:""}],N=e.globalShortcutActive?u("快捷键已生效"):e.globalShortcutError?e.globalShortcutError:e.settings.globalShortcut?u("未激活"):u("已禁用"),_=[{label:u("5 分钟"),val:5},{label:u("15 分钟"),val:15},{label:u("30 分钟"),val:30},{label:u("仅手动"),val:0}],U=[{label:u("4 省内存"),val:4},{label:u("10 均衡"),val:10},{label:u("16 高保活"),val:16},{label:u("24 极限"),val:24}],R=[{label:u("不回收"),val:0},{label:u("15 分钟"),val:15},{label:u("30 分钟"),val:30},{label:u("60 分钟"),val:60}],F=e.accounts.filter(j=>j.providerId==="muse"||j.providerId==="hark"),ae=F.filter(j=>!!j.lightweightChat).length,ne=F.length-ae,ee=le(e.platform),z=Oo(e.platform),me=[{id:"general",label:u("常规")},{id:"appearance",label:u("外观")},{id:"automation",label:u("智能与保活")},{id:"notifications",label:u("消息提醒")},...ee?[]:[{id:"integrations",label:u("扩展与通道")}],{id:"network",label:u("网络与诊断")}],ve=a.tab,ie=me.some(j=>j.id===ve)?ve:"general",fe=`
      <label class="setting-row" for="modal-language-select">
        <span class="setting-label">${o("界面语言")}</span>
        <select id="modal-language-select" class="modal-input setting-select">
          <option value="zh-CN" lang="zh-CN" ${Bo()==="zh-CN"?"selected":""}>简体中文</option>
          <option value="en" lang="en" ${Bo()==="en"?"selected":""}>English</option>
        </select>
      </label>
      <div class="appearance-section">
        <div class="appearance-row-head">
          <div>
            <div class="appearance-title">${o("消息列表排序")}</div>
            <div class="appearance-sub">${o(qt==="recent"?"有新消息自动跳到最上方；置顶会话始终优先":ee?"保持手动长按拖动排定的顺序，不随新消息跳动；置顶会话始终优先":"保持手动拖拽排定的顺序，不随新消息跳动；置顶会话始终优先")}</div>
          </div>
          <div class="appearance-seg" role="group">
            <button class="appearance-seg-btn ${qt==="manual"?"active":""}" data-chat-sort-mode="manual" type="button">${o("固定顺序")}</button>
            <button class="appearance-seg-btn ${qt==="recent"?"active":""}" data-chat-sort-mode="recent" type="button">${o("新消息置前")}</button>
          </div>
        </div>
      </div>
      <div class="appearance-section">
        <div class="appearance-row-head">
          <div>
            <div class="appearance-title">${o("翻译与 Agent 账号")}</div>
            <div class="appearance-sub">${o("社交指纹容器右键翻译时使用的引擎与目标语言；选协议翻译可指定 Muse（独立旁聊）、Hark、Cue、小豆、Dot 及 API/CLI 成员多号轮询。")}</div>
          </div>
        </div>
        <label class="setting-row" for="modal-translation-engine">
          <span class="setting-label">${o("翻译引擎")}</span>
          <select id="modal-translation-engine" class="modal-input setting-select" ${p?"disabled":""}>
            <option value="free" ${a.translationEngine==="free"?"selected":""}>${o("免费翻译（免配置）")}</option>
            <option value="muse_side_chat" ${a.translationEngine==="muse_side_chat"?"selected":""}>${o("AI 助手协议翻译（支持全部 Agent 账号）")}</option>
            <option value="brain" ${a.translationEngine==="brain"?"selected":""}>${o("本机内置大脑 / API")}</option>
          </select>
        </label>
        <label class="setting-row" for="modal-translation-lang">
          <span class="setting-label">${o("接收消息默认译为")}</span>
          <select id="modal-translation-lang" class="modal-input setting-select" ${p?"disabled":""}>
            <option value="zh-CN" ${a.translationTargetLang==="zh-CN"?"selected":""}>简体中文 (zh-CN)</option>
            <option value="en" ${a.translationTargetLang==="en"?"selected":""}>English (en)</option>
            <option value="ja" ${a.translationTargetLang==="ja"?"selected":""}>日本語 (ja)</option>
            <option value="ko" ${a.translationTargetLang==="ko"?"selected":""}>한국어 (ko)</option>
            <option value="es" ${a.translationTargetLang==="es"?"selected":""}>Español (es)</option>
          </select>
        </label>
        <label class="setting-row" for="modal-translation-secondary-lang">
          <span class="setting-label">${o("已是默认语言时互译为（含输入框）")}</span>
          <select id="modal-translation-secondary-lang" class="modal-input setting-select" ${p?"disabled":""}>
            <option value="en" ${a.translationSecondaryLang==="en"?"selected":""}>English (en)</option>
            <option value="zh-CN" ${a.translationSecondaryLang==="zh-CN"?"selected":""}>简体中文 (zh-CN)</option>
            <option value="ja" ${a.translationSecondaryLang==="ja"?"selected":""}>日本語 (ja)</option>
            <option value="ko" ${a.translationSecondaryLang==="ko"?"selected":""}>한국어 (ko)</option>
            <option value="es" ${a.translationSecondaryLang==="es"?"selected":""}>Español (es)</option>
          </select>
        </label>
        ${(()=>{if(a.translationEngine!=="muse_side_chat")return"";const j=a.translationMuseUuids,H=new Set(["muse","hark","cue","xiaodou","dot","gemini"]),ge={muse:"Muse",hark:"Hark",cue:"Cue",xiaodou:u("小豆"),dot:"Dot",gemini:"Gemini"},ke=[];for(const Pe of e.accounts)H.has(Pe.providerId)&&ke.push({id:Pe.uuid,tag:ge[Pe.providerId]??Pe.providerId,label:at(Pe.alias)});for(const Pe of e.externalAgents??[])ee&&Pe.kind==="local_cli"||ke.push({id:`ext:${Pe.id}`,tag:Pe.kind==="local_cli"?"CLI":"API",label:Pe.name});return ke.length===0?`<div class="modal-hint">${o("当前尚未添加可用的 Agent 账号，请先在 AI 助手中登录 Muse / Hark / Cue / 小豆 / Dot 或配置 API 成员。")}</div>`:`
            <div class="setting-field">
              <div class="setting-field-head">
                <span class="modal-desc">${o("指定用于翻译的 Agent 账号（多选自动轮询，全不选则自动使用全部已登录 Agent 及 API 成员）")}</span>
              </div>
              <div class="preset-chips">
                ${(()=>{const Pe=new Set(j.map(Ne=>Ne.toLowerCase()));return ke.map(Ne=>{const Ve=Pe.has(Ne.id.toLowerCase());return`<label class="preset-chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                        <input type="checkbox" data-translation-muse-uuid="${r(Ne.id)}" ${Ve?"checked":""} ${p?"disabled":""} />
                        <span class="wx-brand-tag">${r(Ne.tag)}</span>
                        <span>${r(Ne.label)}</span>
                      </label>`}).join("")})()}
              </div>
            </div>
          `})()}
      </div>
      ${ee?"":`
      <label class="setting-row" for="modal-tray-checkbox">
        <span class="setting-label">${o("关闭主窗口时最小化到系统托盘")}</span>
        <input id="modal-tray-checkbox" class="setting-checkbox" type="checkbox" ${a.minimizeToTray?"checked":""} ${p?"disabled":""} />
      </label>
      <label class="setting-row" for="modal-prevent-sleep-checkbox">
        <span class="setting-label">${o("防止电脑休眠（运行期间保持系统唤醒）")}</span>
        <input id="modal-prevent-sleep-checkbox" class="setting-checkbox" type="checkbox" ${a.preventSleep?"checked":""} ${p?"disabled":""} />
      </label>
      <div class="setting-field">
        <div class="setting-field-head">
          <label class="modal-desc" for="modal-download-directory">${o("文件下载置")}</label>
        </div>
        <input id="modal-download-directory" class="modal-input" readonly value="${r(a.downloadDirectory||u("系统默认下载目录"))}" />
        <div class="preset-chips">
          <button id="modal-pick-download-directory" class="btn mini-test-btn" type="button" ${p||a.pickingDownloadDirectory?"disabled":""}>${o("选择文件夹")}</button>
          <button id="modal-reset-download-directory" class="btn mini-test-btn" type="button" ${p||a.pickingDownloadDirectory||!a.downloadDirectory?"disabled":""}>${o("恢复默认")}</button>
        </div>
      </div>
      <div class="setting-field">
        <div class="setting-field-head">
          <label class="modal-desc" for="modal-shortcut-input">${o("全局呼出 / 隐藏快捷键")}</label>
          <span class="shortcut-status-pill ${e.globalShortcutActive?"ok":e.globalShortcutError?"err":""}" title="${r(N)}">${r(e.globalShortcutActive?u("已生效"):e.globalShortcutError?u("注册失败"):u("未启用"))}</span>
        </div>
        <input id="modal-shortcut-input" class="modal-input" maxlength="80" placeholder="${o("CommandOrControl+Shift+M（留空禁用）")}" value="${r(a.globalShortcut)}" autocomplete="off" spellcheck="false" ${p?"disabled":""} />
        <div class="preset-chips">
          ${S.map(j=>`<button class="preset-chip" data-shortcut-preset="${r(j.val)}" type="button" ${p?"disabled":""}>${r(j.label)}</button>`).join("")}
        </div>
        ${e.globalShortcutError&&!a.error?`<div class="modal-hint error-hint">${r(oe(e.globalShortcutError))}</div>`:`<div class="modal-hint">${o("在任意应用中按下快捷键即可显示或隐藏主窗口；托盘菜单可完全退出。")}</div>`}
      </div>
      `}
    `,pe=`
      <label class="setting-row" for="modal-auto-approve-checkbox">
        <span class="setting-label">${u(ee?"自动审批权限请求（协议模式）":"自动审批权限请求（前台与后台保活账号）")}</span>
        <input id="modal-auto-approve-checkbox" class="setting-checkbox" type="checkbox" ${a.autoApprove?"checked":""} ${p?"disabled":""} />
      </label>
      <div class="modal-hint">${u(ee?"开启后，单聊/群聊协议模式的工具授权请求将自动允许，并跳过删除/退出/支付等高危操作。":"开启后，单聊/群聊协议模式与保活网页的工具授权请求将自动允许，并跳过删除/退出/支付等高危操作。")}</div>
      <label class="setting-row" for="modal-protocol-transport-checkbox">
        <span class="setting-label">${o("启用协议直连加速（Hark / Muse / Cue / 小豆，失败自动回退 WebView）")}</span>
        <input id="modal-protocol-transport-checkbox" class="setting-checkbox" type="checkbox" ${a.enableProtocolTransport?"checked":""} ${p?"disabled":""} />
      </label>
      <label class="setting-row" for="modal-ai-note-access-checkbox">
        <span class="setting-label">${o("允许 AI 读写全局笔记本（单聊与群聊）")}</span>
        <input id="modal-ai-note-access-checkbox" class="setting-checkbox" type="checkbox" data-ai-note-access-toggle="1" ${e.settings.aiNoteAccessEnabled?"checked":""} ${p?"disabled":""} />
      </label>
      <div class="modal-hint">${o("开启后，所有单聊与群聊成员可自动新建/追加/读取笔记；改写或删除整篇笔记前仍需你点击确认。")}</div>
      ${ee?"":`
      <label class="setting-row" for="modal-isolate-proxy-checkbox">
        <span class="setting-label">${o("同代理仅保活当前账号（防多号同 IP 限流）")}</span>
        <input id="modal-isolate-proxy-checkbox" class="setting-checkbox" type="checkbox" ${a.isolateSameProxyKeepAlive?"checked":""} ${p?"disabled":""} />
      </label>
      <div class="modal-hint">${o("开启后，未配独立代理或共用同一代理的同平台账号仅保持当前活跃窗口，切号自动释放旧窗口；关闭则恢复全部后台预热保活。")}</div>
      <div class="setting-field">
        <div class="setting-field-head">
          <label class="modal-desc" for="modal-max-warm-input">${o("后台保活窗口上限")}</label>
        </div>
        <input id="modal-max-warm-input" class="modal-input" type="number" min="2" max="24" step="1" value="${r(String(a.maxWarmDesktopViews))}" ${p?"disabled":""} />
        <div class="preset-chips">
          ${U.map(j=>`<button class="preset-chip" data-max-warm-preset="${j.val}" type="button" ${p?"disabled":""}>${r(j.label)}</button>`).join("")}
        </div>
        <div class="modal-hint">${o("同时保留在后台的网页实例数（2–24）。常用账号多可调大至 16–24；调大将增加内存占用。")}</div>
      </div>
      <div class="setting-field">
        <div class="setting-field-head">
          <label class="modal-desc" for="modal-idle-reclaim-input">${o("后台空闲自动回收（分钟）")}</label>
        </div>
        <input id="modal-idle-reclaim-input" class="modal-input" type="number" min="0" max="180" step="1" value="${r(String(a.idleReclaimMins))}" ${p?"disabled":""} />
        <div class="preset-chips">
          ${R.map(j=>`<button class="preset-chip" data-idle-reclaim-preset="${j.val}" type="button" ${p?"disabled":""}>${r(j.label)}</button>`).join("")}
        </div>
        <div class="modal-hint">${o("超过此时长未使用的后台网页将自动释放（最低保留一半热槽，切入群聊不再清空）；设为 0 表示不自动回收。")}</div>
      </div>
      ${F.length>0?`
        <div class="setting-field">
          <div class="setting-field-head">
            <span class="modal-desc">${o("Muse / Hark 原生轻量模式")}</span>
            <span class="modal-hint">${o("{0} 个网页端 · {1} 个轻量",ne,ae)}</span>
          </div>
          <div class="preset-chips">
            <button id="modal-batch-lightweight-on-btn" class="btn mini-test-btn" type="button" ${p||ne===0?"disabled":""}>${o("一键全部切轻量")}</button>
            <button id="modal-batch-lightweight-off-btn" class="btn mini-test-btn" type="button" ${p||ae===0?"disabled":""}>${o("全部切回网页")}</button>
          </div>
          <div class="modal-hint">${o("轻量模式不启网页视图、不占保活名额，几十个账号也能秒切并收发消息；遇到风控验证时点「切回网页端」即可。")}</div>
        </div>
      `:""}
      <div class="setting-field">
        <div class="setting-field-head">
          <label class="modal-desc" for="modal-sync-interval-input">${o("后台静默保活 / 额度检测间隔（分钟）")}</label>
        </div>
        <input id="modal-sync-interval-input" class="modal-input" type="number" min="0" max="120" step="1" value="${r(String(a.silentSyncIntervalMins))}" ${p?"disabled":""} />
        <div class="preset-chips">
          ${_.map(j=>`<button class="preset-chip" data-sync-interval-preset="${j.val}" type="button" ${p?"disabled":""}>${r(j.label)}</button>`).join("")}
        </div>
        <div class="modal-hint">${o("窗口切回与定时检查均受此间隔限制；设为 0 则仅手动刷新。")}</div>
      </div>
      `}
    `,Te=`
      <div class="setting-field">
        <div class="setting-field-head">
          <span class="modal-desc">${o("消息提醒与提示音（协议直聊 / 群聊回复）")}</span>
          <button id="modal-test-notify-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("测试通知")}</button>
        </div>
        <label class="setting-row" for="modal-reply-notification-checkbox">
          <span class="setting-label">${o("AI 回复时弹出系统通知")}</span>
          <input id="modal-reply-notification-checkbox" class="setting-checkbox" type="checkbox" ${a.replyNotificationEnabled?"checked":""} ${p?"disabled":""} />
        </label>
        <label class="setting-row" for="modal-reply-sound-checkbox">
          <span class="setting-label">${o("AI 回复时播放提示音")}</span>
          <input id="modal-reply-sound-checkbox" class="setting-checkbox" type="checkbox" ${a.replySoundEnabled?"checked":""} ${p?"disabled":""} />
        </label>
        <div class="notify-sound-panel">
          <div class="notify-sound-row">
            <span class="notify-sound-label">${o("提示音音量")}</span>
            <div class="notify-sound-controls">
              <input id="modal-reply-sound-volume" class="notify-volume-slider" type="range" min="10" max="100" step="5" value="${r(String(a.replySoundVolume))}" ${p?"disabled":""} />
              <span id="modal-reply-sound-volume-pct" class="notify-volume-pct">${r(String(a.replySoundVolume))}%</span>
              <button id="modal-preview-sound-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("试听")}</button>
            </div>
          </div>
          <div class="notify-sound-row">
            <span class="notify-sound-label">${o("内置音效")}</span>
            <div class="notify-sound-presets">
              ${(()=>{const j=a.replySoundPreset,H=!!a.replySoundCustomDataUrl;return el.map(ge=>`<button class="notify-preset-btn${!H&&j===ge.id?" active":""}" type="button" data-reply-sound-preset="${ge.id}" ${p?"disabled":""}>${o(ge.label)}</button>`).join("")})()}
            </div>
          </div>
          <div class="notify-sound-row">
            <span class="notify-sound-label">${o("通知音效")}</span>
            ${(()=>{const j=a.replySoundCustomDataUrl?a.replySoundCustomName||u("自定义通知音"):`${u("内置")} · ${u(Rs(a.replySoundPreset).label)}`;return`<span class="notify-sound-name" title="${r(j)}">${r(j)}</span>`})()}
            <div class="notify-sound-actions">
              <input id="modal-reply-sound-file" type="file" accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac,.webm" hidden />
              <button id="modal-pick-sound-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("选择音频")}</button>
              ${a.replySoundCustomDataUrl?`<button id="modal-clear-sound-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("恢复默认")}</button>`:""}
            </div>
          </div>
          <div class="modal-hint">${o("内置 4 套通知音效，也可上传 MP3 / WAV / M4A / OGG 自定义音频（2MB 以内）。")}</div>
        </div>
        <label class="setting-row" for="modal-notify-background-only-checkbox">
          <span class="setting-label">${o("仅窗口后台或非当前会话时提醒")}</span>
          <input id="modal-notify-background-only-checkbox" class="setting-checkbox" type="checkbox" ${a.notifyOnlyWhenBackground?"checked":""} ${p?"disabled":""} />
        </label>
        <div class="modal-hint">${o("覆盖协议直聊与群聊 AI 回复，可随时关闭通知或声音；网页模式不触发。")}</div>
      </div>
    `,we=ee?"":`
      <div class="setting-field bridge-settings-card">
        <div class="setting-field-head">
          <span class="modal-desc">${o("Chrome 浏览器伴侣（多账号操控 Chrome）")}</span>
          ${(()=>{const j=a.bridgeStatus,H=j!=null&&j.running?"ok":j!=null&&j.lastError?"err":"",ge=j!=null&&j.running?u("监听中 · {0} 个扩展已连接",j.connectedClients):j!=null&&j.lastError?u("启动失败"):u("未启用");return`<span class="shortcut-status-pill ${H}" title="${r((j==null?void 0:j.lastError)??"")}">${r(ge)}</span>`})()}
        </div>
        <label class="setting-row" for="modal-bridge-enabled-checkbox">
          <span class="setting-label">${o("启用桌面端本地桥接服务（仅限 127.0.0.1 扩展连接）")}</span>
          <input id="modal-bridge-enabled-checkbox" class="setting-checkbox" type="checkbox" ${a.bridgeEnabled?"checked":""} ${p||a.bridgeSaving?"disabled":""} />
        </label>
        <div class="bridge-grid">
          <div>
            <label class="bridge-sub-label" for="modal-bridge-port-input">${o("本地端口（1024–65535）")}</label>
            <input id="modal-bridge-port-input" class="modal-input" type="number" min="1024" max="65535" value="${r(String(a.bridgePort))}" ${p||a.bridgeSaving?"disabled":""} />
          </div>
          <div>
            <label class="bridge-sub-label" for="modal-bridge-steps-input">${o("自动执行最大步数（1–30）")}</label>
            <input id="modal-bridge-steps-input" class="modal-input" type="number" min="1" max="30" value="${r(String(a.bridgeMaxSteps))}" ${p||a.bridgeSaving?"disabled":""} />
          </div>
        </div>
        <label class="setting-row" for="modal-bridge-approval-checkbox">
          <span class="setting-label">${o("高危操作（密码框/付款/删除/提交）前人工确认")}</span>
          <input id="modal-bridge-approval-checkbox" class="setting-checkbox" type="checkbox" ${a.bridgeRequireApproval?"checked":""} ${p||a.bridgeSaving?"disabled":""} />
        </label>
        <div>
          <span class="bridge-sub-label">${o("配对密钥")}</span>
          <div class="bridge-token-row">
            <input id="modal-bridge-token-input" class="modal-input" type="text" readonly value="${r(((c=e.settings.browserBridge)==null?void 0:c.token)??"")}" placeholder="${o("点击「应用并启用」自动生成")}" />
            <button id="modal-bridge-copy-token-btn" class="btn mini-test-btn" type="button" ${(((v=e.settings.browserBridge)==null?void 0:v.token)??"").trim()?"":"disabled"}>${o("复制密钥")}</button>
            <button id="modal-bridge-regen-token-btn" class="btn mini-test-btn" type="button" ${p||a.bridgeSaving?"disabled":""}>${o("重置密钥")}</button>
          </div>
        </div>
        <div class="bridge-actions-row">
          <button id="modal-bridge-apply-btn" class="btn mini-test-btn primary" type="button" ${p||a.bridgeSaving?"disabled":""}>${a.bridgeSaving?u("处理中..."):a.bridgeEnabled?u("应用并启用"):u("保存配置")}</button>
          <button id="modal-bridge-open-ext-btn" class="btn mini-test-btn" type="button" ${p||a.bridgeSaving?"disabled":""}>${o("一键准备扩展目录")}</button>
          <button id="modal-bridge-copy-chrome-url-btn" class="btn mini-test-btn" type="button">${o("复制 chrome://extensions")}</button>
        </div>
        ${(m=a.bridgeStatus)!=null&&m.lastError?`<div class="modal-hint error-hint">${r(oe(a.bridgeStatus.lastError))}</div>`:""}
        ${a.bridgeMessage?`<div class="modal-hint ok-hint">${r(a.bridgeMessage)}</div>`:""}
        <div class="modal-hint">${o("安装步骤：① 点「一键准备扩展目录」（自动定并选中 {0} 文件夹）；② 点「复制 chrome://extensions」在 Chrome / Edge 打开并开启右上角「开发者模式」；③ 直接把选中的 {0} 文件夹拖进扩展页面（或点「加载未打包的扩展程序」选中该文件夹），再把上方端口与配对密钥填入扩展。","<code>browser-extension</code>")}</div>
      </div>
      ${Jw(a,e)}
      ${(()=>{const j=it(e);return $a().map(H=>{var ge;return((ge=H.renderSettingsSection)==null?void 0:ge.call(H,j))??""}).join("")})()}
      `,Se=`
      ${z?`
      <div class="setting-field">
        <div class="setting-field-head">
          <span class="modal-desc">${o("多账号独立代理池（路由器模式）")}</span>
          <button id="settings-open-proxy-pool-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("管理代理池 ({0})",(e.proxyPools??[]).length)}</button>
        </div>
        <div class="modal-hint">${o("也可在账号列表顶部工具栏直接点击「代理池」，支持 HTTP / SOCKS5（含账密）与故障自动切换。")}</div>
      </div>
      `:""}
      ${ee?"":`
      <div class="setting-field">
        <label class="setting-row" for="modal-proto-capture-checkbox">
          <span class="setting-label">${o("协议接口抓包诊断（调试授权弹窗与上传）")}</span>
          <input id="modal-proto-capture-checkbox" class="setting-checkbox" type="checkbox" ${e.protocolCaptureEnabled?"checked":""} ${p?"disabled":""} />
        </label>
        <div class="setting-field-head">
          <span class="modal-hint">${o("开启后在右侧账号页面触发一次「允许/拒绝」或图片上传，再点击导出（自动脱敏 Cookie 与密钥）。")}</span>
          <button id="modal-export-proto-capture-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("导出抓包")}</button>
        </div>
      </div>
      `}
      <div class="setting-field">
        <label class="setting-row" for="modal-telemetry-enabled-checkbox">
          <span class="setting-label">${o("匿名使用统计（帮助改进常用功能与稳定性）")}</span>
          <input id="modal-telemetry-enabled-checkbox" class="setting-checkbox" type="checkbox" ${a.telemetryEnabled?"checked":""} ${p?"disabled":""} />
        </label>
        <div class="modal-hint">${o("仅上报功能计数、版本号与平台等匿名指标，不包含账号、Cookie、聊天记录、提示词或代理地址；取消勾选后立即停止统计。")}</div>
      </div>
      <div class="setting-field">
        <div class="setting-field-head">
          <span class="modal-desc">${o("一键收集并上报脱敏日志")}</span>
        </div>
        <div class="modal-hint" style="margin-bottom:6px;">${o("遇到闪退、掉线或报错时可手动收集运行日志；已自动剥离 Cookie、Token、密钥、邮箱、手机号与本机用户名，决不会自动上传。")}</div>
        <input id="modal-diag-summary-input" class="modal-input" maxlength="300" placeholder="${o("补充遇到的问题简述（选填，例如：macOS 切号闪退 / 群聊报 TLS 错误）")}" value="${r(a.diagSummary)}" ${p||a.diagBusy?"disabled":""} />
        <div class="preset-chips" style="margin-top:8px;">
          <button id="modal-diag-preview-btn" class="btn mini-test-btn" type="button" ${p||a.diagBusy?"disabled":""}>${a.diagBusy?o("生成中..."):o("预览脱敏日志")}</button>
          <button id="modal-diag-submit-btn" class="btn primary mini-test-btn" type="button" ${p||a.diagBusy?"disabled":""}>${o("一键上报日志")}</button>
          <button id="modal-diag-export-btn" class="btn mini-test-btn" type="button" ${p||a.diagBusy?"disabled":""}>${o("导出本地日志")}</button>
        </div>
        ${a.diagError?`<div class="update-error-box" style="margin-top:8px;" role="alert">${r(oe(a.diagError))}</div>`:""}
        ${a.diagResult?`<div class="diag-result-box">
                <div>
                  ${a.diagResult.reportId?`<span>${o("工单号：")}</span><code class="mono">${r(a.diagResult.reportId)}</code>`:""}
                  <div class="modal-hint" style="margin-top:2px;">${r(oe(a.diagResult.message))}</div>
                </div>
                ${a.diagResult.reportId?`<button id="modal-diag-copy-id-btn" class="btn mini-test-btn" type="button">${o("复制工单号")}</button>`:""}
              </div>`:""}
        ${a.diagPreview?`<div class="diag-preview-box">
                <div class="modal-hint">${o("环境摘要（已脱敏）")}</div>
                <pre class="diag-preview-pre">${r(JSON.stringify(a.diagPreview.meta,null,2))}</pre>
                <div class="modal-hint" style="margin-top:6px;">${o("脱敏日志预览（{0} 行 · {1} KB）",a.diagPreview.logLines,Math.max(.1,Number((a.diagPreview.byteSize/1024).toFixed(1))))}</div>
                <pre class="diag-preview-pre">${r(a.diagPreview.logsPreview||"(empty)")}</pre>
              </div>`:""}
      </div>
    `,Ue=`
      <div class="appearance-section">
        <div class="appearance-row-head">
          <div>
            <div class="appearance-title">${o("主题模式")}</div>
            <div class="appearance-sub">${o("全局浅色 / 深色毛玻璃画布")}</div>
          </div>
          <div class="appearance-seg" role="group">
            ${["light","dark","system"].map(j=>`<button class="appearance-seg-btn ${xt===j?"active":""}" data-appearance-theme="${j}" type="button">${o(j==="light"?"白天":j==="dark"?"夜晚":"跟随系统")}</button>`).join("")}
          </div>
        </div>
      </div>
      <div class="appearance-section">
        <div>
          <div class="appearance-title">${o("强调色")}</div>
          <div class="appearance-sub">${o("仅作用于按钮、气泡与选中状态，不改变背景画布")}</div>
        </div>
        <div class="appearance-swatches">
          ${F$.map(j=>`<button class="appearance-swatch ${ct.accent.toLowerCase()===j.color.toLowerCase()?"active":""}" style="background:${j.color};" title="${r(u(j.label))}" data-appearance-accent="${j.color}" type="button">${ct.accent.toLowerCase()===j.color.toLowerCase()?"✓":""}</button>`).join("")}
          <label class="appearance-custom-color-label" title="${o("自定义强调色")}">
            <input id="appearance-custom-accent" class="appearance-custom-color-input" type="color" value="${r(ct.accent)}" />
          </label>
        </div>
      </div>
      <div class="appearance-section">
        <div class="appearance-row-head">
          <div class="appearance-title">${o("界面密度")}</div>
          <div class="appearance-seg" role="group">
            <button class="appearance-seg-btn ${ct.density==="comfortable"?"active":""}" data-appearance-density="comfortable" type="button">${o("舒适")}</button>
            <button class="appearance-seg-btn ${ct.density==="compact"?"active":""}" data-appearance-density="compact" type="button">${o("紧凑")}</button>
          </div>
        </div>
        <div class="notify-sound-row">
          <span class="notify-sound-label">${o("界面缩放")}</span>
          <div class="notify-sound-controls">
            <input id="modal-ui-zoom-slider" class="notify-volume-slider" type="range" min="${Uh}" max="${Hh}" step="${tl}" value="${r(String(a.uiZoomPercent))}" ${p?"disabled":""} />
            <span id="modal-ui-zoom-pct" class="notify-volume-pct">${r(String(a.uiZoomPercent))}%</span>
            <button id="modal-ui-zoom-reset-btn" class="btn mini-test-btn" type="button" ${p?"disabled":""}>${o("重置")}</button>
          </div>
        </div>
        <div class="notify-sound-row">
          <span class="notify-sound-label">${o("常用档")}</span>
          <div class="notify-sound-presets">
            ${(()=>{const j=a.uiZoomPercent;return tw.map(H=>`<button class="notify-preset-btn${j===H?" active":""}" type="button" data-ui-zoom-preset="${H}" ${p?"disabled":""}>${H}%</button>`).join("")})()}
          </div>
        </div>
        <div class="notify-sound-row">
          <span class="notify-sound-label">${o("毛玻璃模糊强度")}</span>
          <div class="notify-sound-controls">
            <input id="appearance-blur-slider" class="notify-volume-slider" type="range" min="0" max="60" step="2" value="${ct.glassBlurPx}" />
            <span id="appearance-blur-val" class="notify-volume-pct">${ct.glassBlurPx}px</span>
          </div>
        </div>
      </div>
      ${!ee&&nr()?`
      <div class="appearance-section">
        <label class="setting-row" style="padding:0;" for="appearance-social-enabled">
          <div>
            <div class="appearance-title">${o("启用社交账号功能")}</div>
            <div class="appearance-sub">${o("开启后展示社交侧栏、指纹容器与协议接入入口；关闭可保持界面简洁")}</div>
          </div>
          <input id="appearance-social-enabled" class="setting-checkbox" type="checkbox" ${Uo?"checked":""} />
        </label>
        ${Uo?`
        <div class="appearance-row-head" style="padding-top:10px;border-top:1px solid var(--wx-border);margin-top:8px;">
          <div>
            <div class="appearance-title">${o("侧栏停靠置")}</div>
            <div class="appearance-sub">${o("两侧分栏在宽屏默认并排显示；收归左侧栏将在左侧导航栏顶部切换，也可在侧栏顶部一键互切")}</div>
          </div>
          <div class="appearance-seg" role="group">
            <button class="appearance-seg-btn ${Yn==="split"?"active":""}" data-appearance-social-switch="split" type="button">${o("两侧分栏")}</button>
            <button class="appearance-seg-btn ${Yn==="rail"?"active":""}" data-appearance-social-switch="rail" type="button">${o("收归左侧栏")}</button>
          </div>
        </div>
        `:""}
      </div>
      `:""}
      <div class="appearance-section">
        <label class="setting-row" style="padding:0;" for="appearance-reduce-motion">
          <div>
            <div class="appearance-title">${o("减少动态效果")}</div>
            <div class="appearance-sub">${o("关闭滑动与淡入过渡动画")}</div>
          </div>
          <input id="appearance-reduce-motion" class="setting-checkbox" type="checkbox" ${ct.reduceMotion?"checked":""} />
        </label>
        <label class="setting-row" style="padding:4px 0 0;" for="appearance-perf-mode">
          <div>
            <div class="appearance-title">${o("性能模式")}</div>
            <div class="appearance-sub">${o("多开会话窗口时关闭毛玻璃与环境光晕以节省 GPU")}</div>
          </div>
          <input id="appearance-perf-mode" class="setting-checkbox" type="checkbox" ${ct.performanceMode?"checked":""} />
        </label>
      </div>
      <div class="modal-hint">${o("本页外观与毛玻璃选项即时生效并自动保存在本地；其余分页设置请点击右下角「保存」。")}</div>
    `,J=ie==="appearance"?Ue:ie==="automation"?pe:ie==="notifications"?Te:ie==="integrations"&&!ee?we:ie==="network"?Se:fe,Y=me.find(j=>j.id===ie)??me[0];return ee?`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card settings-modal-card">
          <div class="settings-mobile-head">
            <div class="modal-title">${u("应用设置")}</div>
            <button id="settings-close-x-btn" class="ghost-icon-btn modal-close-x" type="button" aria-label="${o("关闭")}" title="${o("关闭")}" ${p?"disabled":""}>${bs}</button>
          </div>
          <div class="settings-tabs" role="tablist">
            ${me.map(j=>`<button class="settings-tab-btn${ie===j.id?" active":""}" type="button" role="tab" aria-selected="${ie===j.id?"true":"false"}" data-settings-tab="${j.id}" ${p?"disabled":""}>${r(j.label)}</button>`).join("")}
          </div>
          <div class="settings-tab-body" role="tabpanel">
            ${J}
          </div>
          ${a.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(a.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button" ${p?"disabled":""}>${o("取消")}</button>
            <button id="modal-confirm-btn" class="btn primary" type="button" ${p?"disabled":""}>${u(p?"保存中...":"保存")}</button>
          </div>
        </div>
      </div>
    `:`
        <div class="${tt()}" role="dialog" aria-modal="true">
          <div class="modal-card settings-modal-card is-two-col">
            <div class="settings-shell">
              <aside class="settings-nav-col" role="tablist" aria-label="${o("设置分类")}">
                <div class="settings-nav-title">${o("设置")}</div>
                ${me.map(j=>`
                      <button class="settings-nav-item${ie===j.id?" active":""}" type="button" role="tab" aria-selected="${ie===j.id?"true":"false"}" data-settings-tab="${j.id}" ${p?"disabled":""}>
                        <span class="settings-nav-dot" aria-hidden="true"></span>
                        <span>${r(j.label)}</span>
                      </button>
                    `).join("")}
                <div class="settings-nav-footer">
                  <button id="settings-community-btn" class="settings-nav-link" type="button" title="${o("Community")}">
                    <span class="settings-nav-link-icon">${Dl}</span>
                    <span>${o("AI 交流群")}</span>
                  </button>
                  <button id="settings-sponsor-btn" class="settings-nav-link" type="button" title="${o("Sponsor")}">
                    <span class="settings-nav-link-icon">${Ll}</span>
                    <span>${o("Token 赞助")}</span>
                  </button>
                  <button id="settings-update-btn" class="settings-nav-link" type="button">
                    <span class="settings-nav-link-icon">${ih}</span>
                    <span>${o("检查更新")}</span>
                    ${(f=he.result)!=null&&f.hasUpdate?`<span class="settings-nav-badge">v${r(he.result.latestVersion)}</span>`:""}
                  </button>
                </div>
              </aside>
              <div class="settings-content-col">
                <div class="settings-content-head">
                  <span>${r(Y.label)}</span>
                  <button id="settings-close-x-btn" class="ghost-icon-btn modal-close-x" type="button" aria-label="${o("关闭")}" title="${o("关闭")}" ${p?"disabled":""}>${bs}</button>
                </div>
                <div class="settings-tab-body" role="tabpanel">
                  ${J}
                </div>
                ${a.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(a.error))}</div>`:""}
                <div class="settings-content-footer">
                  <span class="modal-hint">${o("外观与主题即时生效；其余选项点「保存」应用")}</span>
                  <div style="display:flex;gap:8px;flex-shrink:0;">
                    <button id="modal-cancel-btn" class="btn" type="button" ${p?"disabled":""}>${o("关闭")}</button>
                    <button id="modal-confirm-btn" class="btn primary" type="button" ${p?"disabled":""}>${u(p?"保存中...":"保存")}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `}if(a.kind==="add"||a.kind==="rename"){const p=a.kind==="add",S=!!a.saving,N=!!a.proxyTesting,_=Oo(s),U=a.kind==="add"?a.providerId:null,R=U?e.providers.find(H=>H.id===U)??n:n,F=p?u("新增 {0} 账号",r(Fe(R))):u("账号设置"),ae=u(p?"备注名称（留空则自动获取登录邮箱）":"备注名称（留空保留原备注）"),ne=a.proxyTestResult,ee=!!a.proxyRotating,z=a.kind==="rename"?a.account:null,me=z?e.accounts.find(H=>H.providerId===z.providerId&&H.uuid===z.uuid)??z:null,ve=me?Wa(me):null,ie=a,fe=Mt()&&p&&!!ie.batchMode,pe=fe?Fr(ie.batchTextDraft??"",ie.batchFiles??[]):[],Te=e.proxyPools??[],we=ie.proxyPoolIdDraft?Te.find(H=>H.id===ie.proxyPoolIdDraft)??null:null,Se=we?we.proxies.some(H=>/\{session\}|%7bsession%7d/i.test(H)):/\{session\}|%7bsession%7d/i.test(a.proxyDraft),Ue=we?[...(we.subscriptionNodes??[]).filter(H=>H.enabled).map(H=>({id:H.id,label:`[${H.protocol.toUpperCase()}] ${H.name}`})),...we.proxies.map(H=>({id:`manual:${H}`,label:u("[手动] {0}",H)}))]:[],J=!!(a.proxyDraft.trim()||ie.proxyPoolIdDraft||a.proxyViaRelayDraft||a.timezoneDraft.trim()||($=a.cookieDraft)!=null&&$.trim()||ne||a.cookieImporting),Y=!!(ie.advancedExpanded||J),j=`
      ${_?`
        ${Te.length>0?`
          <label class="modal-desc" for="modal-proxy-pool-select">${o("代理方式（绑定代理池或使用独立代理）")}</label>
          <select id="modal-proxy-pool-select" class="modal-input modal-select" ${S||N?"disabled":""}>
            <option value="" ${we?"":"selected"}>${o("不使用代理池（独立代理 / 系统直连）")}</option>
            ${Te.map(H=>`<option value="${r(H.id)}" ${ie.proxyPoolIdDraft===H.id?"selected":""}>${o(H.dynamicRotating?"代理池 · {0} [动态]":"代理池 · {0}",r(H.name))}</option>`).join("")}
          </select>
        `:""}
        ${we?`
              <label class="modal-desc" for="modal-proxy-pool-node-select">${o("池内指定节点（可选，默认按账号自动分散）")}</label>
              <div class="proxy-input-row">
                <select id="modal-proxy-pool-node-select" class="modal-input modal-select" ${S||N?"disabled":""}>
                  <option value="" ${ie.proxyPoolNodeIdDraft?"":"selected"}>${o("自动分配（故障自动切换）")}</option>
                  ${Ue.map(H=>`<option value="${r(H.id)}" ${ie.proxyPoolNodeIdDraft===H.id?"selected":""}>${r(H.label)}</option>`).join("")}
                </select>
                ${!p&&Se?`<button id="proxy-rotate-session-btn" class="btn mini-test-btn" type="button" ${S||N||ee?"disabled":""}>${u(ee?"切换中...":"换 IP")}</button>`:""}
                <button id="proxy-test-btn" class="btn mini-test-btn" type="button" ${S||N||ee?"disabled":""}>${u(N?"探测中...":"测速查IP")}</button>
              </div>
            `:`
              <label class="modal-desc" for="modal-proxy-input">${o("独立代理（HTTP / HTTPS / SOCKS5，留空使用系统网络）")}</label>
              <div class="proxy-input-row">
                <input id="modal-proxy-input" class="modal-input" maxlength="512" placeholder="${o("http:// / https:// / socks5://user:pass@ip:port")}" value="${r(a.proxyDraft)}" autocomplete="off" spellcheck="false" ${S?"disabled":""} />
                ${!p&&Se?`<button id="proxy-rotate-session-btn" class="btn mini-test-btn" type="button" ${S||N||ee?"disabled":""}>${u(ee?"切换中...":"换 IP")}</button>`:""}
                <button id="proxy-test-btn" class="btn mini-test-btn" type="button" ${S||N||ee?"disabled":""}>${u(N?"探测中...":"测速查IP")}</button>
              </div>
              ${le(e.platform)?"":`
                    <label class="modal-check-row">
                      <input id="modal-proxy-via-relay-toggle" class="setting-checkbox" type="checkbox" ${a.proxyViaRelayDraft?"checked":""} ${S||N?"disabled":""} />
                      <span>${o("经全局前置线路中转（二级链式代理：前置线路 → 落地 IP）")}</span>
                    </label>
                    ${a.proxyViaRelayDraft?`<div class="modal-hint">${(I=e.settings.relayProxy)!=null&&I.enabled?o("当前已启用前置线路；开启后本机无需运行 Clash / 小火箭即可完成「前置线路 → 落地 IP」双层链式访问。"):o("尚未在「代理池」中启用全局前置线路；请先在右上角「代理池」设置并开启前置中转。")}</div>`:""}
                  `}
            `}
        ${ne?`<div id="proxy-test-result" class="proxy-test-box ${ne.ok?"ok":"err"}">${r(ne.message)}</div>`:""}
        <div class="modal-hint">${we?o("固定节点后该账号优先走所选节点；若全部池节点挂掉则拦截直连。点击「测速查IP」可实时验证命中节点与出口 IP。"):o("仅作用于内嵌页面与协议直连（外部浏览器与更新检查不走此代理）；支持 Resin 粘性模板 {0}、{1}、{2}。","<code>{account}</code>","<code>{provider}</code>","<code>{short_uuid}</code>")}</div>
      `:""}
      <label class="modal-desc" for="modal-timezone-input">${o("自定义时区（留空跟随系统）")}</label>
      <input id="modal-timezone-input" class="modal-input" maxlength="64" placeholder="${o("IANA 时区（例如 America/New_York、Asia/Tokyo）")}" value="${r(a.timezoneDraft)}" autocomplete="off" spellcheck="false" ${S?"disabled":""} />
      <div class="preset-chips">
        ${qb.map(H=>`<button class="preset-chip" data-timezone-preset="${r(H.value)}" type="button" ${S?"disabled":""}>${r(u(H.label))}</button>`).join("")}
      </div>
      <div class="modal-hint">${u(s==="windows"?"通过 WebView2 原生接口按账号独立生效，留空则使用系统时区。":"文档加载前注入该账号独立页面，支持夏令时，留空则使用系统时区。")}</div>
      ${!p&&((me==null?void 0:me.providerId)==="hark"||(me==null?void 0:me.providerId)==="muse")?`
        <label class="modal-check-row">
          <input id="modal-lightweight-toggle" class="setting-checkbox" type="checkbox" ${a.lightweightChat?"checked":""} ${S?"disabled":""} />
          <span>${o("原生轻量单聊模式（直接用协议卡片对话并释放右侧 WebView 内存；遇到授权确认或复杂网页操作时可随时切回网页端）")}</span>
        </label>
      `:""}
      ${fe?"":`
        <div class="cookie-import-section">
          <label class="modal-desc" for="modal-cookie-import-input">${u(p?"导入 Cookie（可选，支持从 Chrome 等浏览器登录后粘贴）":"导入 Cookie（支持从 Chrome 等浏览器登录后粘贴）")}</label>
          <textarea id="modal-cookie-import-input" class="modal-textarea compact-cookie-textarea" rows="3" placeholder="${o("粘贴 Cookie 请求头（a=1; b=2）、Netscape cookies.txt 或浏览器导出的 JSON 数组...")}" ${S?"disabled":""}>${r(a.cookieDraft??"")}</textarea>
          ${p?`
            <div class="modal-hint">${o("留空则创建后手动登录；粘贴 Cookie 后点击「创建并打开」将直接导入并登录。")}</div>
          `:`
            <div class="cookie-import-actions">
              <span class="modal-hint">${o("适用于 Google OAuth 无法在内置窗口直接登录的场景；导入后自动刷新当前账号。")}</span>
              <button id="modal-import-cookie-btn" class="btn mini-test-btn" type="button" ${S||a.cookieImporting?"disabled":""}>${a.cookieImporting?u("导入中..."):u("导入 Cookie")}</button>
            </div>
          `}
        </div>
      `}
    `;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div class="modal-title">${F}</div>
          ${p&&Mt()?`
            <div class="settings-tabs" role="tablist" style="margin-bottom:10px;">
              <button class="settings-tab-btn${fe?"":" active"}" type="button" data-add-mode="single" ${S?"disabled":""}>${o("单个创建")}</button>
              <button class="settings-tab-btn${fe?" active":""}" type="button" data-add-mode="batch" ${S?"disabled":""}>${o("批量导入 Cookie")}</button>
            </div>
          `:""}
          ${fe?"":`
            <label class="modal-desc" for="modal-alias-input">${o("Account name (optional)")}</label>
            <input id="modal-alias-input" class="modal-input" maxlength="60" placeholder="${ae}" aria-label="${o("备注名称")}" value="${r(a.draft)}" ${S?"disabled":""} />
            ${p?`<div class="modal-hint" style="margin-top:6px;">${o("Just enter a name (or leave blank) and click Create and open to sign in. Everything below is optional.")}</div>`:""}
          `}
          ${ve?`<div class="cookie-detail-box ${ve.tone}" title="${r(ve.tooltip)}"><span class="cookie-expiry-dot"></span><span>${r(ve.detailText)}</span></div>`:""}
          ${fe?`
            <div class="cookie-import-section">
              <div class="setting-field-head" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                <label class="modal-desc" for="modal-batch-cookie-input" style="margin:0;">${o("批量粘贴或导入多份 Cookie（每行 1 个账号，或用 --- 分隔 Netscape / JSON）")}</label>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <input id="modal-batch-cookie-files" type="file" multiple accept=".json,.txt" style="display:none" />
                  <button id="modal-batch-file-btn" class="btn mini-test-btn" type="button" ${S?"disabled":""}>${o("选择多个文件")}</button>
                  ${(((k=ie.batchFiles)==null?void 0:k.length)??0)>0?`<button id="modal-batch-file-clear" class="btn mini-test-btn" type="button" ${S?"disabled":""}>${o("清空文件 ({0})",String(((E=ie.batchFiles)==null?void 0:E.length)??0))}</button>`:""}
                </div>
              </div>
              <textarea id="modal-batch-cookie-input" class="modal-textarea compact-cookie-textarea" rows="5" placeholder="${o(`每行一条：a=1; b=2 或 备注----a=1; b=2
多份 Netscape / JSON 可用独立行 --- 分隔，或直接点右上角批量选择多个 Cookie 文件`)}" ${S?"disabled":""}>${r(ie.batchTextDraft??"")}</textarea>
              <div class="modal-hint" id="modal-batch-count-hint">${o("已识别 {0} 个待导入账号（将统一应用上方代理与时区设置，备注留空自动提取登录邮箱）",String(pe.length))}</div>
              ${ie.batchResult?`
                <div class="cookie-detail-box ${ie.batchResult.failed>0?"warn":"ok"}" style="margin-top:8px;flex-direction:column;align-items:flex-start;gap:4px;">
                  <div><strong>${o("导入结果：成功 {0} 个，失败 {1} 个",String(ie.batchResult.succeeded),String(ie.batchResult.failed))}</strong></div>
                  ${ie.batchResult.results.filter(H=>!H.ok).slice(0,6).map(H=>`<div style="font-size:11.5px;">#${H.index+1} ${r(H.alias)}：${r(oe(H.error||"导入失败"))}</div>`).join("")}
                </div>
              `:""}
            </div>
          `:""}
          <details id="modal-advanced-details" class="ph-adv-details" ${Y?"open":""}>
            <summary class="ph-adv-summary">
              <span class="ph-adv-title">${o("Advanced options")}</span>
              <span class="ph-adv-sub">${o("Optional · Proxy, Time zone, Cookie")}</span>
            </summary>
            <div class="ph-adv-body">
              <div class="ph-proxy-guide">
                <div class="ph-proxy-guide-title">🌍 Country / IP Block or Session Expired?</div>
                <div class="ph-proxy-guide-text">
                  For Claude, Grok, or Muse blocks: turn on a device VPN (ProtonVPN / 1.1.1.1 WARP) <strong>OR</strong> assign a dedicated proxy below for this account only.
                </div>
                <div class="ph-proxy-guide-codes">
                  <code>http://user:pass@ip:port</code>
                  <code>socks5://ip:port</code>
                </div>
              </div>
              ${j}
            </div>
          </details>
          ${a.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(a.error))}</div>`:""}
          <div class="modal-footer">
            ${!p&&me?`<div class="modal-footer-left"><button id="modal-clear-data-btn" class="btn danger-outline" type="button" ${S?"disabled":""}>${a.confirmClear?u("确认清空？"):u("清空登录缓存")}</button><button class="btn danger-outline" data-provider-id="${r(me.providerId)}" data-remove-uuid="${r(me.uuid)}" type="button" ${S?"disabled":""}>${o("移除账号")}</button></div>`:""}
            <button id="modal-cancel-btn" class="btn" type="button" ${S?"disabled":""}>${o("取消")}</button>
            <button id="modal-confirm-btn" class="btn primary" type="button" ${S?"disabled":""}>${fe?S?u("批量导入中..."):u("开始批量导入 ({0} 个)",String(pe.length)):u(S?p?"创建中...":"保存中...":p?"创建并打开":"保存")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="group"){const p=a,S=!!p.group,N=!!p.saving,_=e.externalAgents??[],U=e.accounts.filter(me=>rl(e,me)).length+_.length,R=e.accounts.length+_.length-U,F=e.providers.filter(me=>me.enabled).map(me=>{const ve=e.accounts.filter(ie=>ie.providerId!==me.id?!1:rl(e,ie)?!0:!!(S&&ie.authState!=="logged_out"&&p.selectedMembers.some(fe=>fe.providerId===ie.providerId&&fe.uuid===ie.uuid)));return ve.length===0?"":`
          <div class="group-picker-section">
            <div class="group-picker-provider">${Ct(me,"group-picker-plogo")}<span>${r(Fe(me))}</span></div>
            <div class="group-member-list">
              ${ve.map(ie=>{const fe=p.selectedMembers.some(Se=>Se.providerId===ie.providerId&&Se.uuid===ie.uuid),pe=Wa(ie),Te=ie.providerId==="cue"?ie.cueAgents??[]:[],we=Te.length>0?`<div class="cue-subroles-box">
                          <div class="cue-subroles-tip">${o("可选 Cue 角色作为独立成员入群：")}</div>
                          <div class="cue-subroles-grid">
                            ${Te.map(Se=>{const Ue=`${ie.uuid}#${Se.agentUid}`,J=p.selectedMembers.some(Y=>Y.providerId==="cue"&&Y.uuid===Ue);return`
                                  <button
                                    class="cue-subrole-chip ${J?"selected":""}"
                                    data-toggle-group-member="1"
                                    data-member-provider="cue"
                                    data-member-uuid="${r(Ue)}"
                                    title="${r(Se.rolePrompt||Se.description||Se.name)}"
                                    type="button"
                                    ${N?"disabled":""}
                                  >
                                    <span class="cue-subrole-check">${J?"✓":"+"}</span>
                                    <span>${r(Se.name)}</span>
                                  </button>
                                `}).join("")}
                          </div>
                        </div>`:"";return`
                    <div class="group-member-wrap">
                      <button
                        class="group-member-option ${fe?"selected":""}"
                        data-toggle-group-member="1"
                        data-member-provider="${r(ie.providerId)}"
                        data-member-uuid="${r(ie.uuid)}"
                        type="button"
                        ${N?"disabled":""}
                      >
                        <span class="group-check-box">${fe?"✓":""}</span>
                        ${cn(e,ie,ie.alias,"mini")}
                        <span class="group-option-meta">
                          <span class="group-option-name">${r(at(ie.alias))}</span>
                          ${pe?`<span class="group-option-sub">${r(pe.shortText)}</span>`:""}
                        </span>
                      </button>
                      ${we}
                    </div>
                  `}).join("")}
            </div>
          </div>
        `}).filter(Boolean).join(""),ne=[{kind:"openai_api",title:"OpenAI API",pid:"api"},{kind:"local_cli",title:u("本地 CLI"),pid:"cli"}].map(({kind:me,title:ve,pid:ie})=>{const fe=_.filter(pe=>pe.kind===me);return fe.length===0?"":`
          <div class="group-picker-section">
            <div class="group-picker-provider"><span>${r(ve)}</span><span class="group-provider-tag">${o("直连")}</span></div>
            <div class="group-member-list">
              ${fe.map(pe=>{const Te=p.selectedMembers.some(Se=>Se.providerId===ie&&Se.uuid===pe.id),we=pe.kind==="openai_api"?pe.model:pe.command;return`
                    <button
                      class="group-member-option ${Te?"selected":""}"
                      data-toggle-group-member="1"
                      data-member-provider="${ie}"
                      data-member-uuid="${r(pe.id)}"
                      type="button"
                      ${N?"disabled":""}
                    >
                      <span class="group-check-box">${Te?"✓":""}</span>
                      ${cn(e,void 0,pe.name,"mini",pe.kind)}
                      <span class="group-option-meta">
                        <span class="group-option-name">${r(pe.name)}</span>
                        <span class="group-option-sub">${r(we)}</span>
                      </span>
                    </button>
                  `}).join("")}
            </div>
          </div>
        `}).filter(Boolean).join(""),ee=`${F}${ne}`,z=vy(U,R,p.selectedMembers.length,!!ee);return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-modal-card">
          <div class="modal-title">${S?u("编辑「{0}」",r(p.group.name)):u("创建群聊")}</div>
          <input id="modal-group-name-input" class="modal-input" maxlength="32" placeholder="${o("群聊名称（如：产品头脑风暴）")}" aria-label="${o("群聊名称")}" value="${r(p.nameDraft)}" ${N?"disabled":""} />
          <div class="group-picker-head-row">
            <div class="modal-desc">${o("选择参与群聊的网页账号或 API / CLI 成员")}</div>
            <button id="open-external-agents-from-group-btn" class="mini-btn primary-text" type="button" ${N?"disabled":""}>${o("+ 管理 API/CLI")}</button>
          </div>
          <div class="group-member-picker">
            ${ee||`<div class="group-picker-empty">${o("当前没有可用成员，可登录网页或点击右上角添加 API / CLI")}</div>`}
          </div>
          <div id="modal-group-hint" class="modal-hint">${r(z)}</div>
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button" ${N?"disabled":""}>${o("取消")}</button>
            <button id="modal-confirm-btn" class="btn primary" type="button" ${N||p.selectedMembers.length===0?"disabled":""}>${u(N?S?"保存中...":"创建中...":S?"保存":"创建群聊")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="group-knowledge"){const p=a,S=!!p.saving,N=p.skillsDraft.filter(F=>F.enabled).length,_=e.groupChats.find(F=>F.id===p.group.id)??p.group;let U="";if(p.tab==="context")U=`
        <div class="modal-desc">${o("所有被 @ 唤醒的成员在首次进入或配置变更后自动增量同步此上下文，API / CLI 成员每轮自动携带。")}</div>
        <textarea
          id="modal-group-context-input"
          class="modal-textarea"
          rows="8"
          maxlength="8000"
          placeholder="${o("例如：项目采用 Tauri + Rust + TypeScript；核心约束是低内存；当前正在排查…")}"
          ${S?"disabled":""}
        >${r(p.contextDraft)}</textarea>
        <div class="modal-hint"><span id="modal-group-context-count">${p.contextDraft.length}</span>${o("/8000 字符 · 也可点消息「沉淀上下文」或顶部「沉淀本轮结论」")}</div>
      `;else if(p.tab==="skills"){const F=ah.map((ne,ee)=>{const z=p.skillsDraft.some(me=>me.name===ne.name);return`<button class="skill-preset-chip" data-add-skill-preset="${ee}" type="button" title="${r(u(ne.description))}" ${S||z?"disabled":""}>${z?"✓":"+"} ${r(u(ne.name))}</button>`}).join(""),ae=p.skillsDraft.length===0?`<div class="group-picker-empty">${o("暂未添加共享技能，可点击上方预设或下方自定义添加。")}</div>`:p.skillsDraft.map(ne=>`
              <div class="skill-card ${ne.enabled?"":"disabled"}">
                <div class="skill-card-head">
                  <label class="skill-toggle-label">
                    <input type="checkbox" data-toggle-skill-id="${r(ne.id)}" ${ne.enabled?"checked":""} ${S?"disabled":""} />
                    <span class="skill-card-name">${r(ne.name)}</span>
                  </label>
                  <div class="skill-card-ops">
                    <button class="mini-btn" data-edit-skill-id="${r(ne.id)}" type="button" ${S?"disabled":""}>${o("编辑")}</button>
                    <button class="mini-btn danger-text" data-delete-skill-id="${r(ne.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                  </div>
                </div>
                <div class="skill-card-desc">${r(ne.description||ne.content)}</div>
              </div>
            `).join("");U=`
        <div class="skill-presets-row">
          <span class="skill-presets-label">${o("预设：")}</span>
          ${F}
        </div>
        <div class="skills-list">${ae}</div>
        <div class="skill-editor-box">
          <div class="skill-editor-title">${p.editingSkillId?u("编辑共享技能"):u("添加自定义技能")}</div>
          <input id="modal-skill-name-input" class="modal-input" maxlength="48" placeholder="${o("技能名称（如：代码审查规范）")}" value="${r(p.skillNameDraft)}" ${S?"disabled":""} />
          <input id="modal-skill-desc-input" class="modal-input" maxlength="120" placeholder="${o("简短说明（选填）")}" value="${r(p.skillDescDraft)}" ${S?"disabled":""} />
          <textarea id="modal-skill-content-input" class="modal-textarea" rows="3" maxlength="2000" placeholder="${o("输入注入给各 AI 成员的技能指令原文…")}" ${S?"disabled":""}>${r(p.skillContentDraft)}</textarea>
          <div class="skill-editor-actions">
            ${p.editingSkillId?`<button id="modal-skill-cancel-edit-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("取消编辑")}</button>`:""}
            <button id="modal-skill-save-btn" class="mini-btn primary-text" type="button" ${S?"disabled":""}>${p.editingSkillId?u("更新技能"):u("+ 添加技能")}</button>
          </div>
        </div>
      `}else if(p.tab==="roles"){const F=_.members.map(ae=>{var Se,Ue;const ne=rt(e,ae),ee=p.rolesDraft.find(J=>Ye(J.member,ae)),z=(ee==null?void 0:ee.role)??"",me=(ee==null?void 0:ee.workNote)??"",ve=(ee==null?void 0:ee.cueAgentUid)??"",ie=!ne.isExternal&&((Se=ne.acc)==null?void 0:Se.providerId)==="cue"?ne.acc.cueAgents??[]:[],fe=ie.length>0?`
                <select
                  class="modal-input modal-select role-cue-agent-select"
                  data-role-cue-agent-provider="${r(ae.providerId)}"
                  data-role-cue-agent-uuid="${r(ae.uuid)}"
                  ${S?"disabled":""}
                >
                  <option value="" ${ve?"":"selected"}>${o("默认 Cue Agent（按群聊会话自动）")}</option>
                  ${ie.map(J=>`<option value="${r(J.agentUid)}" ${ve===J.agentUid?"selected":""}>${o("Cue 角色：{0}",r(J.name))}</option>`).join("")}
                </select>
              `:"",pe=ne.isExternal?void 0:(_.threadBindings??[]).find(J=>Ye(J.member,ae));let Te="";if(pe)try{const J=new URL(pe.threadUrl);Te=`${J.hostname}${J.pathname}`}catch{Te=pe.threadUrl}const we=ne.isExternal?`<div class="role-thread-row"><span class="thread-stateless-tag">${o("无状态直连（每轮携带完整上下文）")}</span></div>`:pe?`
                <div class="role-thread-row">
                  <span class="thread-bound-pill" title="${r(pe.threadUrl)}">${o("已绑定专属会话 · {0}",r(Te))}</span>
                  <button class="mini-btn" data-reset-thread-provider="${r(ae.providerId)}" data-reset-thread-uuid="${r(ae.uuid)}" type="button" ${S?"disabled":""}>${o("重置会话")}</button>
                </div>
              `:`<div class="role-thread-row"><span class="thread-unbound-tag">${o("首次发消息时自动创建专属会话（不污染日常聊天）")}</span></div>`;return`
            <div class="role-row">
              <div class="role-member-meta">
                ${cn(e,ne.acc,ne.alias,"mini",(Ue=ne.ext)==null?void 0:Ue.kind)}
                <span class="role-member-name">${r(ne.alias)}</span>
                <span class="group-provider-tag">${r(ne.providerShort)}</span>
              </div>
              <input
                class="modal-input role-input"
                maxlength="120"
                data-role-provider="${r(ae.providerId)}"
                data-role-uuid="${r(ae.uuid)}"
                placeholder="${o("成员分工（如：前端性能优化与交互评审）")}"
                value="${r(z)}"
                ${S?"disabled":""}
              />
              <textarea
                class="modal-textarea role-worknote-input"
                rows="2"
                maxlength="4000"
                data-worknote-provider="${r(ae.providerId)}"
                data-worknote-uuid="${r(ae.uuid)}"
                placeholder="${o("个人长期工作笔记（派活/重开新聊天自动带上，不丢失）")}"
                ${S?"disabled":""}
              >${r(me)}</textarea>
              ${fe}
              ${we}
            </div>
          `}).join("");U=`
        <div class="modal-desc">${o("配置各成员分工指令与长期工作笔记（换新会话自动携带），并可重置绑定的专属会话 URL。")}</div>
        <div class="role-list">${F||`<div class="group-picker-empty">${o("暂无成员")}</div>`}</div>
      `}else if(p.tab==="templates"){const F=_.relayTemplates??[],ae=F.length===0?`<div class="group-picker-empty">${o("暂未保存接力模板。可在下方编排多步流程，或从任务卡一键「存为模板」。")}</div>`:F.map(ee=>`
                  <div class="skill-card">
                    <div class="skill-card-head">
                      <span class="skill-card-name">${r(ee.name)}（${o("{0} 步",ee.steps.length)}）</span>
                      <div class="skill-card-ops">
                        <button class="mini-btn" data-edit-relay-tpl-id="${r(ee.id)}" type="button" ${S?"disabled":""}>${o("编辑")}</button>
                        <button class="mini-btn danger-text" data-delete-relay-tpl-id="${r(ee.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                      </div>
                    </div>
                    <div class="skill-card-desc">${r(ee.steps.map((z,me)=>`${me+1}. ${rt(e,z.member).alias}`).join(" → "))}</div>
                  </div>
                `).join(""),ne=p.tplStepsDraft.map((ee,z)=>{const me=_.members.map(ve=>{const ie=rt(e,ve),fe=`${ve.providerId}::${ve.uuid}`,pe=Ye(ee.member,ve)?"selected":"";return`<option value="${r(fe)}" ${pe}>${r(ie.alias)} (${r(ie.providerShort)})</option>`}).join("");return`
            <div class="tpl-step-row">
              <div class="tpl-step-head">
                <span class="tpl-step-badge">${o("第 {0} 步",z+1)}</span>
                <select class="modal-input modal-select tpl-step-member" data-tpl-step-member-idx="${z}" ${S?"disabled":""}>${me}</select>
                <button class="mini-btn danger-text" data-tpl-step-del-idx="${z}" type="button" ${S||p.tplStepsDraft.length<=1?"disabled":""}>${o("移除")}</button>
              </div>
              <input class="modal-input" maxlength="600" data-tpl-step-prompt-idx="${z}" placeholder="${o("本步要求（可选，如：起草初稿 / 审查边界）")}" value="${r(ee.stagePrompt)}" ${S?"disabled":""} />
              <input class="modal-input" maxlength="120" data-tpl-step-deliv-idx="${z}" placeholder="${o("期望交付物（可选，如：md 文件路径或截图）")}" value="${r(ee.expectedDeliverable)}" ${S?"disabled":""} />
            </div>
          `}).join("");U=`
        <div class="skills-list">${ae}</div>
        <div class="skill-editor-box">
          <div class="skill-editor-title">${p.editingTemplateId?u("编辑接力模板"):u("新建接力模板")}</div>
          <input id="modal-tpl-name-input" class="modal-input" maxlength="48" placeholder="${o("模板名称（如：内容生产 5 步流水线）")}" value="${r(p.tplNameDraft)}" ${S?"disabled":""} />
          <input id="modal-tpl-desc-input" class="modal-input" maxlength="160" placeholder="${o("适用说明（选填）")}" value="${r(p.tplDescDraft)}" ${S?"disabled":""} />
          <div class="tpl-steps-list">${ne}</div>
          <div class="skill-editor-actions">
            <button id="modal-tpl-add-step-btn" class="mini-btn" type="button" ${S||_.members.length===0?"disabled":""}>${o("+ 添加步骤")}</button>
            ${p.editingTemplateId?`<button id="modal-tpl-cancel-edit-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("取消编辑")}</button>`:""}
            <button id="modal-tpl-save-btn" class="mini-btn primary-text" type="button" ${S?"disabled":""}>${p.editingTemplateId?u("更新模板"):u("保存模板")}</button>
          </div>
        </div>
      `}else if(p.tab==="automation"){const F=p.autoDraft;U=`
        <div class="modal-desc">${o("后台每分钟检测群任务卡停滞状态并按配置提醒；触发每日汇报时将把进度汇总写入群聊。")}</div>
        <div class="appearance-section">
          <label class="modal-check-row">
            <input id="modal-auto-stall-enabled" class="setting-checkbox" type="checkbox" ${F.stallRemindEnabled?"checked":""} ${S?"disabled":""} />
            <span>${o("开启卡住自动提醒与升级通知主人")}</span>
          </label>
          <div class="cu-grid-row">
            <div class="cu-field">
              <label class="modal-desc" for="modal-auto-remind-mins">${o("超过未动提醒成员（分钟）")}</label>
              <input id="modal-auto-remind-mins" class="modal-input" type="number" min="1" max="1440" value="${F.stallRemindMins}" ${S?"disabled":""} />
            </div>
            <div class="cu-field">
              <label class="modal-desc" for="modal-auto-escalate-mins">${o("提醒后再无动静通知主人（分钟）")}</label>
              <input id="modal-auto-escalate-mins" class="modal-input" type="number" min="1" max="1440" value="${F.stallEscalateMins}" ${S?"disabled":""} />
            </div>
          </div>
          <label class="modal-check-row">
            <input id="modal-auto-dnd-enabled" class="setting-checkbox" type="checkbox" ${F.dndEnabled?"checked":""} ${S?"disabled":""} />
            <span>${o("启用免打扰时段（时段内暂停催办和弹窗）")}</span>
          </label>
          <div class="cu-grid-row">
            <div class="cu-field">
              <label class="modal-desc" for="modal-auto-dnd-start">${o("免打扰开始 (HH:MM)")}</label>
              <input id="modal-auto-dnd-start" class="modal-input" maxlength="5" value="${r(F.dndStart)}" ${S?"disabled":""} />
            </div>
            <div class="cu-field">
              <label class="modal-desc" for="modal-auto-dnd-end">${o("免打扰结束 (HH:MM)")}</label>
              <input id="modal-auto-dnd-end" class="modal-input" maxlength="5" value="${r(F.dndEnd)}" ${S?"disabled":""} />
            </div>
          </div>
        </div>
        <div class="appearance-section" style="margin-top:10px;">
          <label class="modal-check-row">
            <input id="modal-auto-report-enabled" class="setting-checkbox" type="checkbox" ${F.dailyReportEnabled?"checked":""} ${S?"disabled":""} />
            <span>${o("开启每日定时汇报（汇总今日已完成 / 卡住 / 明日待办）")}</span>
          </label>
          <div class="cu-grid-row">
            <div class="cu-field">
              <label class="modal-desc" for="modal-auto-report-time">${o("每日汇报时间 (HH:MM)")}</label>
              <input id="modal-auto-report-time" class="modal-input" maxlength="5" value="${r(F.dailyReportTime)}" ${S?"disabled":""} />
            </div>
            <div class="cu-field" style="display:flex;align-items:flex-end;">
              <button id="modal-trigger-daily-report-btn" class="mini-btn primary-text" type="button" ${S?"disabled":""}>${o("立即生成今日汇报")}</button>
            </div>
          </div>
          <label class="modal-check-row">
            <input id="modal-auto-report-brain" class="setting-checkbox" type="checkbox" ${F.dailyReportUseBrain?"checked":""} ${S?"disabled":""} />
            <span>${o("调用本机内置大脑润色汇报（未配置时自动直出结构化汇总）")}</span>
          </label>
        </div>
      `}else{const F=p.adaptersSnap,ae=((F==null?void 0:F.adapters)??[]).map(ne=>`<span class="adapter-chip" title="${r(ne.hostPatterns.join(", "))}">${r(ne.name)} (${r(ne.id)})</span>`).join("");U=`
        <div class="modal-desc">${o("声明式网站适配器（内置 Muse / Hark 规则，可按需热覆盖选择器）与 Fetch/SSE 只读挂钩协同工作。")}</div>
        <div class="adapter-chip-row">${ae||`<span class="modal-hint">${o("正在读取规则…")}</span>`}</div>
        <div class="modal-hint">${o("覆盖规则文件（保存即热生效，无需重编译）：")}<code>${r((F==null?void 0:F.overridePath)??"site_adapters.json")}</code></div>
        <textarea
          id="modal-adapters-json-input"
          class="modal-textarea code"
          rows="7"
          placeholder='${o('可选：输入 JSON 数组覆盖内置规则，例如 [{"id":"muse","name":"Muse","hostPatterns":["muse.ai"],"composerSelectors":["textarea"]}]')}'
          ${S?"disabled":""}
        >${r(p.adaptersJsonDraft)}</textarea>
        <div class="skill-editor-actions">
          <button id="modal-adapters-reset-btn" class="mini-btn" type="button" ${S||!(F!=null&&F.hasOverrides)?"disabled":""}>${o("恢复内置默认")}</button>
        </div>
      `}const R=p.tab==="adapters"?u(S?"保存中...":"保存并热生效"):u(S?"保存中...":"保存配置");return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card">
          <div class="modal-title">${o("共享上下文 & 技能 · {0}",r(_.name))}</div>
          <div class="knowledge-tabs">
            <button class="knowledge-tab ${p.tab==="context"?"active":""}" data-knowledge-tab="context" type="button" ${S?"disabled":""}>${o("共享上下文")}</button>
            <button class="knowledge-tab ${p.tab==="skills"?"active":""}" data-knowledge-tab="skills" type="button" ${S?"disabled":""}>${o("共享技能 ({0})",N)}</button>
            <button class="knowledge-tab ${p.tab==="roles"?"active":""}" data-knowledge-tab="roles" type="button" ${S?"disabled":""}>${o("分工 &amp; 笔记")}</button>
            ${Mt()?`
              <button class="knowledge-tab ${p.tab==="templates"?"active":""}" data-knowledge-tab="templates" type="button" ${S?"disabled":""}>${o("接力模板 ({0})",(_.relayTemplates??[]).length)}</button>
              <button class="knowledge-tab ${p.tab==="automation"?"active":""}" data-knowledge-tab="automation" type="button" ${S?"disabled":""}>${o("自动化")}</button>
            `:""}
            <button class="knowledge-tab ${p.tab==="adapters"?"active":""}" data-knowledge-tab="adapters" type="button" ${S?"disabled":""}>${o("站点规则{0}",(y=p.adaptersSnap)!=null&&y.hasOverrides?" *":"")}</button>
          </div>
          ${U}
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button" ${S?"disabled":""}>${o("取消")}</button>
            <button id="modal-confirm-btn" class="btn primary" type="button" ${S?"disabled":""}>${R}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="brain"){const p=a,S=!!p.saving,N=!!p.fetchingModels,_=!le(e.platform),U=_?!Mt()&&p.tab==="gateway"?"model":p.tab:"model",R=ry(e),ae=Fo(e).length>0||!!lr(e),ne=[];for(const be of sy(e,p.localBrainKeysDraft))ne.push({key:Kn(be.providerId,be.uuid),tag:Is(be.providerId,e),label:at(be.alias),offline:be.authState==="logged_out"});for(const be of e.externalAgents??[])!_&&be.kind==="local_cli"||Ri(e,be)||ne.push({key:Ki(be),tag:be.kind==="local_cli"?"CLI":"API",label:be.name,offline:!1});const ee=`
      <div class="setting-field">
        <div class="setting-field-head" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <label class="modal-desc">${o("选择已登录 Agent 账号（支持多选，自动轮询兜底，已选 {0} 个）",p.localBrainKeysDraft.length)}</label>
          <div style="display:inline-flex;gap:6px;">
            <button id="brain-keys-select-all-btn" class="mini-btn" type="button" ${S||ne.length===0?"disabled":""}>${o("全选已登录")}</button>
            <button id="brain-keys-clear-btn" class="mini-btn" type="button" ${S||p.localBrainKeysDraft.length===0?"disabled":""}>${o("清空")}</button>
          </div>
        </div>
        ${ne.length>0?`<div class="preset-chips">
                ${ne.map(be=>{const pt=p.localBrainKeysDraft.includes(be.key);return`<label class="preset-chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                      <input type="checkbox" data-brain-account-key="${r(be.key)}" ${pt?"checked":""} ${S?"disabled":""} />
                      <span class="wx-brand-tag">${r(be.tag)}</span>
                      <span>${r(be.label)}</span>
                      ${be.offline?`<span class="ext-remote-pill offline">${o("离线")}</span>`:""}
                    </label>`}).join("")}
              </div>`:`<div class="modal-hint">${o("暂无已登录的 Agent 账号（支持 Muse / Hark / Cue / 小豆 / Dot 及外部 API/CLI），可先登录后在此勾选，或直接在下方配置 OpenAI 兼容 API。")}</div>`}
      </div>
    `,z=nh.filter(be=>_||be.presetId!=="magpie").map(be=>`<button class="skill-preset-chip ${p.providerPresetDraft===be.presetId?"active":""}" data-brain-preset-id="${r(be.presetId)}" type="button" ${S?"disabled":""}>${r(u(be.label))}</button>`).join(""),me=R.filter(be=>be.id!==Ka),ve=!_&&me.length>0?`
          <div class="setting-field">
            <label class="modal-desc" for="brain-local-pick-select">${o("从已同步公网 API 选用")}</label>
            <select id="brain-local-pick-select" class="modal-input" ${S?"disabled":""}>
              <option value="${Ka}" ${p.localBrainIdDraft===Ka?"selected":""}>${o("自定义 / 独立配置本机大脑")}</option>
              ${me.map(be=>`<option value="${r(be.id)}" ${p.localBrainIdDraft===be.id?"selected":""}>${r(`${be.name} · ${be.model||be.baseUrl}`)}</option>`).join("")}
            </select>
          </div>
        `:"",ie=p.fetchedModels.length>0?`
          <select id="brain-model-select" class="modal-input ext-model-select" ${S||N?"disabled":""}>
            <option value="">${o("从拉取的 {0} 个模型中快速选择…",p.fetchedModels.length)}</option>
            ${p.fetchedModels.map(be=>`<option value="${r(be)}" ${p.modelDraft===be?"selected":""}>${r(be)}</option>`).join("")}
          </select>
        `:"",fe=_&&e.platform==="macos"?`
          <div class="cu-perms-row">
            <span class="cu-perm-pill ${(h=p.cuPerms)!=null&&h.screenRecording?"ok":"warn"}">${o("屏幕录制")}: ${p.cuPerms?p.cuPerms.screenRecording?o("已授权"):o("未授权"):o("检测中")}</span>
            <span class="cu-perm-pill ${(w=p.cuPerms)!=null&&w.accessibility?"ok":"warn"}">${o("辅助功能")}: ${p.cuPerms?p.cuPerms.accessibility?o("已授权"):o("未授权"):o("检测中")}</span>
            <button id="cu-refresh-perms-btn" class="mini-btn" type="button">${o("刷新权限")}</button>
            ${(D=p.cuPerms)!=null&&D.screenRecording?"":`<button id="cu-open-screen-perm-btn" class="mini-btn" type="button">${o("授权录屏")}</button>`}
            ${(C=p.cuPerms)!=null&&C.accessibility?"":`<button id="cu-open-ax-perm-btn" class="mini-btn" type="button">${o("授权辅助功能")}</button>`}
          </div>
        `:"",pe=`
      ${_?"":`<div class="brain-mobile-note">${o("本机内置大脑仅在当前设备生效，不会覆盖电脑端大脑（如 Magpie）；远程控电脑请直接点击消息列表中的 💻 电脑 Agent。")}</div>${ve}`}
      ${ee}
      <div class="setting-field-head" style="margin-top:6px;">
        <span class="modal-desc">${o("或自定义 OpenAI 兼容 API（可选，支持原生视觉控电脑）")}</span>
      </div>
      <div class="skill-presets-row">
        <span class="skill-presets-label">${o("快速填充：")}</span>
        ${z}
      </div>
      <div class="setting-field">
        <label class="modal-desc" for="brain-name-input">${o("显示名称")}</label>
        <input id="brain-name-input" class="modal-input" maxlength="40" placeholder="${o("例如：内置大脑")}" value="${r(p.nameDraft)}" ${S?"disabled":""} />
      </div>
      <div class="setting-field">
        <label class="modal-desc" for="brain-url-input">Base URL</label>
        <input id="brain-url-input" class="modal-input" maxlength="260" placeholder="${o("例如 http://127.0.0.1:3425/v1 或 https://api.openai.com/v1")}" value="${r(p.baseUrlDraft)}" ${S?"disabled":""} />
      </div>
      <div class="setting-field">
        <label class="modal-desc" for="brain-key-input">API Key</label>
        <input id="brain-key-input" class="modal-input" maxlength="512" type="password" placeholder="${o("本机 Magpie / Ollama 无鉴权可留空")}" value="${r(p.apiKeyDraft)}" ${S?"disabled":""} />
      </div>
      <div class="setting-field">
        <label class="modal-desc" for="brain-model-input">${o("模型名称")}</label>
        <div class="ext-model-row">
          <input id="brain-model-input" class="modal-input" maxlength="120" placeholder="${o("例如 gpt-4o / claude-sonnet-4 / qwen2.5vl:7b")}" value="${r(p.modelDraft)}" ${S?"disabled":""} />
          <button id="brain-fetch-models-btn" class="mini-btn" type="button" ${S||N?"disabled":""}>${u(N?"拉取中...":"拉取模型")}</button>
        </div>
        ${ie}
      </div>
      <label class="modal-check-row ext-cap-check">
        <input id="brain-vision-checkbox" class="setting-checkbox" type="checkbox" ${p.supportsVisionDraft?"checked":""} ${S?"disabled":""} />
        <span>${o("支持视觉识图 (Vision · 控电脑截屏识图必需)")}</span>
      </label>
    `,Te=!!(b!=null&&b.remoteControlSyncAllowed),we=`
      <label class="modal-check-row">
        <input id="cu-enabled-checkbox" class="setting-checkbox" type="checkbox" ${p.cuEnabledDraft?"checked":""} ${S?"disabled":""} />
        <span>${o("允许Zenari中的 AI 助手控制当前电脑（Muse / Hark / Cue / 内置大脑均可用，无需强制配置大脑）")}</span>
      </label>
      ${Te?`<label class="modal-check-row">
        <input id="cu-remote-control-checkbox" class="setting-checkbox" type="checkbox" ${p.cuAllowRemoteControlDraft?"checked":""} ${S?"disabled":""} />
        <span>${o("允许已同步设备远程控制本机（默认关闭，仅限官方 Pro 端到端加密实时同步）")}</span>
      </label>`:`<div class="modal-desc">${o("跨设备远程指令控制电脑仅限官方 Pro 同步服务；开源版与自建同步支持账号、Cookie、代理池、笔记与聊天记录同步。")}</div>`}
      ${fe}
      ${_?`<div class="cu-perms-row">
              <span class="cu-perm-pill ${(x=p.cuQueueStatus)!=null&&x.busy?"warn":"ok"}">${(L=p.cuQueueStatus)!=null&&L.busy?o("控制队列：执行中 {0} ({1}) · 排队 {2}",r(p.cuQueueStatus.activeTool||"desktop"),r(p.cuQueueStatus.activeCaller||"-"),p.cuQueueStatus.waitingCount??0):o("控制队列：空闲")}</span>
              <button id="cu-refresh-queue-btn" class="mini-btn" type="button">${o("刷新队列")}</button>
            </div>
            <label class="modal-check-row">
              <input id="cu-serialize-shell-file-checkbox" class="setting-checkbox" type="checkbox" ${p.cuSerializeShellFileDraft?"checked":""} ${S?"disabled":""} />
              <span>${o("Shell 与文件读写也加入全局串行队列（防止多成员并发跑命令抢资源）")}</span>
            </label>`:""}
      <div class="cu-grid-row">
        <div class="cu-field">
          <label class="modal-desc" for="cu-approval-select">${o("安全审批策略")}</label>
          <select id="cu-approval-select" class="modal-input" ${S?"disabled":""}>
            <option value="auto_gui_ask_shell" ${p.cuApprovalModeDraft==="auto_gui_ask_shell"?"selected":""}>${o("键鼠自动 · Shell/写文件审批（推荐）")}</option>
            <option value="always_ask" ${p.cuApprovalModeDraft==="always_ask"?"selected":""}>${o("每步操作前都确认")}</option>
            <option value="auto_all" ${p.cuApprovalModeDraft==="auto_all"?"selected":""}>${o("全部自动执行（仅黑名单拦截）")}</option>
          </select>
        </div>
        <div class="cu-field cu-field-sm">
          <label class="modal-desc" for="cu-max-steps-input">${o("单次最大轮次（0 = 不限）")}</label>
          <input id="cu-max-steps-input" class="modal-input" type="number" min="0" max="100" list="cu-max-steps-presets" value="${p.cuMaxStepsDraft}" ${S?"disabled":""} />
          <datalist id="cu-max-steps-presets">
            <option value="0"></option>
            <option value="20"></option>
            <option value="40"></option>
            <option value="80"></option>
          </datalist>
        </div>
      </div>
      <div class="setting-field">
        <label class="modal-desc" for="cu-blocklist-input">${o("安全黑名单（禁止在这些前台应用内执行键鼠操作，每行一个）")}</label>
        <textarea id="cu-blocklist-input" class="modal-input" rows="3" ${S?"disabled":""}>${r(p.cuBlocklistDraft)}</textarea>
      </div>
      <div class="modal-hint">${o("急停快捷键：Cmd/Ctrl+Shift+Esc（执行中可随时一键中止）")}</div>
    `,Se=p.localMcpStatus,Ue=e.settings.mcpServers??[],J=Ue.length===0?`<div class="group-picker-empty">${o("暂未接入外部 MCP 工具，可点击下方预设或手动添加。")}</div>`:Ue.map(be=>{const pt=be.transport==="stdio"?`${be.command} ${be.args.join(" ")}`.trim():be.url,mt=p.mcpTestingId===be.id,bt=p.mcpTestResults[be.id],ht=bt?bt.ok?`<div class="mcp-test-ok">${o("已发现 {0} 个工具：{1}",bt.tools.length,r(bt.tools.map(Ta=>Ta.name).slice(0,6).join(", ")))}</div>`:`<div class="mcp-test-err">${r(bt.error||u("连接失败"))}</div>`:"";return`
                <div class="ext-agent-card mcp-server-row">
                  <div class="ext-agent-main">
                    <div class="ext-agent-meta">
                      <div class="ext-agent-name">${r(be.name)} <span class="ext-cap-badge">${be.transport==="http"?"HTTP":"Stdio"}</span></div>
                      <div class="ext-agent-desc">${r(pt)}</div>
                      ${ht}
                    </div>
                  </div>
                  <div class="ext-agent-actions">
                    <label class="mcp-toggle-label">
                      <input type="checkbox" class="setting-checkbox" data-mcp-toggle-id="${r(be.id)}" ${be.enabled?"checked":""} ${S?"disabled":""} />
                      <span>${o("启用")}</span>
                    </label>
                    <button class="mini-btn" data-mcp-test-id="${r(be.id)}" type="button" ${S||mt?"disabled":""}>${u(mt?"测试中...":"测试连接")}</button>
                    <button class="mini-link-btn danger" data-mcp-del-id="${r(be.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                  </div>
                </div>
              `}).join(""),Y=`
      <div class="mcp-section-box">
        <div class="mcp-section-head">
          <span class="mcp-section-title">${o("本地 MCP Server（开放Zenari能力给 Claude Code / Codex）")}</span>
          <span class="cu-perm-pill ${Se!=null&&Se.running?"ok":"warn"}">${Se!=null&&Se.running?o("运行中"):o("未启动")}</span>
        </div>
        <label class="modal-check-row">
          <input id="mcp-local-enabled" class="setting-checkbox" type="checkbox" ${p.localMcpEnabledDraft?"checked":""} ${S?"disabled":""} />
          <span>${o("开启本地 HTTP MCP 服务（仅监听 127.0.0.1，需开启桌面控制后调用）")}</span>
        </label>
        <div class="cu-grid-row">
          <div class="cu-field cu-field-sm">
            <label class="modal-desc" for="mcp-local-port">${o("监听端口")}</label>
            <input id="mcp-local-port" class="modal-input" type="number" min="1024" max="65535" value="${p.localMcpPortDraft}" ${S?"disabled":""} />
          </div>
          <div class="cu-field">
            <label class="modal-desc">${o("服务地址")}</label>
            <input class="modal-input" readonly value="${r((Se==null?void 0:Se.endpoint)||`http://127.0.0.1:${p.localMcpPortDraft}/mcp`)}" />
          </div>
        </div>
        <div class="mcp-btn-row">
          <button id="mcp-local-save-btn" class="mini-btn primary" type="button" ${S?"disabled":""}>${o("保存本地服务")}</button>
          <button id="mcp-local-regen-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("重置密钥")}</button>
          <button id="mcp-local-copy-cfg-btn" class="mini-btn" type="button">${o("复制 Claude / Codex 配置")}</button>
        </div>
        ${Se!=null&&Se.lastError?`<div class="mcp-test-err">${r(Se.lastError)}</div>`:""}
      </div>

      <div class="mcp-section-box">
        <div class="mcp-section-title">${o("接入外部 MCP 工具（内置大脑自动调用）")}</div>
        <div class="skill-presets-row">
          <span class="skill-presets-label">${o("预设：")}</span>
          <button class="skill-preset-chip" data-mcp-preset="playwright" type="button">+ Playwright ${o("浏览器")}</button>
          <button class="skill-preset-chip" data-mcp-preset="filesystem" type="button">+ ${o("桌面文件")}</button>
          <button class="skill-preset-chip" data-mcp-preset="http" type="button">+ HTTP MCP</button>
        </div>
        <div class="cu-grid-row">
          <div class="cu-field">
            <input id="mcp-srv-name" class="modal-input" maxlength="40" placeholder="${o("扩展名称（如：Playwright）")}" value="${r(p.mcpNameDraft)}" ${S?"disabled":""} />
          </div>
          <div class="cu-field cu-field-sm">
            <select id="mcp-srv-transport" class="modal-input" ${S?"disabled":""}>
              <option value="stdio" ${p.mcpTransportDraft==="stdio"?"selected":""}>Stdio</option>
              <option value="http" ${p.mcpTransportDraft==="http"?"selected":""}>HTTP</option>
            </select>
          </div>
        </div>
        ${p.mcpTransportDraft==="stdio"?`
              <div class="cu-grid-row">
                <div class="cu-field cu-field-sm">
                  <input id="mcp-srv-cmd" class="modal-input" placeholder="${o("命令（如 npx）")}" value="${r(p.mcpCommandDraft)}" ${S?"disabled":""} />
                </div>
                <div class="cu-field">
                  <input id="mcp-srv-args" class="modal-input" placeholder="${o("参数（空格分隔，如 @playwright/mcp@latest）")}" value="${r(p.mcpArgsDraft)}" ${S?"disabled":""} />
                </div>
              </div>
            `:`
              <div class="cu-grid-row">
                <div class="cu-field">
                  <input id="mcp-srv-url" class="modal-input" placeholder="http://127.0.0.1:8931/mcp" value="${r(p.mcpUrlDraft)}" ${S?"disabled":""} />
                </div>
                <div class="cu-field cu-field-sm">
                  <input id="mcp-srv-token" class="modal-input" type="password" placeholder="${o("Bearer Token（可选）")}" value="${r(p.mcpTokenDraft)}" ${S?"disabled":""} />
                </div>
              </div>
            `}
        <div class="mcp-btn-row">
          <button id="mcp-srv-add-btn" class="mini-btn primary" type="button" ${S?"disabled":""}>+ ${o("添加 MCP 扩展")}</button>
        </div>
        <div class="mcp-list-wrap">${J}</div>
      </div>
    `,j=p.gwStatus,H=e.settings.localGateway,ge=(H==null?void 0:H.pools)??[],ke=(j==null?void 0:j.baseUrl)||`http://127.0.0.1:${p.gwPortDraft||19735}/v1`,Pe=(j==null?void 0:j.apiKey)||(H==null?void 0:H.apiKey)||"",Ne=Pe?p.gwShowKey?Pe:`${Pe.slice(0,10)}••••••${Pe.slice(-4)}`:u("保存后自动生成"),Ve=e.accounts.filter(be=>Zs.has(be.providerId)&&be.authState!=="logged_out").sort((be,pt)=>be.alias.localeCompare(pt.alias)),He=new Map(e.accounts.map(be=>[Kn(be.providerId,be.uuid),be])),Re=ge.length===0?`<div class="group-picker-empty">${o("暂未创建网关账号池，可在下方勾选已登录协议账号组建并发/容灾池。")}</div>`:ge.map(be=>{const pt=p.gwPoolTestingId===be.id,mt=p.gwPoolTestResults[be.id],bt=mt?mt.ok?`<div class="mcp-test-ok">${o("连通正常：{0}（{1}ms）· {2}",r(mt.accountLabel||""),mt.latencyMs,r(mt.replyPreview||"OK"))}</div>`:`<div class="mcp-test-err">${r(mt.error||u("测试失败"))}</div>`:"",ht=be.accountKeys.map(Ta=>{const qa=He.get(Ta);if(!qa)return`<span class="preset-chip"><span class="ext-remote-pill offline">${r(Ta)} · ${o("已移除")}</span></span>`;const na=Is(qa.providerId,e),oo=qa.providerId==="muse"?` · ${o("旁聊")}`:"",io=qa.authState==="logged_out";return`<span class="preset-chip" style="display:inline-flex;align-items:center;gap:4px;"><span class="wx-brand-tag">${r(na)}${r(oo)}</span><span>${r(at(qa.alias))}</span>${io?`<span class="ext-remote-pill offline">${o("离线")}</span>`:""}</span>`}).join("");return`
                <div class="ext-agent-card mcp-server-row">
                  <div class="ext-agent-main">
                    <div class="ext-agent-meta">
                      <div class="ext-agent-name">
                        ${r(be.name)}
                        <span class="ext-cap-badge">${r(be.modelAlias)}</span>
                        <span class="ext-cap-badge">${be.strategy==="failover"?o("主备"):o("轮询")}</span>
                      </div>
                      <div class="preset-chips" style="margin-top:4px;">${ht}</div>
                      ${bt}
                    </div>
                  </div>
                  <div class="ext-agent-actions">
                    <label class="mcp-toggle-label">
                      <input type="checkbox" class="setting-checkbox" data-gw-pool-toggle-id="${r(be.id)}" ${be.enabled?"checked":""} ${S?"disabled":""} />
                      <span>${o("启用")}</span>
                    </label>
                    <button class="mini-btn" data-gw-pool-test-id="${r(be.id)}" type="button" ${S||pt?"disabled":""}>${u(pt?"测试中...":"测试")}</button>
                    <button class="mini-btn" data-gw-pool-edit-id="${r(be.id)}" type="button" ${S?"disabled":""}>${o("编辑")}</button>
                    <button class="mini-link-btn danger" data-gw-pool-del-id="${r(be.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                  </div>
                </div>
              `}).join(""),ut=`
      <div class="mcp-section-box">
        <div class="mcp-section-head">
          <span class="mcp-section-title">${o("本地 OpenAI 兼容网关（仅暴露已登录协议账号，Muse 走旁聊）")}</span>
          <span class="cu-perm-pill ${j!=null&&j.running?"ok":"warn"}">${j!=null&&j.running?o("运行中 · {0} 次请求",j.totalRequests):o("未启动")}</span>
        </div>
        <label class="modal-check-row">
          <input id="gw-enabled-checkbox" class="setting-checkbox" type="checkbox" ${p.gwEnabledDraft?"checked":""} ${S?"disabled":""} />
          <span>${o("开启本地 HTTP API 网关（对外提供 /v1/models 与 /v1/chat/completions，支持流式 SSE）")}</span>
        </label>
        <div class="cu-grid-row">
          <div class="cu-field cu-field-sm">
            <label class="modal-desc" for="gw-port-input">${o("监听端口")}</label>
            <input id="gw-port-input" class="modal-input" type="number" min="1024" max="65535" value="${p.gwPortDraft}" ${S?"disabled":""} />
          </div>
          <div class="cu-field">
            <label class="modal-desc">${o("Base URL（OpenAI 接口地址）")}</label>
            <input class="modal-input" readonly value="${r(ke)}" />
          </div>
        </div>
        <label class="modal-check-row">
          <input id="gw-allow-lan-checkbox" class="setting-checkbox" type="checkbox" ${p.gwAllowLanDraft?"checked":""} ${S?"disabled":""} />
          <span>${o("允许局域网设备访问（绑定 0.0.0.0，配合下方 API Key 鉴权）")}</span>
        </label>
        ${j!=null&&j.lanUrls&&j.lanUrls.length>0?`<div class="modal-hint">${o("局域网访问地址：")}${r(j.lanUrls.join(" · "))}</div>`:""}
        <div class="setting-field">
          <label class="modal-desc">${o("API Key（Bearer / X-API-Key 鉴权）")}</label>
          <input class="modal-input" readonly value="${r(Ne)}" />
        </div>
        <div class="mcp-btn-row">
          <button id="gw-save-btn" class="mini-btn primary" type="button" ${S?"disabled":""}>${o("保存网关配置")}</button>
          <button id="gw-copy-url-btn" class="mini-btn" type="button">${o("复制 Base URL")}</button>
          <button id="gw-toggle-key-btn" class="mini-btn" type="button">${p.gwShowKey?o("隐藏 Key"):o("显示 Key")}</button>
          <button id="gw-copy-key-btn" class="mini-btn" type="button">${o("复制 Key")}</button>
          <button id="gw-regen-key-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("重置密钥")}</button>
          <button id="gw-copy-curl-btn" class="mini-btn" type="button">${o("复制 curl 示例")}</button>
        </div>
        ${j!=null&&j.lastError?`<div class="mcp-test-err">${r(j.lastError)}</div>`:""}
      </div>

      <div class="mcp-section-box">
        <div class="mcp-section-title">${o("自定义协议账号池（从已登录协议 Agent 中勾选组建模型池）")}</div>
        <div class="cu-grid-row">
          <div class="cu-field">
            <label class="modal-desc" for="gw-pool-name-input">${o("池名称")}</label>
            <input id="gw-pool-name-input" class="modal-input" maxlength="60" placeholder="${o("如：Muse 旁聊主力池")}" value="${r(p.gwPoolNameDraft)}" ${S?"disabled":""} />
          </div>
          <div class="cu-field">
            <label class="modal-desc" for="gw-pool-alias-input">${o("对外 Model 别名")}</label>
            <input id="gw-pool-alias-input" class="modal-input" maxlength="80" placeholder="${o("如：muse-pool（调用时传 model）")}" value="${r(p.gwPoolAliasDraft)}" ${S?"disabled":""} />
          </div>
          <div class="cu-field cu-field-sm">
            <label class="modal-desc" for="gw-pool-strategy-select">${o("调度策略")}</label>
            <select id="gw-pool-strategy-select" class="modal-input" ${S?"disabled":""}>
              <option value="round_robin" ${p.gwPoolStrategyDraft==="round_robin"?"selected":""}>${o("轮询负载均衡")}</option>
              <option value="failover" ${p.gwPoolStrategyDraft==="failover"?"selected":""}>${o("顺序主备兜底")}</option>
            </select>
          </div>
        </div>
        <div class="setting-field">
          <div class="setting-field-head" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <label class="modal-desc">${o("勾选池内协议账号（仅支持 Muse / Hark / Cue / 小豆 / Dot，Muse 自动旁聊；已选 {0} 个）",p.gwPoolKeysDraft.length)}</label>
            <div style="display:inline-flex;gap:6px;">
              <button id="gw-pool-select-all-btn" class="mini-btn" type="button" ${S||Ve.length===0?"disabled":""}>${o("全选协议号")}</button>
              <button id="gw-pool-clear-btn" class="mini-btn" type="button" ${S||p.gwPoolKeysDraft.length===0?"disabled":""}>${o("清空")}</button>
            </div>
          </div>
          ${Ve.length>0?`<div class="preset-chips">
                  ${Ve.map(be=>{const pt=Kn(be.providerId,be.uuid),mt=p.gwPoolKeysDraft.includes(pt),bt=Is(be.providerId,e),ht=be.providerId==="muse"?` · ${o("旁聊")}`:"";return`<label class="preset-chip" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                        <input type="checkbox" data-gw-account-key="${r(pt)}" ${mt?"checked":""} ${S?"disabled":""} />
                        <span class="wx-brand-tag">${r(bt)}${r(ht)}</span>
                        <span>${r(at(be.alias))}</span>
                      </label>`}).join("")}
                </div>`:`<div class="modal-hint">${o("暂无已登录的协议账号，请先登录 Muse / Hark / Cue / 小豆 / Dot 账号后再建池。")}</div>`}
        </div>
        <div class="mcp-btn-row">
          <button id="gw-pool-submit-btn" class="mini-btn primary" type="button" ${S||Ve.length===0?"disabled":""}>${p.gwEditingPoolId?o("更新账号池"):`+ ${o("添加账号池")}`}</button>
          ${p.gwEditingPoolId?`<button id="gw-pool-cancel-edit-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("取消编辑")}</button>`:""}
        </div>
        <div class="mcp-list-wrap">${Re}</div>
      </div>
    `;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card brain-modal-card">
          <div class="modal-title">${o("内置大脑")}</div>
          <div class="modal-desc">${o("为Zenari配置唯一的主大模型（支持视觉识图与控制电脑），可用于单聊与群聊协作。")}</div>
          ${_?`
                <div class="settings-tabs" role="tablist">
                  <button class="settings-tab-btn${U==="model"?" active":""}" data-brain-tab="model" type="button" role="tab" aria-selected="${U==="model"?"true":"false"}" ${S?"disabled":""}>${o("模型配置")}</button>
                  <button class="settings-tab-btn${U==="computer"?" active":""}" data-brain-tab="computer" type="button" role="tab" aria-selected="${U==="computer"?"true":"false"}" ${S?"disabled":""}>${o("电脑控制")}</button>
                  <button class="settings-tab-btn${U==="mcp"?" active":""}" data-brain-tab="mcp" type="button" role="tab" aria-selected="${U==="mcp"?"true":"false"}" ${S?"disabled":""}>${o("MCP 扩展")}</button>
                  ${Mt()?`<button class="settings-tab-btn${U==="gateway"?" active":""}" data-brain-tab="gateway" type="button" role="tab" aria-selected="${U==="gateway"?"true":"false"}" ${S?"disabled":""}>${o("API 网关")}</button>`:""}
                </div>
              `:""}
          <div class="settings-tab-body" role="tabpanel">
            ${U==="computer"?we:U==="mcp"?Y:U==="gateway"?ut:pe}
          </div>
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="modal-footer brain-footer">
            <div class="brain-footer-left">
              ${ae?`<button id="brain-open-direct-btn" class="mini-btn primary-text" type="button" ${S?"disabled":""}>${o("开始单聊")}</button>`:""}
              <button id="brain-open-external-btn" class="mini-link-btn" type="button" ${S?"disabled":""}>${o("其他外部 API/CLI →")}</button>
            </div>
            <div class="brain-footer-right">
              <button id="modal-cancel-btn" class="btn" type="button" ${S?"disabled":""}>${o("取消")}</button>
              <button id="brain-save-btn" class="btn primary" type="button" ${S?"disabled":""}>${u(S?"保存中...":"保存")}</button>
            </div>
          </div>
        </div>
      </div>
    `}if(a.kind==="chat-filter-config"){const p=a,S=ji(e).filter(F=>F.id!=="all"),N=new Map(S.map(F=>[F.id,F])),_=new Set(p.hiddenDraft),U=[...p.orderDraft.filter(F=>N.has(F)),...S.map(F=>F.id).filter(F=>!p.orderDraft.includes(F))],R=U.map((F,ae)=>{const ne=N.get(F),ee=!_.has(F);return`
          <div class="filter-cfg-row">
            <label class="filter-cfg-check">
              <input class="setting-checkbox" type="checkbox" data-filter-toggle-id="${r(F)}" ${ee?"checked":""} />
              <span class="filter-cfg-name">${r(ne.label)}</span>
              <span class="filter-cfg-count">${o("{0} 项",ne.count)}</span>
            </label>
            <div class="reorder-stack filter-cfg-ops">
              <button class="reorder-btn" data-filter-move-id="${r(F)}" data-filter-move-dir="up" type="button" title="${o("上移")}" aria-label="${o("上移")}" ${ae===0?"disabled":""}>▲</button>
              <button class="reorder-btn" data-filter-move-id="${r(F)}" data-filter-move-dir="down" type="button" title="${o("下移")}" aria-label="${o("下移")}" ${ae===U.length-1?"disabled":""}>▼</button>
            </div>
          </div>
        `}).join("");return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card filter-cfg-modal-card">
          <div class="modal-title">${o("自定义顶部筛选标签")}</div>
          <div class="modal-desc">${o("勾选要显示的平台或分组，使用上下按钮调整先后顺序（「全部」固定在首）。")}</div>
          <div class="filter-cfg-list">${R}</div>
          <div class="modal-footer brain-footer">
            <div class="brain-footer-left">
              <button id="chat-filter-reset-btn" class="mini-link-btn" type="button">${o("恢复默认")}</button>
            </div>
            <div class="brain-footer-right">
              <button id="modal-cancel-btn" class="btn" type="button">${o("取消")}</button>
              <button id="chat-filter-save-btn" class="btn primary" type="button">${o("保存")}</button>
            </div>
          </div>
        </div>
      </div>
    `}if(a.kind==="external-agents"){const p=a,S=!!p.saving,N=e.externalAgents??[],_=oh.map((ee,z)=>`<button class="skill-preset-chip" data-ext-preset-idx="${z}" type="button" ${S?"disabled":""}>+ ${r(u(ee.label))}</button>`).join(""),U=N.length===0?`<div class="group-picker-empty">${o("暂未配置 API 或本地 CLI 成员，可点击下方预设或手动添加。")}</div>`:N.map(ee=>{const z=ee.kind==="openai_api"?`${ee.model} · ${ee.baseUrl}`:`${ee.command} ${ee.args.join(" ")}`.trim(),me=Ri(e,ee),ve=[ee.supportsVision?`<span class="ext-cap-badge">${o("视觉")}</span>`:"",ee.enableComputerUse?`<span class="ext-cap-badge cu">${o("控电脑")}</span>`:"",zi(e,ee)].filter(Boolean).join("");return`
                <div class="ext-agent-card">
                  <div class="ext-agent-main">
                    ${cn(e,void 0,ee.name,"mini",ee.kind)}
                    <div class="ext-agent-meta">
                      <div class="ext-agent-name">${r(ee.name)} ${ve}</div>
                      <div class="ext-agent-sub">${r(z)}</div>
                    </div>
                  </div>
                  <div class="skill-card-ops">
                    <button class="mini-btn primary-text" data-ext-direct-id="${r(ee.id)}" type="button" ${S?"disabled":""}>${o("单聊")}</button>
                    ${me?"":`<button class="mini-btn" data-edit-ext-id="${r(ee.id)}" type="button" ${S?"disabled":""}>${o("编辑")}</button>`}
                    <button class="mini-btn danger-text" data-delete-ext-id="${r(ee.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                  </div>
                </div>
              `}).join(""),R=!le(e.platform),F=!!p.fetchingModels,ae=p.fetchedModels.length>0?`
          <select id="ext-agent-model-select" class="modal-input ext-model-select" ${S||F?"disabled":""}>
            <option value="">${o("从拉取的 {0} 个模型中快速选择…",p.fetchedModels.length)}</option>
            ${p.fetchedModels.map(ee=>`<option value="${r(ee)}" ${p.modelDraft===ee?"selected":""}>${r(ee)}</option>`).join("")}
          </select>
        `:"",ne=p.formKind==="openai_api"?`
          <input id="ext-agent-url-input" class="modal-input" maxlength="260" placeholder="${o("Base URL（例如 https://api.deepseek.com/v1 或 http://127.0.0.1:11434/v1）")}" value="${r(p.baseUrlDraft)}" ${S?"disabled":""} />
          <input id="ext-agent-key-input" class="modal-input" maxlength="512" type="password" placeholder="${o("API Key（本机 Ollama 可留空）")}" value="${r(p.apiKeyDraft)}" ${S?"disabled":""} />
          <div class="ext-model-row">
            <input id="ext-agent-model-input" class="modal-input" maxlength="120" placeholder="${o("模型名称（例如 gpt-4o / deepseek-chat / qwen2.5:14b）")}" value="${r(p.modelDraft)}" ${S?"disabled":""} />
            <button id="ext-agent-fetch-models-btn" class="mini-btn" type="button" ${S||F?"disabled":""}>${u(F?"拉取中...":"拉取模型")}</button>
          </div>
          ${ae}
          <div class="ext-caps-row">
            <label class="modal-check-row ext-cap-check">
              <input id="ext-agent-vision-checkbox" class="setting-checkbox" type="checkbox" ${p.supportsVisionDraft?"checked":""} ${S?"disabled":""} />
              <span>${o("支持视觉识图 (Vision)")}</span>
            </label>
            ${R?`
              <label class="modal-check-row ext-cap-check">
                <input id="ext-agent-cu-checkbox" class="setting-checkbox" type="checkbox" ${p.enableComputerUseDraft?"checked":""} ${S?"disabled":""} />
                <span>${o("启用控制电脑 (Computer Use)")}</span>
              </label>
            `:""}
          </div>
        `:`
          <input id="ext-agent-cmd-input" class="modal-input" maxlength="260" placeholder="${o("CLI 命令（例如 claude / codex / gemini）")}" value="${r(p.commandDraft)}" ${S?"disabled":""} />
          <input id="ext-agent-args-input" class="modal-input" maxlength="400" placeholder="${o("命令参数，空格分隔（例如 -p 或 exec {prompt}；无 {prompt} 时走 stdin）")}" value="${r(p.argsDraft)}" ${S?"disabled":""} />
          <input id="ext-agent-workdir-input" class="modal-input" maxlength="260" placeholder="${o("工作目录（选填，例如 /Users/name/project）")}" value="${r(p.workdirDraft)}" ${S?"disabled":""} />
        `;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card">
          <div class="modal-title">${o("外部 API / 本地 CLI 成员")}</div>
          <div class="modal-desc">${o("配置额外的 OpenAI 兼容接口或本地 CLI（如 Claude Code / Codex），与网页端账号混编入同一个群聊。")}</div>
          <div class="ext-agent-list">${U}</div>
          <div class="skill-presets-row">
            <span class="skill-presets-label">${o("快速填充：")}</span>
            ${_}
          </div>
          <div class="skill-editor-box">
            <div class="ext-form-head">
              <span class="skill-editor-title">${p.editingId?u("编辑成员"):u("新增直连成员")}</span>
              <div class="ext-kind-switch">
                <button class="mini-btn ${p.formKind==="openai_api"?"primary-text":""}" data-ext-kind="openai_api" type="button" ${S?"disabled":""}>OpenAI API</button>
                <button class="mini-btn ${p.formKind==="local_cli"?"primary-text":""}" data-ext-kind="local_cli" type="button" ${S?"disabled":""}>${o("本地 CLI")}</button>
              </div>
            </div>
            <input id="ext-agent-name-input" class="modal-input" maxlength="40" placeholder="${o("群聊显示名称（如：GPT-4o / Claude-Code / DeepSeek）")}" value="${r(p.nameDraft)}" ${S?"disabled":""} />
            ${ne}
            <div class="skill-editor-actions">
              ${p.editingId?`<button id="ext-agent-cancel-edit-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("取消编辑")}</button>`:""}
              <button id="ext-agent-save-btn" class="mini-btn primary-text" type="button" ${S?"disabled":""}>${S?u("保存中..."):p.editingId?u("更新成员"):u("+ 保存成员")}</button>
            </div>
          </div>
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn primary" type="button" ${S?"disabled":""}>${o("完成")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="delete-group")return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div class="modal-title">${o("删除群聊「{0}」",r(a.group.name))}</div>
          <div class="modal-desc">${o("将删除该群聊及本地群聊记录。各成员账号与原生网页历史不受影响。")}</div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button">${o("取消")}</button>
            <button id="modal-confirm-btn" class="btn danger" type="button">${o("确认删除")}</button>
          </div>
        </div>
      </div>
    `;if(a.kind==="proxy-pool"){const p=a,S=e.proxyPools??[],N=!!p.saving,_=!!p.testing,U=!!p.subFetching,R=N||_||U,F=!!p.poolId,ae=e.accounts,ne=new Map(e.providers.map(H=>[H.id,Fe(H)])),ee=!le(s),z=p.sourceTab,me=Wf(p.selectedAccounts,n.id,z==="sub",e.providers),ve=ne.get(me)??me,ie=p.proxiesDraft.split(/\r?\n/).map(H=>H.trim()).filter(H=>H&&!H.startsWith("#")).length,fe=p.subFilterDraft.split(/[|,，\s]+/).map(H=>H.trim().toLowerCase()).filter(Boolean),pe=H=>fe.length===0||fe.some(ge=>H.toLowerCase().includes(ge)),Te=p.subNodes.filter(H=>pe(H.name)),we=p.subNodes.filter(H=>H.enabled).length,Se=Object.keys(p.subTestMap??{}).length>0,Ue=H=>{var Pe;if(_&&H.enabled)return`<span class="pool-sub-latency pending">${o("测速中")}</span>`;const ge=(Pe=p.subTestMap)==null?void 0:Pe[H.id];if(!ge)return"";if(ge.ok)return`<span class="pool-sub-latency ${ge.latencyMs<300?"fast":ge.latencyMs<=1e3?"medium":"slow"}" title="${r(ge.message||`${ge.latencyMs}ms`)}">${ge.latencyMs}ms</span>`;const ke=/403|451|受限|封锁|拦截/.test(ge.message)?u("受限"):/429|限流/.test(ge.message)?u("限流"):/407|鉴权/.test(ge.message)?u("鉴权"):/\btimeout\b(?!\s*=)|超时/i.test(ge.message)?u("超时"):u("失败");return`<span class="pool-sub-latency err" title="${r(ge.message)}">${ke}</span>`},J=p.relayPoolIdDraft?S.find(H=>H.id===p.relayPoolIdDraft)??null:null,Y=J?[...(J.subscriptionNodes??[]).filter(H=>H.enabled).map(H=>({id:H.id,label:`[${H.protocol.toUpperCase()}] ${H.name}`})),...J.proxies.map(H=>({id:`manual:${H}`,label:u("[手动] {0}",H)}))]:[],j=!!p.relaySaving;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card proxy-pool-modal">
          <div class="modal-title">${p.createOnly?o("新建代理池"):o("路由器代理池（多对多绑定）")}</div>
          ${ee?`
                <div class="relay-proxy-card">
                  <div class="relay-proxy-head">
                    <label class="relay-proxy-title-row">
                      <input id="relay-enabled-checkbox" type="checkbox" ${p.relayEnabledDraft?"checked":""} ${j?"disabled":""} />
                      <span>${o("全局前置线路代理（二级中转，免开本机系统代理）")}</span>
                    </label>
                    <button id="relay-save-btn" class="btn mini-test-btn" type="button" ${j?"disabled":""}>${u(j?"保存中...":"保存前置线路")}</button>
                  </div>
                  <div class="relay-proxy-grid">
                    <div>
                      <label class="modal-desc" for="relay-pool-select">${o("选择中转代理池或手填节点")}</label>
                      <select id="relay-pool-select" class="modal-input modal-select" ${j?"disabled":""}>
                        <option value="" ${J?"":"selected"}>${o("手填节点地址")}</option>
                        ${S.map(H=>`<option value="${r(H.id)}" ${p.relayPoolIdDraft===H.id?"selected":""}>${o("代理池 · {0}",r(H.name))}</option>`).join("")}
                      </select>
                    </div>
                    ${J?`
                          <div>
                            <label class="modal-desc" for="relay-node-select">${o("前置池内节点（可选）")}</label>
                            <select id="relay-node-select" class="modal-input modal-select" ${j?"disabled":""}>
                              <option value="" ${p.relayNodeIdDraft?"":"selected"}>${o("自动选择池内首个可用节点")}</option>
                              ${Y.map(H=>`<option value="${r(H.id)}" ${p.relayNodeIdDraft===H.id?"selected":""}>${r(H.label)}</option>`).join("")}
                            </select>
                          </div>
                        `:`
                          <div>
                            <label class="modal-desc" for="relay-manual-url-input">${o("手填节点地址")}</label>
                            <input id="relay-manual-url-input" class="modal-input" maxlength="512" placeholder="http:// / https:// / socks5://..." value="${r(p.relayManualUrlDraft)}" autocomplete="off" spellcheck="false" ${j?"disabled":""} />
                          </div>
                        `}
                  </div>
                  <label class="pool-bypass-tun-row" style="margin-top:0">
                    <input id="relay-bypass-tun-checkbox" type="checkbox" ${p.relayBypassTunDraft?"checked":""} ${j?"disabled":""} />
                    <span>${o("绕过系统 TUN 直连节点（避免与小火箭/Clash 双层代理）")}</span>
                  </label>
                  <label class="pool-bypass-tun-row" style="margin-top:0">
                    <input id="relay-enable-ipv6-checkbox" type="checkbox" ${p.relayEnableIpv6Draft?"checked":""} ${j?"disabled":""} />
                    <span>${o("开启 IPv6 双栈支持（允许节点与 DNS 解析 IPv6）")}</span>
                  </label>
                  ${p.relayError?`<div class="update-error-box" role="alert">${r(oe(p.relayError))}</div>`:""}
                  ${p.relaySavedMsg?`<div class="relay-proxy-status">${r(oe(p.relaySavedMsg))}</div>`:""}
                </div>
              `:""}
          ${!p.createOnly&&S.length>0?`
                <div class="pool-tabs-row">
                  ${S.map(H=>{const ge=H.proxies.length+(H.subscriptionNodes??[]).filter(ke=>ke.enabled).length;return`<button class="pool-tab-btn ${p.poolId===H.id?"active":""}" data-select-pool="${r(H.id)}" type="button" ${N?"disabled":""}>${r(H.name)} <span>(${ge})</span></button>`}).join("")}
                  <button id="pool-new-tab-btn" class="pool-tab-btn ${p.poolId?"":"active"}" type="button" ${N?"disabled":""}>${o("+ 新建池")}</button>
                </div>
              `:""}
          <div class="proxy-pool-grid">
            <div class="proxy-pool-col">
              <label class="modal-desc" for="pool-name-input">${o("代理池名称")}</label>
              <input id="pool-name-input" class="modal-input" maxlength="40" placeholder="${o("例如：美西住宅池")}" value="${r(p.nameDraft)}" ${N?"disabled":""} />
              <div class="pool-source-box">
                <div class="pool-source-header">
                  <div class="pool-source-tabs" role="tablist">
                    <button class="pool-source-tab ${z==="sub"?"active":""}" data-pool-source-tab="sub" type="button" role="tab" aria-selected="${z==="sub"}" ${R?"disabled":""}>${o("订阅节点")} <span>(${we})</span></button>
                    <button class="pool-source-tab ${z==="manual"?"active":""}" data-pool-source-tab="manual" type="button" role="tab" aria-selected="${z==="manual"}" ${R?"disabled":""}>${o("手动节点")} <span id="pool-manual-count">(${ie})</span></button>
                  </div>
                  <button id="pool-test-btn" class="btn mini-test-btn" type="button" title="${r(u("按「{0}」入口真实测速",ve))}" ${R?"disabled":""}>${u(_?"测速中...":"测速")}</button>
                </div>
                ${z==="sub"?`
                      <div class="sync-inline-row">
                        <input id="pool-sub-url-input" class="modal-input" maxlength="2048" placeholder="${o("粘贴机场订阅链接（Clash / Base64）或 vless:// / ss:// 节点链接")}" value="${r(p.subUrlDraft)}" autocomplete="off" spellcheck="false" ${R?"disabled":""} />
                        <button id="pool-sub-fetch-btn" class="btn mini-test-btn" type="button" ${R?"disabled":""}>${u(U?"解析中...":"拉取解析")}</button>
                      </div>
                      ${p.subError?`<div class="update-error-box pool-sub-error" role="alert">${r(oe(p.subError))}</div>`:""}
                      ${p.subNodes.length>0?`
                            <div class="sync-inline-row pool-sub-filter-row">
                              <input id="pool-sub-filter-input" class="modal-input" maxlength="80" placeholder="${o("按地区/关键词过滤，如：美国|日本|新加坡")}" value="${r(p.subFilterDraft)}" ${R?"disabled":""} />
                              <button id="pool-sub-select-matched-btn" class="mini-link-btn" type="button" ${R?"disabled":""}>${o("仅选匹配")}</button>
                              <button id="pool-sub-select-all-btn" class="mini-link-btn" type="button" ${R?"disabled":""}>${o("全选")}</button>
                              <button id="pool-sub-clear-btn" class="mini-link-btn" type="button" ${R?"disabled":""}>${o("清空")}</button>
                              ${Se?`<button id="pool-sub-keep-ok-btn" class="mini-link-btn" type="button" ${R?"disabled":""}>${o("仅留可用")}</button><button id="pool-sub-sort-btn" class="mini-link-btn" type="button" ${R?"disabled":""}>${o("按延迟")}</button>`:""}
                            </div>
                            <div class="pool-sub-list">
                              ${Te.length===0?`<div class="modal-hint">${o("无匹配「{0}」的节点",r(p.subFilterDraft))}</div>`:Te.map(H=>`
                                      <label class="pool-sub-item ${H.enabled?"checked":""}">
                                        <input type="checkbox" data-sub-node-id="${r(H.id)}" ${H.enabled?"checked":""} ${R?"disabled":""} />
                                        <span class="pool-proto-tag">${r(H.protocol.toUpperCase())}</span>
                                        <span class="pool-sub-name" title="${r(`${H.server}:${H.port}`)}">${r(H.name)}</span>
                                        ${Ue(H)}
                                      </label>
                                    `).join("")}
                            </div>
                          `:`<div class="modal-hint">${o("支持 vmess / vless / ss / trojan / hysteria2 / tuic / anytls。仅监听本机随机端口供绑定账号使用，不改系统代理。")}</div>`}
                    `:`
                      <textarea id="pool-proxies-input" class="modal-input pool-textarea" rows="4" placeholder="http://{account}:TOKEN@127.0.0.1:2260&#10;https://user:pass@proxy.example.com:8443&#10;http://127.0.0.1:17891-17895&#10;socks5://user:pass@1.2.3.4:1080" spellcheck="false" ${N?"disabled":""}>${r(p.proxiesDraft)}</textarea>
                      <div class="modal-hint">${o("支持纯动态入口（如 socks5://user:pass@host:1000）及模板占符：{0}（按账号粘性会话，可一键换 IP）、{1}（按连接随机换 IP）","<code>{session}</code>","<code>{rand}</code>")}</div>
                      ${p.testResults&&p.testResults.length>0?`<div class="pool-test-list">
                              ${p.testResults.map(H=>`<div class="pool-test-item ${H.ok?"ok":"err"}"><span class="pool-test-url">${r(H.proxy)}</span><span>${H.ok?`${H.latencyMs}ms`:r(H.message)}</span></div>`).join("")}
                            </div>`:""}
                    `}
              </div>
              ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
              <label class="modal-desc" for="pool-timezone-input">${o("联动默认时区（可选）")}</label>
              <input id="pool-timezone-input" class="modal-input" maxlength="64" placeholder="${o("如 America/Los_Angeles（新绑定账号自动应用）")}" value="${r(p.timezoneDraft)}" ${N?"disabled":""} />
              <div class="preset-chips">
                ${qb.map(H=>`<button class="preset-chip" data-pool-timezone-preset="${r(H.value)}" type="button" ${N?"disabled":""}>${r(u(H.label))}</button>`).join("")}
              </div>
              ${ee?`<label class="pool-bypass-tun-row">
                <input id="pool-bypass-tun-checkbox" type="checkbox" ${p.bypassTunDraft?"checked":""} ${N?"disabled":""} />
                <span>${o("绕过系统 TUN 直连节点（避免与小火箭/Clash 双层代理）")}</span>
              </label>`:`<label class="pool-bypass-tun-row">
                <input id="pool-enable-ipv6-checkbox" type="checkbox" ${p.relayEnableIpv6Draft?"checked":""} ${N?"disabled":""} />
                <span>${o("开启 IPv6 双栈支持（允许节点与 DNS 解析 IPv6）")}</span>
              </label>`}
              <label class="pool-bypass-tun-row">
                <input id="pool-dynamic-rotating-checkbox" type="checkbox" ${p.dynamicRotatingDraft?"checked":""} ${N?"disabled":""} />
                <span>${o("动态轮换模式（按请求/连接自动换 IP，适配住宅动态代理；同代理保活不冲突）")}</span>
              </label>
            </div>
            <div class="proxy-pool-col">
              <div class="pool-label-row">
                <span class="modal-desc">${o("批量绑定账号（已选 {0} / {1}）",p.selectedAccounts.length,ae.length)}</span>
                <div class="pool-quick-actions">
                  <button id="pool-select-all-btn" class="mini-link-btn" type="button" ${N?"disabled":""}>${o("全选")}</button>
                  <button id="pool-select-unassigned-btn" class="mini-link-btn" type="button" ${N?"disabled":""}>${o("仅未配代理")}</button>
                  <button id="pool-clear-select-btn" class="mini-link-btn" type="button" ${N?"disabled":""}>${o("清空")}</button>
                </div>
              </div>
              <div class="pool-account-list">
                ${ae.length===0?`<div class="modal-hint">${o("暂无可绑定账号")}</div>`:ae.map(H=>{var Re;const ge=p.selectedAccounts.some(ut=>Jt(ut,H)),ke=ne.get(H.providerId)??H.providerId,Pe=p.poolId?S.find(ut=>ut.id===p.poolId):void 0,Ne=H.proxyPoolId===p.poolId&&Pe?Gf(Pe,H.proxyPoolNodeId):null,Ve=H.proxyPoolId&&H.proxyPoolId!==p.poolId?(Re=S.find(ut=>ut.id===H.proxyPoolId))==null?void 0:Re.name:null,He=Ve?`<span class="pool-acc-tag">${o("池:{0}",r(Ve))}</span>`:Ne?`<span class="pool-acc-tag" title="${o("已在账号设置中固定此节点")}">${o("固定:{0}",r(Ne))}</span>`:H.proxyUrl?`<span class="pool-acc-tag">${o("独立代理")}</span>`:"";return`
                            <label class="pool-account-item ${ge?"checked":""}">
                              <input type="checkbox" data-pool-account-provider="${r(H.providerId)}" data-pool-account-uuid="${r(H.uuid)}" ${ge?"checked":""} ${N?"disabled":""} />
                              <span class="pool-acc-tag">${r(ke)}</span>
                              <span class="pool-acc-name">${r(at(H.alias))}</span>
                              ${He}
                            </label>
                          `}).join("")}
              </div>
              <div class="modal-hint">${o("支持端口区间与 Resin 粘性会话模板：用户名可用 {0}（自动派生为 {1}）、{2}、{3}、{4}。故障时自动切换池内节点，全部不可用时拦截保护不走直连。","<code>{account}</code>",`<code>${o("平台.账号ID")}</code>`,"<code>{provider}</code>","<code>{short_uuid}</code>","<code>{alias}</code>")}</div>
            </div>
          </div>
          <div class="modal-footer">
            ${F?`<button id="pool-delete-btn" class="btn danger-outline left-action" type="button" ${N?"disabled":""}>${o("删除此池")}</button>`:""}
            <button id="modal-cancel-btn" class="btn" type="button" ${N?"disabled":""}>${o("取消")}</button>
            <button id="modal-confirm-btn" class="btn primary" type="button" ${N?"disabled":""}>${u(N?"保存中...":"保存并应用")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="custom-provider"){const p=a,S=!!p.saving,N=e.customProviders??[];return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card">
          <div class="modal-title">${o("自定义隔离网页站点")}</div>
          <div class="modal-desc">${o("添加任意 AI 网站（需 HTTPS），享受多号 Cookie 隔离与独立代理路由。")}</div>
          <div class="skill-presets-row custom-site-presets">
            <span class="skill-presets-label">${o("常用站点预设：")}</span>
            ${ph.map((_,U)=>`<button class="preset-chip" data-custom-site-preset="${U}" type="button" ${S?"disabled":""}>${r(_.name)}</button>`).join("")}
          </div>
          <div class="skill-editor-box">
            <div class="sync-inline-row">
              <input id="custom-site-name" class="modal-input" maxlength="32" placeholder="${o("站点名称（如 ChatGPT）")}" value="${r(p.nameDraft)}" ${S?"disabled":""} />
              <input id="custom-site-short" class="modal-input" maxlength="12" placeholder="${o("简称（如 GPT）")}" value="${r(p.shortNameDraft)}" ${S?"disabled":""} />
            </div>
            <input id="custom-site-url" class="modal-input" maxlength="256" placeholder="${o("入口网址（如 https://chatgpt.com/）")}" value="${r(p.entryUrlDraft)}" ${S?"disabled":""} />
            <input id="custom-site-hosts" class="modal-input" maxlength="256" placeholder="${o("附加 OAuth 登录域名（逗号分隔，如 accounts.google.com，可选）")}" value="${r(p.allowedHostsDraft)}" ${S?"disabled":""} />
            <div class="skill-editor-actions">
              <button id="custom-site-save-btn" class="btn primary" type="button" ${S?"disabled":""}>${u(S?"添加中...":"+ 添加自定义站点")}</button>
            </div>
          </div>
          ${N.length>0?`<div class="ext-agent-list">
                  ${N.map(_=>`
                    <div class="ext-agent-item">
                      <div class="ext-agent-main">
                        <div class="ext-agent-title">
                          <span>${r(_.name)}</span>
                          <span class="group-provider-tag" style="background:${mh(_.id)};color:#fff">${r(_.shortName)}</span>
                        </div>
                        <div class="ext-agent-sub">${r(_.entryUrl)}</div>
                      </div>
                      <button class="mini-btn danger" data-delete-custom-provider="${r(_.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                    </div>
                  `).join("")}
                </div>`:`<div class="modal-hint">${o("暂未添加自定义站点")}</div>`}
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn primary" type="button" ${S?"disabled":""}>${o("完成")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="prompt-templates"){const p=a,S=!!p.saving,N=e.promptTemplates??[];return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card">
          <div class="modal-title">${o("Prompt 快捷指令模板")}</div>
          <div class="modal-desc">${o("在直聊或群聊输入框键入")} <code>/</code> ${o("即可按指令缩写过滤并一键插入模板内容。")}</div>
          <div class="tpl-list">
            ${N.length===0?`<div class="modal-hint">${o("暂无模板，可在下方新增。")}</div>`:N.map(_=>`
                    <div class="tpl-item">
                      <div class="tpl-item-main">
                        <div class="tpl-item-head">
                          <code class="tpl-shortcut">/${r(_.shortcut)}</code>
                          <span class="tpl-title">${r(_.title)}</span>
                        </div>
                        <div class="tpl-preview">${r(_.content)}</div>
                      </div>
                      <div class="tpl-item-ops">
                        <button class="mini-btn" data-edit-tpl-id="${r(_.id)}" type="button" ${S?"disabled":""}>${o("编辑")}</button>
                        <button class="mini-btn danger" data-delete-tpl-id="${r(_.id)}" type="button" ${S?"disabled":""}>${o("删除")}</button>
                      </div>
                    </div>
                  `).join("")}
          </div>
          <div class="skill-editor-box">
            <div class="ext-form-head">
              <span class="skill-editor-title">${p.editingId?u("编辑模板"):u("新增模板")}</span>
            </div>
            <div class="sync-inline-row">
              <input id="tpl-shortcut-input" class="modal-input" maxlength="24" placeholder="${o("指令缩写（如 sum / tr / code）")}" value="${r(p.shortcutDraft)}" ${S?"disabled":""} />
              <input id="tpl-title-input" class="modal-input" maxlength="40" placeholder="${o("模板名称（如 总结要点）")}" value="${r(p.titleDraft)}" ${S?"disabled":""} />
            </div>
            <textarea id="tpl-content-input" class="modal-textarea" rows="3" maxlength="2000" placeholder="${o("输入提示词正文内容…")}" ${S?"disabled":""}>${r(p.contentDraft)}</textarea>
            <div class="skill-editor-actions">
              ${p.editingId?`<button id="tpl-cancel-edit-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("取消编辑")}</button>`:""}
              <button id="tpl-save-btn" class="btn primary" type="button" ${S?"disabled":""}>${S?u("保存中..."):p.editingId?u("保存修改"):u("+ 新增模板")}</button>
            </div>
          </div>
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn primary" type="button" ${S?"disabled":""}>${o("完成")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="notes-mobile"){const p=a,S=e.notes??[],N=p.query.trim().toLowerCase(),_=N?S.filter(U=>U.title.toLowerCase().includes(N)||U.content.toLowerCase().includes(N)||(U.tags??[]).some(R=>R.toLowerCase().includes(N))):S;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card">
          <div class="ext-form-head">
            <div class="modal-title">${o("全局笔记本 ({0})",S.length)}</div>
            <button id="notes-new-btn" class="btn primary" type="button">${o("+ 新建")}</button>
          </div>
          <label class="ai-note-toggle-row ${e.settings.aiNoteAccessEnabled?"is-on":""}">
            <span class="ai-note-toggle-text">
              <strong>${o("允许 AI 读写笔记本")}</strong>
              <small>${e.settings.aiNoteAccessEnabled?o("单聊与群聊 AI 可读取、新建或追加"):o("关闭状态：AI 不会读取或修改笔记")}</small>
            </span>
            <input type="checkbox" class="setting-checkbox" data-ai-note-access-toggle="1" ${e.settings.aiNoteAccessEnabled?"checked":""} />
          </label>
          <input id="notes-mobile-search-input" class="modal-input" placeholder="${o("搜索笔记标题、正文或标签...")}" value="${r(p.query)}" />
          <div class="tpl-list">
            ${_.length===0?`<div class="modal-hint">${u(N?"未找到匹配的笔记":"暂无笔记")}</div>`:_.map(U=>`
                  <div class="tpl-item" data-open-note-id="${r(U.id)}" style="cursor:pointer;">
                    <div class="tpl-item-main">
                      <div class="tpl-item-head">
                        ${U.pinned?'<span class="wx-note-pin">★</span>':""}
                        <span class="tpl-title">${r(U.title)}</span>
                        <span class="wx-chat-time">${r(aa(U.updatedAtMs))}</span>
                      </div>
                      <div class="tpl-preview">${r(U.content.replace(/\s+/g," ").trim().slice(0,100))}</div>
                    </div>
                  </div>
                `).join("")}
          </div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button">${o("关闭")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="note-editor"){const p=a,S=!!p.saving,N=!p.noteId,_=e.activeGroupId?e.groupChats.find(ae=>ae.id===e.activeGroupId):void 0,U=qe==="groups"||qe==="provider"&&!!e.activeAccount,R=p.tagsDraft.split(/[,，、\n]+/).map(ae=>ae.trim()).filter(Boolean),F=R.length>0||p.sourceLabelDraft?`<div class="sync-inline-row">${R.map(ae=>`<span class="note-tag-pill">#${r(ae)}</span>`).join("")}${p.sourceLabelDraft?`<span class="group-provider-tag" title="${r(p.sourceLabelDraft)}">${r(p.sourceLabelDraft)}</span>`:""}</div>`:"";return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card note-editor-card">
          <div class="ext-form-head">
            <div class="modal-title">${r(p.previewMode?p.titleDraft.trim()||u("未命名笔记"):u(N?"新建笔记":"编辑笔记"))}</div>
            <div class="note-editor-head-ops">
              <button id="note-pin-toggle-btn" class="mini-btn ${p.pinnedDraft?"primary-text":""}" type="button" ${S?"disabled":""}>${p.pinnedDraft?u("★ 已置顶"):u("☆ 置顶")}</button>
              <button id="note-preview-toggle-btn" class="mini-btn" type="button">${p.previewMode?u("编辑模式"):u("Markdown 预览")}</button>
            </div>
          </div>
          ${p.previewMode?`${F}<div class="note-preview-box md-rendered">${eo(p.contentDraft||u("（暂无正文）"),[])}</div>`:`<input id="note-title-input" class="modal-input" maxlength="120" placeholder="${o("笔记标题（留空将自动取正文首行）")}" value="${r(p.titleDraft)}" ${S?"disabled":""} />
          <div class="sync-inline-row">
            <input id="note-tags-input" class="modal-input" maxlength="200" placeholder="${o("标签（逗号分隔，如：方案, 待办）")}" value="${r(p.tagsDraft)}" ${S?"disabled":""} />
            ${p.sourceLabelDraft?`<span class="group-provider-tag" title="${r(p.sourceLabelDraft)}">${r(p.sourceLabelDraft)}</span>`:""}
          </div>
          <textarea id="note-content-input" class="modal-textarea note-content-textarea" rows="10" maxlength="50000" placeholder="${o("记录思路、要点或 AI 产出（支持 Markdown）…")}" ${S?"disabled":""}>${r(p.contentDraft)}</textarea>`}
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
          <div class="note-linkage-row">
            <button id="note-copy-btn" class="mini-btn" type="button" ${p.contentDraft.trim()?"":"disabled"}>${o("复制正文")}</button>
            ${N?"":`<button id="note-export-md-btn" class="mini-btn" type="button" ${S?"disabled":""}>${o("导出 .md")}</button>`}
            ${U?`<button id="note-insert-chat-btn" class="mini-btn primary-text" type="button" ${p.contentDraft.trim()?"":"disabled"}>${o("发给当前对话")}</button>`:""}
            ${_&&qe==="groups"?`<button id="note-push-group-ctx-btn" class="mini-btn" type="button" ${S||!p.contentDraft.trim()?"disabled":""}>${o("写入群共享上下文")}</button>`:""}
            ${N?"":`<button id="note-delete-btn" class="mini-btn danger" type="button" ${S?"disabled":""}>${o("删除")}</button>`}
          </div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button" ${S?"disabled":""}>${o("取消")}</button>
            <button id="note-save-btn" class="btn primary" type="button" ${S?"disabled":""}>${u(S?"保存中...":"保存笔记")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="note-picker"){const p=a,S=e.notes??[],N=p.query.trim().toLowerCase(),_=N?S.filter(U=>U.title.toLowerCase().includes(N)||U.content.toLowerCase().includes(N)||(U.tags??[]).some(R=>R.toLowerCase().includes(N))):S;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card group-knowledge-modal-card">
          <div class="modal-title">${o("从笔记本引用内容")}</div>
          <input id="note-picker-search-input" class="modal-input" placeholder="${o("搜索笔记标题或关键字...")}" value="${r(p.query)}" />
          <div class="tpl-list">
            ${_.length===0?`<div class="modal-hint">${u(N?"未找到匹配的笔记":"暂无可引用笔记")}</div>`:_.map(U=>`
                  <div class="tpl-item">
                    <div class="tpl-item-main">
                      <div class="tpl-item-head">
                        ${U.pinned?'<span class="wx-note-pin">★</span>':""}
                        <span class="tpl-title">${r(U.title)}</span>
                      </div>
                      <div class="tpl-preview">${r(U.content.replace(/\s+/g," ").trim().slice(0,100))}</div>
                    </div>
                    <div class="tpl-item-ops">
                      <button class="mini-btn primary-text" data-pick-note-id="${r(U.id)}" type="button">${o("引用")}</button>
                    </div>
                  </div>
                `).join("")}
          </div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn" type="button">${o("关闭")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="dashboard"){const p=a,S=e.providers.filter(z=>z.enabled),N=new Set(S.map(z=>z.id)),_=new Map(S.map(z=>[z.id,z])),U=e.accounts.filter(z=>N.has(z.providerId)),R=Ns(e);let F=0,ae=0,ne=0;for(const z of U){const me=Gt(e,z),ve=_t(e,z),ie=Wa(z),fe=!!((T=_.get(z.providerId))!=null&&T.isCustom||dn(z.providerId));(fe||z.authState==="authenticated")&&!ve&&me.state!=="limited"?F+=1:ae+=1,!fe&&ie&&(ie.tone==="critical"||ie.tone==="expired")&&(ne+=1)}const ee=U.filter(z=>{var Te;if(p.providerFilter!=="all"&&z.providerId!==p.providerFilter)return!1;const me=Gt(e,z),ve=_t(e,z),ie=Wa(z),fe=!!((Te=_.get(z.providerId))!=null&&Te.isCustom||dn(z.providerId)),pe=!fe&&z.authState!=="authenticated"||!!ve||me.state==="limited"||!fe&&!!(ie&&(ie.tone==="critical"||ie.tone==="expired"));return p.statusFilter==="alerts"?!!pe:p.statusFilter==="available"?(fe||z.authState==="authenticated")&&!ve&&me.state!=="limited":!0});return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card dashboard-modal-card">
          <div class="dash-head-row">
            <div>
              <div class="modal-title">${o("额度与登录态总览看板")}</div>
              <div class="modal-desc">${o("集中监控全平台账号额度、重置时间与 Cookie 有效期，异常状态支持一键切到最佳可用号。")}</div>
            </div>
            <button id="dash-refresh-all-btn" class="btn primary" type="button" ${p.refreshingAll?"disabled":""}>${p.refreshingAll?u("刷新中..."):u("刷新全部额度")}</button>
          </div>
          <div class="dash-kpi-grid">
            <div class="dash-kpi-card">
              <div class="dash-kpi-label">${o("总账号")}</div>
              <div class="dash-kpi-val">${U.length}</div>
            </div>
            <div class="dash-kpi-card ok">
              <div class="dash-kpi-label">${o("可用账号")}</div>
              <div class="dash-kpi-val">${F}</div>
            </div>
            <div class="dash-kpi-card ${ae>0?"warn":""}">
              <div class="dash-kpi-label">${o("限额 / 异常")}</div>
              <div class="dash-kpi-val">${ae}</div>
            </div>
            <div class="dash-kpi-card ${ne>0?"danger":""}">
              <div class="dash-kpi-label">${o("Cookie 临期/过期")}</div>
              <div class="dash-kpi-val">${ne}</div>
            </div>
          </div>
          ${R.length>0?`
                <div class="dash-alerts-box">
                  <div class="dash-alerts-title">${o("需要关注的账号 ({0})",R.length)}</div>
                  <div class="dash-alerts-list">
                    ${R.map(z=>`
                      <div class="dash-alert-item">
                        <div class="dash-alert-info">
                          <span class="wx-brand-tag">${r(z.providerName)}</span>
                          <span class="dash-alert-alias">${r(at(z.acc.alias))}</span>
                          <span class="dash-alert-msg">${r(z.issueText)}</span>
                        </div>
                        <div class="dash-alert-ops">
                          ${z.replacement?`<button class="btn mini-test-btn primary" data-dash-switch-provider="${r(z.replacement.providerId)}" data-dash-switch-uuid="${r(z.replacement.uuid)}" type="button">${o("一键切至「{0}」",r(at(z.replacement.alias)))}</button>`:`<button class="btn mini-test-btn" data-dash-switch-provider="${r(z.acc.providerId)}" data-dash-switch-uuid="${r(z.acc.uuid)}" type="button">${o("去处理")}</button>`}
                          <button class="btn mini-test-btn danger-outline" data-provider-id="${r(z.acc.providerId)}" data-remove-uuid="${r(z.acc.uuid)}" type="button">${o("移除")}</button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `:""}
          <div class="dash-filters-row">
            <div class="dash-filter-group">
              <button class="wx-tool-chip ${p.statusFilter==="all"?"active":""}" data-dash-status="all" type="button">${o("全部状态")}</button>
              <button class="wx-tool-chip ${p.statusFilter==="available"?"active":""}" data-dash-status="available" type="button">${o("仅可用")}</button>
              <button class="wx-tool-chip ${p.statusFilter==="alerts"?"active":""}" data-dash-status="alerts" type="button">${o("仅告警 ({0})",R.length)}</button>
            </div>
            <div class="dash-filter-group">
              <button class="wx-tool-chip ${p.providerFilter==="all"?"active":""}" data-dash-provider="all" type="button">${o("全平台")}</button>
              ${S.map(z=>`<button class="wx-tool-chip ${p.providerFilter===z.id?"active":""}" data-dash-provider="${r(z.id)}" type="button">${r(Fe(z))}</button>`).join("")}
            </div>
          </div>
          <div class="dash-table-wrap">
            ${ee.length===0?`<div class="modal-hint">${o("当前筛选条件下暂无账号。")}</div>`:`<table class="dash-table">
                    <thead>
                      <tr>
                        <th>${o("平台 / 账号")}</th>
                        <th>${o("登录态")}</th>
                        <th>${o("额度 / 重置")}</th>
                        <th>${o("Cookie 有效期")}</th>
                        <th>${o("操作")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${ee.map(z=>{const me=_.get(z.providerId),ve=Gt(e,z),ie=_t(e,z),fe=Wa(z),pe=!!(me!=null&&me.isCustom||dn(z.providerId)),Te=!pe&&z.authState==="logged_out"?u("已失效"):ie?u("状态异常"):ve.state==="limited"?u("已限额"):u(pe?"免校验":"正常"),we=!pe&&z.authState==="logged_out"||ie?"err":ve.state==="limited"?"warn":"ok";return`
                            <tr>
                              <td>
                                <div class="dash-acc-cell">
                                  <span class="wx-brand-tag">${r(me?Fe(me):z.providerId)}</span>
                                  <span>${r(at(z.alias))}</span>
                                </div>
                              </td>
                              <td><span class="dash-status-pill ${we}">${r(Te)}</span></td>
                              <td>
                                <div>${r(z.quotaText?oe(z.quotaText):ve.state==="limited"?u("已耗尽"):"—")}</div>
                                ${ve.resetText?`<div class="dash-sub-note">${o("重置: {0}",r(ve.resetText))}</div>`:""}
                              </td>
                              <td><span class="dash-cookie-pill ${(fe==null?void 0:fe.tone)??"normal"}">${r(pe?u("不校验"):(fe==null?void 0:fe.shortText)??(z.authState==="logged_out"?u("未登录"):u("有效/未知")))}</span></td>
                              <td>
                                <div class="dash-ops-cell">
                                  <button class="mini-btn" data-dash-switch-provider="${r(z.providerId)}" data-dash-switch-uuid="${r(z.uuid)}" type="button">${o("切换")}</button>
                                  <button class="mini-btn danger" data-provider-id="${r(z.providerId)}" data-remove-uuid="${r(z.uuid)}" type="button">${o("移除")}</button>
                                </div>
                              </td>
                            </tr>
                          `}).join("")}
                    </tbody>
                  </table>`}
          </div>
          <div class="modal-footer">
            <button id="modal-cancel-btn" class="btn primary" type="button">${o("关闭")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="cue-auth"){const p=a,S=p.providerId??"cue",N=le(e.platform)?"direct-fullscreen-overlay":"";if(S==="api"||S==="cli"){const F=Rn(e,p.uuid);return F?`
        <div class="${tt()} ${N}" role="dialog" aria-modal="true">
          ${$y(e,F,!0)}
        </div>
      `:""}const _=e.accounts.find(F=>F.providerId===S&&F.uuid===p.uuid);if(!_)return"";const U=e.providers.find(F=>F.id===_.providerId)??n,R=_.authState==="authenticated"?N:"";return`
      <div class="${tt()} ${R}" role="dialog" aria-modal="true">
        ${ga(e,U,_,!0)}
      </div>
    `}if(a.kind==="command-palette"){const p=a.query.trim().toLowerCase(),S=[];for(const _ of e.accounts){const U=e.providers.find(F=>F.id===_.providerId),R=`${_.alias||_.uuid} (${(U==null?void 0:U.shortName)||_.providerId})`;(!p||R.toLowerCase().includes(p))&&S.push({label:R,tag:u("AI 账号"),action:"switch-account",payload:`${_.providerId}::${_.uuid}`})}for(const _ of e.groupChats)(!p||_.name.toLowerCase().includes(p))&&S.push({label:_.name,tag:u("群聊"),action:"select-group",payload:_.id});const N=[{label:(G=e.cloudAccount)!=null&&G.loggedIn?u("管理Zenari账号与设备"):u("登录 / 注册Zenari账号"),tag:u("账号"),action:"open-account"},{label:u("打开外观与毛玻璃设置"),tag:u("设置"),action:"open-appearance"},{label:u("切换浅色 / 深色主题"),tag:u("主题"),action:"cycle-theme"},{label:u("加入 AI 交流群"),tag:u("社区"),action:"open-community"},{label:u("Token 赞助支持"),tag:u("赞赏"),action:"open-sponsor"}];for(const _ of N)(!p||_.label.toLowerCase().includes(p))&&S.push(_);if(!le(e.platform)){const _=it(e);for(const U of $a()){const R=(Q=U.commandPaletteItems)==null?void 0:Q.call(U,_,p);R!=null&&R.length&&S.push(...R)}}return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card cmd-palette-card">
          <input id="cmd-palette-input" class="modal-input" placeholder="${o("搜索账号、群聊或快捷命令...")}" value="${r(a.query)}" autocomplete="off" />
          <div class="cmd-palette-list">
            ${S.length===0?`<div class="modal-hint" style="padding:14px;text-align:center;">${o("没有匹配的账号或命令")}</div>`:S.slice(0,24).map(_=>`
                        <button class="cmd-palette-item" data-cmd-action="${r(_.action)}" data-cmd-payload="${r(_.payload??"")}" type="button">
                          <span>${r(_.label)}</span>
                          <span class="cmd-palette-tag">${r(_.tag)}</span>
                        </button>
                      `).join("")}
          </div>
          <div class="modal-footer" style="margin-top:0;">
            <button id="modal-cancel-btn" class="btn" type="button">${o("关闭 (Esc)")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="account"){const p=a,S=e.cloudAccount,N=!!(S!=null&&S.loggedIn),_=!!((X=e.officialServerUrl)!=null&&X.trim()),U=p.busy||p.proBusy||p.devicesBusy||!!p.revokingDeviceId;if(!N){const pe=p.authTab==="register";return`
        <div class="${tt()}" role="dialog" aria-modal="true">
          <div class="modal-card account-modal-card">
            <div class="account-modal-head">
              ${Gl("account-modal-logo")}
              <div class="account-modal-head-meta">
                <div class="modal-title">${o(pe?"注册Zenari账号":"登录Zenari账号")}</div>
                <div class="modal-desc">${o(Qr(e)?"四端通用账号，用于多端云同步、远程控制与 Pro 会员权益漫游":"四端通用账号，用于多端云同步、远程控制与登录设备管理")}</div>
              </div>
            </div>
            <div class="account-auth-tabs" role="tablist">
              <button class="account-auth-tab ${p.authTab==="login"?"active":""}" data-account-auth-tab="login" type="button" ${U?"disabled":""}>${o("账号登录")}</button>
              <button class="account-auth-tab ${p.authTab==="register"?"active":""}" data-account-auth-tab="register" type="button" ${U?"disabled":""}>${o("注册新账号")}</button>
            </div>
            <div class="account-form-grid">
              <label class="modal-field">
                <span>${o("用户名")}</span>
                <input id="account-username-input" class="modal-input" maxlength="64" autocomplete="username" autocapitalize="none" placeholder="${o("3~64 字母、数字或 . _ - @")}" value="${r(p.username)}" ${U?"disabled":""} />
              </label>
              <label class="modal-field">
                <span>${o("密码")}</span>
                <input id="account-password-input" class="modal-input" type="password" maxlength="256" autocomplete="${pe?"new-password":"current-password"}" placeholder="${o("至少 6 字符")}" value="${r(p.password)}" ${U?"disabled":""} />
              </label>
              ${pe?`
                <label class="modal-field">
                  <span>${o("确认密码")}</span>
                  <input id="account-password-confirm-input" class="modal-input" type="password" maxlength="256" autocomplete="new-password" placeholder="${o("再次输入登录密码")}" value="${r(p.confirmPassword)}" ${U?"disabled":""} />
                </label>
                <label class="modal-field">
                  <span>${o("邀请码（可选）")}</span>
                  <input id="account-invite-input" class="modal-input" maxlength="64" autocomplete="off" autocapitalize="none" placeholder="${o("若服务端开启邀请注册则填写")}" value="${r(p.inviteCode)}" ${U?"disabled":""} />
                </label>
              `:""}
              ${_?`
                <div class="account-advanced-toggle-row">
                  <button id="account-toggle-server-btn" class="mini-btn" type="button" ${U?"disabled":""}>
                    ${p.showAdvancedServer?o("▾ 收起自定义服务器"):o("▸ 高级：连接自建服务器")}
                  </button>
                </div>
              `:""}
              ${!_||p.showAdvancedServer?`
                <label class="modal-field">
                  <span>${o("服务器地址")}</span>
                  <input id="account-server-url-input" class="modal-input" maxlength="260" autocomplete="url" autocapitalize="none" placeholder="${o("https://sync.example.com 或 http://127.0.0.1:8787")}" value="${r(p.serverUrl)}" ${U?"disabled":""} />
                </label>
              `:""}
            </div>
            ${p.hint?`<div class="update-hint-box">${r(oe(p.hint))}</div>`:""}
            ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}
            <div class="modal-footer">
              <button id="modal-cancel-btn" class="btn" type="button" ${U?"disabled":""}>${o("取消")}</button>
              <button id="account-auth-submit-btn" class="btn primary" type="button" ${U?"disabled":""}>${p.busy?o(pe?"注册中...":"登录中..."):o(pe?"立即注册并登录":"立即登录")}</button>
            </div>
          </div>
        </div>
      `}const R=(S==null?void 0:S.username)||"",F=R?R[0].toUpperCase():"U",ae=ar(e),ne=Qr(e),ee=(S==null?void 0:S.planExpiresAtMs)||(We==null?void 0:We.expiresAtMs)||0,z=$h(ee),me=p.maxDevices||(S==null?void 0:S.maxDevices)||0,ve=p.devices??[],ie=Qs(e),fe=(We==null?void 0:We.mode)||"preview";return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card account-modal-card">
          <div class="account-profile-banner">
            <div class="account-banner-avatar">${r(F)}</div>
            <div class="account-banner-main">
              <div class="account-banner-title-row">
                <span class="account-banner-name">${r(R)}</span>
                ${ne?`<span class="account-pro-badge ${ae?"is-pro":"is-free"}">${o(ae?"Pro 会员":"免费版")}</span>`:""}
              </div>
              <div class="account-banner-sub">
                ${r(S!=null&&S.isOfficial?u("官方服务"):(S==null?void 0:S.serverUrl)||"")}
                ${ne&&z?` · ${o("到期：{0}",z)}`:""}
              </div>
            </div>
            <button id="account-refresh-btn" class="mini-btn" type="button" ${U?"disabled":""}>${p.devicesBusy?o("刷新中"):o("刷新")}</button>
          </div>

          ${Eo&&ne?`
            <div class="account-panel-section">
              <div class="account-section-head">
                <span class="account-section-title">${o("Pro 会员授权")}</span>
                <span class="account-section-meta">${fe==="licensed"?o("本机已激活（{0}）",(We==null?void 0:We.plan)||"Pro"):o(fe==="locked"?"待激活":"内测可用")}</span>
              </div>
              ${We!=null&&We.policyNotice?`<div class="modal-hint" style="margin-bottom:6px;">${r(We.policyNotice)}</div>`:""}
              <div class="account-pro-redeem-row">
                <input id="account-pro-code-input" class="modal-input" maxlength="512" autocomplete="off" autocapitalize="characters" placeholder="${o("输入 Pro 兑换码（DH-XXXX…）或 DHPRO1. 授权码")}" value="${r(p.proCode)}" ${U?"disabled":""} />
                <button id="account-pro-activate-btn" class="btn primary" type="button" ${U?"disabled":""}>${p.proBusy?o("激活中..."):o("激活")}</button>
                ${fe==="licensed"?`<button id="account-pro-unbind-btn" class="btn" type="button" ${U?"disabled":""}>${o("解绑本机")}</button>`:""}
              </div>
            </div>
          `:""}

          <div class="account-panel-section">
            <div class="account-section-head">
              <span class="account-section-title">${o("多端云同步")}</span>
              <button id="account-open-sync-btn" class="mini-btn primary-text" type="button" ${U?"disabled":""}>${o("同步设置")}</button>
            </div>
            <div class="account-section-sub">${r(ie?ie.subtitle:u("已绑定账号令牌，可前往同步设置填写加密口令开启多端同步"))}</div>
          </div>

          <div class="account-panel-section">
            <div class="account-section-head">
              <span class="account-section-title">${o("已登录设备")}${me>0?` (${ve.length}/${me})`:ve.length>0?` (${ve.length})`:""}</span>
              <span class="account-section-meta">${r(e.localDeviceName||"")}</span>
            </div>
            <div class="account-device-list">
              ${p.devicesBusy&&ve.length===0?`<div class="modal-hint">${o("正在加载设备列表…")}</div>`:ve.length===0?`<div class="modal-hint">${o("暂无在线设备记录")}</div>`:ve.map(pe=>{const Te=p.revokingDeviceId===pe.deviceId;return`
                            <div class="account-device-row ${pe.current?"is-current":""}">
                              <div class="account-device-info">
                                <div class="account-device-name-row">
                                  <span class="account-device-name">${r(pe.deviceName||pe.deviceId)}</span>
                                  <span class="account-device-plat">${r(z$(pe.platform))}</span>
                                  ${pe.current?`<span class="account-device-cur-tag">${o("本机")}</span>`:""}
                                </div>
                                <div class="account-device-time">${o("最近活跃：{0}",Q$(pe.lastSeenMs)||"-")}</div>
                              </div>
                              ${pe.current?"":`<button class="mini-btn danger" data-account-revoke-device="${r(pe.deviceId)}" type="button" ${U?"disabled":""}>${o(Te?"下线中":"下线")}</button>`}
                            </div>
                          `}).join("")}
            </div>
          </div>

          ${p.hint?`<div class="update-hint-box">${r(oe(p.hint))}</div>`:""}
          ${p.error?`<div id="modal-error-box" class="update-error-box" role="alert">${r(oe(p.error))}</div>`:""}

          <div class="modal-footer">
            <button id="account-logout-btn" class="btn danger" type="button" ${U?"disabled":""}>${p.busy?o("退出中..."):o("退出登录")}</button>
            <button id="modal-cancel-btn" class="btn primary" type="button" ${U?"disabled":""}>${o("关闭")}</button>
          </div>
        </div>
      </div>
    `}if(a.kind==="media-preview"){const p=a,S=p.loadedBlobUrl||(p.localPath?Kt.get(p.localPath):"")||p.url,N=(p.mimeType||"").toLowerCase().includes("pdf")||p.name.toLowerCase().endsWith(".pdf"),_=p.loadedText??p.textPreview??"";let U="";if(N)if(p.pdfPages&&p.pdfPages.length>0){const R=p.pdfPageCount??p.pdfPages.length,F=p.pdfPages.map((ne,ee)=>`
              <div class="media-preview-pdf-page">
                <img class="media-preview-pdf-page-img" src="${r(ne)}" alt="${r(p.name)} #${ee+1}" />
                <div class="media-preview-pdf-page-num">${ee+1} / ${R}</div>
              </div>
            `).join(""),ae=R>p.pdfPages.length?`<div class="modal-hint">${o("已渲染前 {0} 页（共 {1} 页），完整内容请保存到下载后查看。",p.pdfPages.length,R)}</div>`:"";U=`<div class="media-preview-pdf-list">${F}${ae}</div>`}else p.loading?U=`<div class="modal-hint">${o("正在渲染 PDF 预览…")}</div>`:p.error?U=`<div class="update-error-box" role="alert">${r(oe(p.error))}</div>`:_?U=`<pre class="media-preview-text">${r(_)}</pre>`:U=`<div class="modal-hint">${o("无法加载 PDF 预览，可保存到下载目录打开。")}</div>`;else p.loading&&!_&&!S?U=`<div class="modal-hint">${o("正在加载预览内容…")}</div>`:p.error&&!_?U=`<div class="update-error-box" role="alert">${r(oe(p.error))}</div>`:p.mediaKind==="image"?U=`<img class="media-preview-img" src="${r(S)}" alt="${r(p.name)}" />`:p.mediaKind==="video"?U=`<video class="media-preview-video" src="${r(S)}" controls autoplay></video>`:_?U=`<pre class="media-preview-text">${r(_)}</pre>`:U=`<div class="modal-hint">${o("当前格式暂不支持内置全文预览，可保存到下载目录打开。")}</div>`;return`
      <div class="${tt()}" role="dialog" aria-modal="true">
        <div class="modal-card media-preview-modal-card">
          <div class="modal-title">${r(p.name)}</div>
          <div class="media-preview-stage">${U}</div>
          <div class="modal-footer">
            ${_?`<button id="media-preview-copy-btn" class="btn" type="button">${o("复制全文")}</button>`:""}
            ${p.localPath?`<button class="btn primary" data-media-save-cache="${r(p.localPath)}" data-media-save-name="${r(p.name)}" type="button">${o("保存到下载")}</button>`:""}
            ${!p.localPath&&jr(p.url)?`<a class="btn primary" href="${r(p.url)}" target="_blank" rel="noopener noreferrer">${o("打开原链接")}</a>`:""}
            <button id="modal-cancel-btn" class="btn" type="button">${o("关闭")}</button>
          </div>
        </div>
      </div>
    `}return`
    <div class="${tt()}" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-title">${o("移除「{0}」",r(a.account.alias))}</div>
        <div class="modal-desc">${o("将关闭该视图并彻底清除本机独立浏览资料（Cookie 与存储）。云端账号及历史对话仍由官方保留。")}</div>
        <div class="modal-footer">
          <button id="modal-cancel-btn" class="btn" type="button">${o("取消")}</button>
          <button id="modal-confirm-btn" class="btn danger" type="button">${o("确认移除")}</button>
        </div>
      </div>
    </div>
  `}function Tw(e,n,s,l,c,v,m,f){var ie,fe;const $=no(e),I=Jt($,n),k=!I&&Jt(e.activeAccount,n),E=$n(n),y=dn(n.providerId),h=!y&&n.authState==="logged_out",w=h?null:_t(e,n),D=!!w,C=!h&&!D&&!!n.quotaDetail,x=h||D?null:Wa(n),L=h||D?{status:"normal",label:"",extraDepleted:!1}:Ya(n),{status:T,label:G,extraDepleted:Q}=L;navigator.userAgent.includes("Mac");const X="",p=n.proxyPoolId?(e.proxyPools??[]).find(pe=>pe.id===n.proxyPoolId):void 0,S=!!(p||n.proxyUrl),N=yl.get($l(n.providerId,n.uuid));let _="";if(m)if(!S)_=`<span class="proxy-status-icon is-system" title="${o("未配置独立代理（使用系统网络）")}">${ai}</span>`;else if(N)if(N.ok){const pe=typeof N.latencyMs=="number"?`${N.latencyMs}ms`:u("已连通"),Te=p?`${N.message}`:u("代理正常 · {0} ({1})",pe,n.proxyUrl);_=`<span class="proxy-status-icon is-ok" title="${r(Te)}">${ai}</span>`}else{const pe=p?N.message:u("代理异常 · {0} ({1})",N.message,n.proxyUrl);_=`<span class="proxy-status-icon is-err" title="${r(pe)}">${ai}</span>`}else{const pe=p?u("代理池「{0}」检测中…",p.name):u("独立代理检测中… ({0})",n.proxyUrl);_=`<span class="proxy-status-icon is-pending" title="${r(pe)}">${ai}</span>`}const U=n.timezone?n.timezone.split("/").pop()??n.timezone:"",R=n.timezone?`<span class="proxy-pill tz-pill" title="${o("时区：{0}",r(n.timezone))}">${r(U)}</span>`:"",F=I?`<span class="loading-status-badge">${o("加载中…")}</span>`:h?`<span class="auth-status-badge">${o("未登录")}</span>`:D?`<span class="auth-status-badge error">${o("状态异常")}</span>`:T!=="normal"?`<span class="quota-warning-badge ${T}">${G}</span>`:"";let ae="";if(I&&!C&&!D)ae=`<div class="account-sub loading-text"><span class="quota-label-text">${o("正在加载…")}</span></div>`;else if(h)ae=`<div class="account-sub auth-logged-out"><span class="auth-dot-inline"></span><span class="quota-label-text">${k?u("登录已失效，点击进入重新登录"):n.autoAlias?u("尚未登录，点击前往登录"):u("登录已失效，点击重新登录")}</span></div>`;else if(D)ae=`<div class="account-sub auth-page-error"><span class="auth-dot-inline error"></span><span class="quota-label-text">${r(oe(w))}</span><button class="inline-relogin-btn" data-provider-id="${r(n.providerId)}" data-relogin-uuid="${r(n.uuid)}" type="button">${o("清理重登")}</button></div>`;else if(!C)if(y&&!n.quotaText)ae=`<div class="account-sub"><span class="quota-label-text">${o("已就绪")}</span></div>`;else{const pe=n.autoAlias?u("登录后自动同步额度"):ps||I?u("正在同步额度明细…"):n.authState==="authenticated"?u("已登录"):u("已就绪"),Te=n.quotaText?oe(n.quotaText):pe,we=n.quotaPercent===0||!!((ie=n.quotaText)!=null&&ie.includes("用尽")),Se=!we&&(typeof n.quotaPercent=="number"&&n.quotaPercent<=20||!!((fe=n.quotaText)!=null&&fe.includes("偏低"))),Ue=we?"account-sub quota-empty":Se?"account-sub quota-low":"account-sub",J=typeof n.quotaPercent=="number"?`<span class="mini-quota-track"><span class="mini-quota-fill ${we?"empty":Se?"low":""}" style="width:${Math.max(0,Math.min(100,n.quotaPercent))}%"></span></span>`:"";ae=`<div class="${Ue}">${J}<span class="quota-label-text">${r(Te)}</span></div>`}const ne=["account-row",C?"has-detail":"",k?"active":"",I?"switching":"",h?"logged-out":"",D?"has-page-error":"",T!=="normal"?`alert-${T}`:""].filter(Boolean).join(" "),ee=["avatar",n.autoAlias?"pending-identity":n.providerId].join(" "),z=Ja(n),me=z?`<div class="avatar has-photo"><img src="${r(z)}" class="avatar-photo" alt="" draggable="false" /></div>`:`<div class="${ee}">${r(E)}</div>`,ve=!h&&!D&&n.authState==="authenticated"&&n.autoAlias&&n.alias==="已登录账号";return`
    <div class="${ne}" data-provider-id="${r(n.providerId)}" data-switch-uuid="${r(n.uuid)}" >
      <div class="account-header">
        <div class="avatar-wrap">
          ${me}
          ${I?'<span class="avatar-spinner"></span>':""}
          ${k?`<span class="status-dot ${h?"offline":D?"error":""}"></span>`:""}
        </div>
        <div class="account-meta">
          <div class="account-alias-row">
            <span class="account-alias" title="${r(at(n.alias))}">${r(at(n.alias))}</span>
            ${_}
            ${(n.providerId==="hark"||n.providerId==="muse")&&n.lightweightChat?`<span class="proxy-badge lightweight-pill" title="${o("已开启原生轻量单聊")}">${o("轻量")}</span>`:""}
            ${X}
            ${R}
            ${F}
          </div>
          ${ve?`<div class="alias-manual-hint"><span>${o("未获取到邮箱")}</span><button class="inline-rename-link" data-provider-id="${r(n.providerId)}" data-rename-uuid="${r(n.uuid)}" type="button">${o("手动改名")}</button></div>`:""}
          ${ae}
          ${!C&&!h&&!D&&!I&&x?`<div class="cookie-expiry-line inline ${x.tone}" title="${r(x.tooltip)}"><span class="cookie-expiry-dot"></span><span>${r(x.shortText)}</span></div>`:""}
        </div>
        <div class="row-ops">
          ${v?`
            <div class="reorder-stack">
              <button class="reorder-btn" data-provider-id="${r(n.providerId)}" data-move-uuid="${r(n.uuid)}" data-move-dir="up" title="${o("上移")}" aria-label="${o("上移")}" type="button" ${s===0?"disabled":""}>▲</button>
              <button class="reorder-btn" data-provider-id="${r(n.providerId)}" data-move-uuid="${r(n.uuid)}" data-move-dir="down" title="${o("下移")}" aria-label="${o("下移")}" type="button" ${s===l-1?"disabled":""}>▼</button>
            </div>
          `:""}
      
          ${(n.providerId==="hark"||n.providerId==="muse")&&(n.authState==="authenticated"||n.lightweightChat)?`
            <button class="action-icon-btn lightweight-toggle-btn ${n.lightweightChat?"active":""}" data-provider-id="${r(n.providerId)}" data-toggle-lightweight-uuid="${r(n.uuid)}" data-lightweight-enabled="${n.lightweightChat?"1":"0"}" title="${n.lightweightChat?u("当前为原生轻量单聊，点击切回网页端"):u("开启原生轻量单聊（省内存防遮挡）")}" aria-label="${o("切换原生轻量单聊")}" type="button">${dh}</button>
          `:""}
          
          <button class="action-icon-btn" data-provider-id="${r(n.providerId)}" data-rename-uuid="${r(n.uuid)}" title="${o("账号设置")}" type="button">${qi}</button>
          <button class="action-icon-btn danger" data-provider-id="${r(n.providerId)}" data-remove-uuid="${r(n.uuid)}" title="${o("从本机移除")}" type="button">${fn}</button>
          ${v?`<button class="mob-drag-handle" data-mob-drag-provider="${r(n.providerId)}" data-mob-drag-uuid="${r(n.uuid)}" title="${o("长按拖动排序")}" aria-label="${o("长按拖动排序")}" type="button">${gs}</button>`:""}
        </div>
      </div>
      ${!h&&!D&&n.quotaDetail?Kl(n.quotaDetail,T,Q):""}
      ${C&&x?`<div class="cookie-expiry-line ${x.tone}" title="${r(x.tooltip)}"><span class="cookie-expiry-dot"></span><span>${r(x.shortText)}</span></div>`:""}
    </div>
  `}function Jl(e){return e.conflicts.map(n=>`
      <div class="conflict-box">
        <div>${o("检测到 UUID 归属冲突（{0}…），请选择保留归属服务：",r(n.uuid.slice(0,8)))}</div>
        <div class="conflict-actions">
          ${n.providers.map(s=>`<button class="mini-btn" data-resolve-uuid="${r(n.uuid)}" data-resolve-provider="${r(s)}" type="button">${o("归属 {0}",r(s.toUpperCase()))}</button>`).join("")}
        </div>
      </div>
    `).join("")}function gy(e){if(!sa)return"";const n=e.providers.filter(s=>s.enabled);return`
    <div id="mobile-quick-backdrop" class="mobile-quick-backdrop"></div>
    <div class="mobile-quick-menu" role="menu">
      <button class="mobile-quick-item" data-quick-action="create-group" type="button">${Qa}<span>${o("发起群聊")}</span></button>
      ${n.map(s=>{const l=kt(s);return`<button class="mobile-quick-item ${l?"is-unsupported":""}" data-quick-add-provider="${r(s.id)}" ${l?`title="${o("暂未支持")}" disabled aria-disabled="true"`:""} type="button">${Ct(s,"mobile-quick-logo")}<span>${o("新增 {0} 账号",r(Fe(s)))}</span></button>`}).join("")}
      <button class="mobile-quick-item" data-quick-action="external" type="button">${Al}<span>${o("API / CLI 成员")}</span></button>
      <button class="mobile-quick-item" data-quick-action="sync" type="button">${El}<span>${o("多端加密同步")}</span></button>
    </div>
  `}function qw(e){const n=Jl(e),s=Aa.trim().toLowerCase(),l=Wo(ao(e)),c=new Map(e.providers.map(y=>[y.id,y])),v=new Map((e.cueDirectChats??[]).map(y=>[`${y.providerId??"cue"}:${y.accountUuid}`,y])),m=[],f=y=>!s&&e.conflicts.length===0&&(y||qt==="manual");if(l==="all"||l==="group")for(const y of e.groupChats){const h=y.members.map(_=>rt(e,_).alias).filter(Boolean).join(" ");if(s&&!y.name.toLowerCase().includes(s)&&!h.toLowerCase().includes(s))continue;const w=e.activeGroupId===y.id&&qe==="groups",D=Vi(y),C=y.messages.some(_=>_.status==="queued"||_.status==="sending"||_.status==="streaming"),x=y.messages[y.messages.length-1],L=Lo(y.messages),T=x?Ma(e,x):"",G=x?x.status==="needs_auth"?u("[待授权] {0}",T):x.role==="user"?u("我: {0}",x.content):x.status==="queued"?u("{0}: 排队等待回复…",T):x.content?`${x.senderName?`${T}: `:""}${x.content}`:x.media&&x.media.length>0?u("{0}: [附件 {1}]",T,x.media.length):u("{0} 正在回复…",T):u("{0} 成员 · 点击开始群聊",y.members.length),Q=L?aa(L):"",X=Pa(La(y.id)),p=`group:${y.id}`,S=Ot.has(p),N=Math.max(L,ea[p]??0);m.push({id:p,pinned:S,orderRank:0,timeMs:L||y.createdAtMs,activityMs:N,html:`
        <div class="wx-chat-row wx-mob-chat-row ${w?"active":""} ${S?"pinned":""}" data-select-group-id="${r(y.id)}" data-chat-entry-id="${r(p)}" data-chat-pinned="${S?"1":"0"}">
          <div class="wx-chat-avatar wx-group-avatar-wrap">
            ${Ol(e,y)}
            ${X>0?On(X):D?`<span class="wx-presence-dot offline" title="${o("部分成员需重新认证")}">!</span>`:""}
          </div>
          <div class="wx-chat-body">
            <div class="wx-chat-top">
              <span class="wx-chat-name">${r(y.name)}</span>
              <span class="wx-brand-tag group">${o("群({0})",y.members.length)}</span>
              ${C?`<span class="loading-status-badge">${o("回复中")}</span>`:""}
              ${Q?`<span class="wx-chat-time">${r(Q)}</span>`:""}
            </div>
            <div class="wx-chat-sub">
              <span class="wx-chat-preview ${D?"warn":""}">${r(G)}</span>
              <button class="wx-pin-btn ${S?"pinned":""}" data-desktop-pin-id="${r(p)}" title="${u(S?"取消置顶":"置顶会话")}" type="button">${u(S?"已置顶":"置顶")}</button>
            </div>
          </div>
          ${f(S)?`<button class="mob-drag-handle" data-mob-chat-drag-id="${r(p)}" data-mob-chat-pinned="${S?"1":"0"}" title="${o("长按拖动排序")}" aria-label="${o("长按拖动排序")}" type="button">${gs}</button>`:""}
        </div>
      `})}const $=Oy();for(const y of e.accounts){if(l!=="all"&&l!==y.providerId||$!=="all"&&Gi(y.providerId,y.uuid)!==$)continue;const h=c.get(y.providerId);if(!h||!h.enabled||s&&!y.alias.toLowerCase().includes(s)&&!h.name.toLowerCase().includes(s)&&!h.shortName.toLowerCase().includes(s)&&!(y.quotaText??"").toLowerCase().includes(s))continue;const w=v.get(`${y.providerId}:${y.uuid}`),D=w==null?void 0:w.messages[w.messages.length-1],C=qe==="provider"&&Jt(e.activeAccount,y),x=Jt(no(e),y),L=ot(y),T=Gt(e,y),G=Ya(y),Q=_t(e,y),X=T.state==="offline"||T.state==="limited",p=Ul(y,T,G);let S=u(L?"⚡ 轻量原生对话":"网页隔离会话");T.state==="offline"?S=Q?oe(Q):u("登录态失效，请重登"):T.state==="limited"&&!D?S=u("已限额{0}",T.resetText?` · ${T.resetText}`:""):D?S=D.role==="user"?u("我: {0}",D.content):D.content.trim()||(D.media&&D.media.length>0?u("[附件 {0}]",D.media.length):D.status==="error"?u("[失败] {0}",D.error?oe(D.error):u("发送失败")):u("正在回复…")):!p&&y.quotaText?S=oe(y.quotaText):p&&(S=u(L?"点击开始对话":"点击打开会话"));const N=Lo(w==null?void 0:w.messages),_=N?aa(N):"",U=Pa(dt(y.providerId,y.uuid)),R=`acc:${y.providerId}:${y.uuid}`,F=Ot.has(R),ae=Math.max(N,ea[R]??0);m.push({id:R,pinned:F,orderRank:1,timeMs:N||y.createdAtMs,activityMs:ae,html:`
        <div class="wx-chat-row wx-mob-chat-row ${C?"active":""} ${F?"pinned":""} ${x?"switching":""} ${T.state==="limited"?"is-limited":""}" data-provider-id="${r(y.providerId)}" data-switch-uuid="${r(y.uuid)}" data-chat-entry-id="${r(R)}" data-chat-pinned="${F?"1":"0"}">
          ${(()=>{const ne=Ja(y);return`<div class="wx-chat-avatar ${ne?"has-photo":""} ${X?"warn":""}">
            ${ne?`<img src="${r(ne)}" alt="" class="wx-avatar-img" draggable="false" data-avatar-fallback="${r($n(y))}" />`:`<span>${r($n(y))}</span>`}
            <span class="wx-micro-badge">${Ct(h,"wx-micro-logo")}</span>
            ${U>0?On(U):ir(T)}
          </div>`})()}
          <div class="wx-chat-body">
            <div class="wx-chat-top">
              <span class="wx-chat-name">${r(at(y.alias))}</span>
              <span class="wx-brand-tag ${L?"proto":"web"}">${r(Fe(h))}${u(L?" ⚡协议":" · 网页")}</span>
              ${_?`<span class="wx-chat-time">${r(_)}</span>`:""}
            </div>
            <div class="wx-chat-sub">
              <span class="wx-chat-preview ${T.state==="limited"?"limited":X?"warn":""}">${r(S)}</span>
              <span class="wx-chat-sub-ops">
                <button class="wx-pin-btn ${F?"pinned":""}" data-desktop-pin-id="${r(R)}" title="${u(F?"取消置顶":"置顶会话")}" type="button">${u(F?"已置顶":"置顶")}</button>
                ${T.state==="offline"?`<button class="wx-mob-del-btn" data-provider-id="${r(y.providerId)}" data-remove-uuid="${r(y.uuid)}" title="${o("移除该账号")}" type="button">${fn}</button>`:""}
              </span>
            </div>
            ${Hl(y,p)}
          </div>
          ${f(F)?`<button class="mob-drag-handle" data-mob-chat-drag-id="${r(R)}" data-mob-chat-pinned="${F?"1":"0"}" title="${o("长按拖动排序")}" aria-label="${o("长按拖动排序")}" type="button">${gs}</button>`:""}
        </div>
      `})}for(const y of jo(e)){if(l!=="all"&&l!=="external")continue;const h=y.kind==="openai_api"?"api":"cli";if(s&&!y.name.toLowerCase().includes(s)&&!(y.model??"").toLowerCase().includes(s)&&!(y.command??"").toLowerCase().includes(s))continue;const w=v.get(`${h}:${y.id}`),D=w==null?void 0:w.messages[w.messages.length-1],C=Pa(dt(h,y.id)),x=D?D.role==="user"?u("我: {0}",D.content):D.content.trim()||(D.status==="error"?u("[失败] {0}",D.error??u("发送失败")):u("正在回复…")):y.kind==="openai_api"?y.model||y.baseUrl||"OpenAI API":`${y.command} ${y.args.join(" ")}`.trim()||u("本地 CLI"),L=Lo(w==null?void 0:w.messages),T=L?aa(L):"",G=`ext:${y.id}`,Q=`ext:${h}:${y.id}`,X=Ot.has(G)||Ot.has(Q),p=Math.max(L,ea[G]??0,ea[Q]??0);m.push({id:G,pinned:X,orderRank:2,timeMs:L||y.createdAtMs,activityMs:p,html:`
        <div class="wx-chat-row wx-mob-chat-row ${X?"pinned":""}" data-mobile-ext-chat-id="${r(y.id)}" data-chat-entry-id="${r(G)}" data-chat-pinned="${X?"1":"0"}">
          <div class="wx-chat-avatar wx-ext-avatar">
            <span>${r(Array.from(y.name.trim())[0]||"A")}</span>
            ${On(C)}
          </div>
          <div class="wx-chat-body">
            <div class="wx-chat-top">
              <span class="wx-chat-name">${r(y.name)}</span>
              <span class="wx-brand-tag ext">${y.kind==="openai_api"?"API":"CLI"}</span>
              ${zi(e,y)}
              ${T?`<span class="wx-chat-time">${r(T)}</span>`:""}
            </div>
            <div class="wx-chat-sub">
              <span class="wx-chat-preview">${r(x)}</span>
              <button class="wx-pin-btn ${X?"pinned":""}" data-desktop-pin-id="${r(G)}" title="${u(X?"取消置顶":"置顶会话")}" type="button">${u(X?"已置顶":"置顶")}</button>
            </div>
          </div>
          ${f(X)?`<button class="mob-drag-handle" data-mob-chat-drag-id="${r(G)}" data-mob-chat-pinned="${X?"1":"0"}" title="${o("长按拖动排序")}" aria-label="${o("长按拖动排序")}" type="button">${gs}</button>`:""}
        </div>
      `})}jh(m);const I=s?vh(e,Aa).filter(y=>ay(y,l)):[],k=I.length>0?`
        <div class="wx-search-hits-section">
          <div class="wx-search-hits-title">${o("聊天记录 ({0})",I.length)}</div>
          ${I.map(y=>`
                <button class="wx-search-hit-row" ${y.kind==="group"?`data-jump-hit-group="${r(y.groupId)}" data-jump-msg-id="${r(y.msgId)}"`:`data-jump-hit-provider="${r(y.providerId)}" data-jump-hit-uuid="${r(y.accountUuid)}" data-jump-hit-topic="${r(y.topicId??"")}" data-jump-msg-id="${r(y.msgId)}"`} type="button">
                  <div class="wx-search-hit-top">
                    <span class="wx-search-hit-name">${r(y.title)}</span>
                    <span class="wx-brand-tag">${r(y.badge)}</span>
                    <span class="wx-chat-time">${r(aa(y.createdAtMs))}</span>
                  </div>
                  <div class="wx-search-hit-snippet">${r(y.snippet)}</div>
                </button>
              `).join("")}
        </div>
      `:"",E=m.length===0&&I.length===0?l!=="all"?(()=>{const y=c.get(l);return`
        <div class="empty-list">
          <div class="empty-icon-circle">${Qa}</div>
          <div>${o("当前分类下暂无匹配会话")}</div>
          <div>${u(s?"尝试切换为全部或更换关键词":"点击下方按钮切回全部会话")}</div>
          <div class="im-empty-actions">
            ${y&&y.enabled&&!kt(y)?`<button class="btn primary" data-quick-add-provider="${r(y.id)}" type="button">${o("新增 {0} 账号",r(Fe(y)))}</button>`:""}
            <button class="btn ${y&&y.enabled&&!kt(y)?"":"primary"}" data-chat-filter="all" type="button">${o("查看全部会话")}</button>
          </div>
        </div>
      `})():`
        <div class="empty-list">
          <div class="empty-icon-circle">${Qa}</div>
          <div>${u(s?"未找到匹配的对话或聊天记录":"暂无对话与账号")}</div>
          <div>${u(s?"换个关键词试试":"点击右上角 + 新增 AI 账号或发起多账号群聊")}</div>
          <div class="im-empty-actions">
            <button id="mobile-goto-contacts-btn" class="btn" type="button">${o("前往联系人")}</button>
            <button id="create-group-btn" class="btn primary" type="button">${o("+ 发起群聊")}</button>
          </div>
        </div>
      `:`<div class="im-chat-list wx-mob-chat-list">${m.map(y=>y.html).join("")}${k}</div>`;return`
    <div class="mobile-im-header wx-mob-header">
      <div class="mobile-im-title">Zenari</div>
      <div class="mobile-im-header-actions">
        <button id="mobile-chat-sort-toggle-btn" class="ghost-icon-btn mobile-sort-btn ${qt==="recent"?"active":""}" data-chat-sort-toggle="1" type="button" title="${o(qt==="recent"?"当前：新消息置前（点击切回固定顺序）":"当前：固定顺序，可拖动排序（点击切为新消息置前）")}" aria-label="${o("消息列表排序")}">${Cl}<span>${o(qt==="recent"?"最近":"固定")}</span></button>
        <button id="mobile-quick-menu-btn" class="ghost-icon-btn mobile-plus-btn" type="button" title="${o("快捷菜单")}" aria-label="${o("快捷菜单")}">${Zt}</button>
      </div>
      ${gy(e)}
    </div>
    <div class="mobile-search-bar wx-mob-search-bar">
      <span class="mobile-search-icon">${hn}</span>
      <input id="mobile-messages-search" class="mobile-search-input" type="search" placeholder="${o("搜索对话、账号或群聊")}" value="${r(Aa)}" />
      ${Aa?`<button id="mobile-messages-search-clear" class="mini-link-btn" type="button">${o("清空")}</button>`:""}
    </div>
    ${bw(e)}
    <div class="ph-accounts-cat-wrap">${Tf(e,$,"accounts")}</div>
    ${n}
    <div class="mobile-im-scroll">${E}</div>
  `}function _w(e){const n=Jl(e),s=Wn.trim().toLowerCase(),l=s.length>0,c=e.providers.filter(h=>h.enabled),v=s?e.groupChats.filter(h=>h.name.toLowerCase().includes(s)):e.groupChats,m=!l&&jn.has("groups"),f=`
    <div class="qq-section">
      <div class="qq-section-head" data-toggle-qq-group="groups">
        <span class="qq-chevron ${m?"collapsed":""}">▾</span>
        <span class="qq-section-icon">${Qa}</span>
        <span class="qq-section-title">${o("我的群聊")}</span>
        <span class="qq-section-count">${v.length}</span>
        <button id="create-group-btn" class="qq-head-add-btn" type="button" title="${o("创建群聊")}" aria-label="${o("创建群聊")}">${Zt}</button>
      </div>
      ${m?"":`<div class="qq-section-body">
              ${v.length===0?`<div class="qq-empty-hint">${u(s?"无匹配群聊":"暂无群聊，点击右侧 + 创建")}</div>`:v.map((h,w)=>{const D=e.activeGroupId===h.id,C=Vi(h),x=!s&&v.length>1,L=h.members.slice(0,3).map(T=>{var Q;const G=rt(e,T);return cn(e,G.acc,G.alias||u("成员"),"group-mini-avatar",(Q=G.ext)==null?void 0:Q.kind)}).join("");return`
                          <div class="group-row qq-group-item ${D?"active":""}" data-select-group-id="${r(h.id)}">
                            <div class="group-avatar-stack">
                              ${L||`<div class="avatar custom group-mini-avatar">${o("群")}</div>`}
                            </div>
                            <div class="group-row-meta">
                              <div class="group-row-top">
                                <span class="account-alias">${r(h.name)}</span>
                                <span class="group-count-pill">${o("{0}人",h.members.length)}</span>
                                ${C?`<span class="quota-warning-badge low">${o("待授权")}</span>`:""}
                              </div>
                            </div>
                            <div class="row-ops">
                              ${x?`
                                <div class="reorder-stack">
                                  <button class="reorder-btn" data-move-group-id="${r(h.id)}" data-move-dir="up" title="${o("上移")}" aria-label="${o("上移")}" type="button" ${w===0?"disabled":""}>▲</button>
                                  <button class="reorder-btn" data-move-group-id="${r(h.id)}" data-move-dir="down" title="${o("下移")}" aria-label="${o("下移")}" type="button" ${w===v.length-1?"disabled":""}>▼</button>
                                </div>
                              `:""}
                              <button class="action-icon-btn" data-edit-group-id="${r(h.id)}" title="${o("编辑群成员与名称")}" type="button">${qi}</button>
                              <button class="action-icon-btn danger" data-delete-group-id="${r(h.id)}" title="${o("删除群聊")}" type="button">${fn}</button>
                            </div>
                          </div>
                        `}).join("")}
            </div>`}
    </div>
  `,$=c.map((h,w)=>{const D=`provider:${h.id}`,C=e.accounts.filter(p=>p.providerId===h.id),x=s?C.filter(p=>p.alias.toLowerCase().includes(s)||(p.quotaText??"").toLowerCase().includes(s)):C;if(s&&x.length===0)return"";const L=!l&&jn.has(D),T=C.filter(p=>p.authState==="authenticated").length,G=C.length>0?`${T}/${C.length}`:"0",Q=!s&&c.length>1,X=!s&&e.conflicts.length===0&&x.length>1;return`
        <div class="qq-section">
          <div class="qq-section-head" data-toggle-qq-group="${r(D)}">
            <span class="qq-chevron ${L?"collapsed":""}">▾</span>
            <span class="qq-section-logo">${Ct(h,"qq-logo-img")}</span>
            <span class="qq-section-title">${r(Li(h))}</span>
            <span class="qq-section-count">${G}</span>
            ${Q?`
              <div class="reorder-stack section-reorder-stack">
                <button class="reorder-btn" data-move-provider-id="${r(h.id)}" data-move-dir="up" title="${o("上移")}" aria-label="${o("上移")}" type="button" ${w===0?"disabled":""}>▲</button>
                <button class="reorder-btn" data-move-provider-id="${r(h.id)}" data-move-dir="down" title="${o("下移")}" aria-label="${o("下移")}" type="button" ${w===c.length-1?"disabled":""}>▼</button>
              </div>
            `:""}
            ${h.isCustom?`<button class="qq-head-add-btn danger" data-delete-custom-provider="${r(h.id)}" type="button" title="${o("删除自定义站点")}">${fn}</button>`:""}
            <button class="qq-head-add-btn ${kt(h)?"is-unsupported":""}" data-quick-add-provider="${r(h.id)}" type="button" title="${kt(h)?o("暂未支持"):o("新增 {0} 账号",r(Fe(h)))}" aria-label="${o("新增账号")}" ${kt(h)?'disabled aria-disabled="true"':""}>${Zt}</button>
          </div>
          ${L?"":`<div class="qq-section-body">
                  ${x.length===0?`<div class="qq-empty-hint">${o("暂无账号，点击右侧 + 新增")}</div>`:x.map((p,S)=>Tw(e,p,S,x.length,!0,X,Oo(e.platform))).join("")}
                </div>`}
        </div>
      `}).join(""),I=jo(e),k=s?I.filter(h=>h.name.toLowerCase().includes(s)||(h.model??"").toLowerCase().includes(s)):I,E=!l&&jn.has("external"),y=s&&k.length===0?"":`
        <div class="qq-section">
          <div class="qq-section-head" data-toggle-qq-group="external">
            <span class="qq-chevron ${E?"collapsed":""}">▾</span>
            <span class="qq-section-icon">${Al}</span>
            <span class="qq-section-title">${o("API / CLI 成员")}</span>
            <span class="qq-section-count">${k.length}</span>
            <button id="manage-external-agents-btn" class="qq-head-manage-btn" type="button">${o("管理")}</button>
          </div>
          ${E?"":`<div class="qq-section-body">
                  ${k.length===0?`<div class="qq-empty-hint">${o("暂无外部成员，点击「管理」添加 OpenAI API")}</div>`:k.map(h=>`
                            <div class="im-chat-row qq-ext-item" data-mobile-ext-chat-id="${r(h.id)}">
                              <div class="avatar-wrap">${cn(e,void 0,h.name,"",h.kind)}</div>
                              <div class="im-chat-main">
                                <div class="im-chat-top">
                                  <span class="im-chat-name">${r(h.name)}</span>
                                  <span class="group-count-pill">${h.kind==="openai_api"?"API":"CLI"}</span>
                                  ${zi(e,h)}
                                </div>
                                <div class="im-chat-preview">${r(h.kind==="openai_api"?`${h.model} · ${h.baseUrl}`:`${h.command} ${h.args.join(" ")}`.trim())}</div>
                              </div>
                            </div>
                          `).join("")}
                </div>`}
        </div>
      `;return`
    <div class="mobile-im-header wx-mob-header">
      <div class="mobile-im-title">${o("联系人")}</div>
      <div class="mobile-im-header-actions">
        <button id="mobile-quick-menu-btn" class="ghost-icon-btn mobile-plus-btn" type="button" title="${o("快捷菜单")}" aria-label="${o("快捷菜单")}">${Zt}</button>
      </div>
      ${gy(e)}
    </div>
    <div class="mobile-search-bar wx-mob-search-bar">
      <span class="mobile-search-icon">${hn}</span>
      <input id="mobile-contact-search" class="mobile-search-input" type="search" placeholder="${o("搜索账号或群聊")}" value="${r(Wn)}" />
      ${Wn?`<button id="mobile-contact-search-clear" class="mini-link-btn" type="button">${o("清空")}</button>`:""}
    </div>
    ${n}
    <div class="mobile-im-scroll">
      <div class="qq-group-list">
        ${f}
        ${$}
        ${y}
      </div>
    </div>
  `}function Bw(e){var v;const n=!!((v=he.result)!=null&&v.hasUpdate),s=Oo(e.platform),l=(e.proxyPools??[]).length,c=(e.externalAgents??[]).length;return`
    <div class="mobile-im-header wx-mob-header">
      <div class="mobile-im-title">${o("我")}</div>
    </div>
    <div class="mobile-im-scroll">
      <div class="me-scroll-content">
        ${(()=>{var w;const m=e.cloudAccount,f=!!(m!=null&&m.loggedIn),$=((w=m==null?void 0:m.username)==null?void 0:w.trim())||"",I=$?$[0].toUpperCase():"D",k=ar(e),E=Qr(e),y=(m==null?void 0:m.planExpiresAtMs)||(We==null?void 0:We.expiresAtMs)||0,h=$h(y);return f?`
            <button id="open-account-btn" class="me-profile-card is-clickable" type="button">
              <div class="me-profile-avatar">${r(I)}</div>
              <div class="me-profile-meta">
                <div class="me-profile-title-row">
                  <span class="me-profile-name">${r($)}</span>
                  ${E?`<span class="account-pro-badge ${k?"is-pro":"is-free"}">${k?"PRO":o("免费版")}</span>`:""}
                </div>
                <div class="me-profile-sub">${E&&k&&h?o("Pro 到期：{0} · {1} 个 AI 账号",h,e.accounts.length):o("{0} · {1} 个账号 · {2} 个群聊",m!=null&&m.isOfficial?u("官方服务"):u("自建服务"),e.accounts.length,e.groupChats.length)}</div>
              </div>
              <span class="me-cell-arrow">›</span>
            </button>
          `:`
              <button id="open-account-btn" class="me-profile-card is-clickable" type="button">
                ${Gl("me-profile-logo")}
                <div class="me-profile-meta">
                  <div class="me-profile-name">${o("登录 / 注册Zenari账号")}</div>
                  <div class="me-profile-sub">${o(E?"{0} 个账号 · {1} 个群聊 · 多端同步与会员权益":"{0} 个账号 · {1} 个群聊 · 多端云同步与设备管理",e.accounts.length,e.groupChats.length)}</div>
                </div>
                <span class="me-login-cta">${o("登录")}</span>
              </button>
            `})()}

        <div class="me-section-title">${o("账号与协作")}</div>
        <div class="me-section">
          <button class="me-cell" data-ph-action="lock-settings" type="button">
            <span class="me-cell-icon">${Pi}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">Privacy PIN Lock</span>
              <span class="me-cell-sub">${un()?"Active · 4-digit PIN protects your AI sessions":"Protect all logged-in AI accounts with a local PIN"}</span>
            </span>
            <span class="me-cell-val">${un()?"On":"Off"}</span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="open-dashboard-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${R$}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("额度与登录态看板")}</span>
              <span class="me-cell-sub">${o("剩余额度、Cookie 有效期总览与一键切换")}</span>
            </span>
            ${Ns(e).length>0?`<span class="me-update-badge">${o("{0} 提醒",Ns(e).length)}</span>`:""}
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="open-custom-provider-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${Zt}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("自定义隔离网页站点")}</span>
              <span class="me-cell-sub">${o("添加 ChatGPT / Claude / Gemini 或任意 AI 网站")}</span>
            </span>
            <span class="me-cell-val">${(e.customProviders??[]).length}</span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="open-notes-mobile-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${_i}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("全局笔记本")}</span>
              <span class="me-cell-sub">${o("Markdown 备忘、AI 回复摘录与云同步")}</span>
            </span>
            <span class="me-cell-val">${(e.notes??[]).length}</span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="open-prompt-templates-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${Ml}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("Prompt 快捷指令模板")}</span>
              <span class="me-cell-sub">${o("在对话输入 / 快速调用常用提示词")}</span>
            </span>
            <span class="me-cell-val">${(e.promptTemplates??[]).length}</span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="sync-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${El}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("多端加密同步")}</span>
              <span class="me-cell-sub">${(()=>{const m=Qs(e);return m?r(m.subtitle):o("自建实时同步 / WebDAV / 局域网")})()}</span>
            </span>
            ${(()=>{const m=Qs(e);return m?`<span class="self-hosted-badge ${m.badgeClass}">${r(m.badgeText)}</span>`:""})()}
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="open-brain-mobile-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${uh}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("本机内置大脑")}</span>
              <span class="me-cell-sub">${(()=>{const m=ly(e);return m?r(m):o("仅当前手机生效，不覆盖电脑端大脑")})()}</span>
            </span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="manage-external-agents-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${Al}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("API / CLI 外部成员")}</span>
              <span class="me-cell-sub">${o("OpenAI 兼容接口成员管理")}</span>
            </span>
            <span class="me-cell-val">${c}</span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="create-group-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${Qa}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("发起多账号群聊")}</span>
              <span class="me-cell-sub">${o("多模型并行 / 评审 / A2A 接力")}</span>
            </span>
            <span class="me-cell-arrow">›</span>
          </button>
          ${s?`
                <button id="proxy-pool-btn" class="me-cell" type="button">
                  <span class="me-cell-icon">${ai}</span>
                  <span class="me-cell-main">
                    <span class="me-cell-label">${o("代理池管理")}</span>
                    <span class="me-cell-sub">${o("为协议请求与账号分配代理池")}</span>
                  </span>
                  <span class="me-cell-val">${l}</span>
                  <span class="me-cell-arrow">›</span>
                </button>
              `:""}
        </div>

        <div class="me-section-title">${o("偏好与系统")}</div>
        <div class="me-section">
          <button id="settings-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${tr}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("应用设置")}</span>
              <span class="me-cell-sub">${u(s?"自动审批 · 协议直连 · 代理池":"自动审批 · 协议直连")}</span>
            </span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="theme-toggle-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${W$(xt)}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("外观主题")}</span>
            </span>
            <span class="me-cell-val">${G$(xt)}</span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="check-update-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${ih}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("检查更新")}</span>
            </span>
            ${n?`<span class="me-update-badge">v${r(he.result.latestVersion)}</span>`:""}
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="community-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${Dl}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("AI 交流群")}</span>
              <span class="me-cell-sub">${o("Community")}</span>
            </span>
            <span class="me-cell-arrow">›</span>
          </button>
          <button id="sponsor-btn" class="me-cell" type="button">
            <span class="me-cell-icon">${Ll}</span>
            <span class="me-cell-main">
              <span class="me-cell-label">${o("Token 赞助")}</span>
              <span class="me-cell-sub">${o("Sponsor")}</span>
            </span>
            <span class="me-cell-arrow">›</span>
          </button>
        </div>
      </div>
    </div>
  `}function _r(){if(!Dt)return"";const e=Dt.status==="started",n=Dt.status==="completed",s=Dt.status==="failed",l=e?u("正在下载：{0}",Dt.filename):n?u("下载完成：{0}",Dt.filename):u("下载失败：{0}{1}",Dt.filename,Dt.error?`（${Dt.error}）`:"");return`
    <div id="download-toast" class="download-toast ${s?"error":n?"success":""}" role="status" aria-live="polite">
      <span class="download-toast-text" title="${r(l)}">${r(l)}</span>
      ${n?`<button id="download-reveal-btn" class="download-toast-action" data-download-id="${Dt.id}" type="button">${o("在文件夹中显示")}</button>`:""}
      <button id="download-close-btn" class="download-toast-close" type="button" aria-label="${o("关闭下载提示")}">✕</button>
    </div>
  `}function by(e){const n=e.targetName||u("助手"),s=e.action||u("执行中");return e.maxSteps>0?u("正在控制电脑（{0} · 第 {1}/{2} 步）：{3}",n,e.step,e.maxSteps,s):u("正在控制电脑（{0} · 第 {1} 步）：{2}",n,e.step,s)}function Nw(){const e=Qh;if(!e||!e.active)return"";const n=by(e);return`
    <div id="desktop-control-bar" class="desktop-control-bar" role="status" aria-live="polite">
      <span class="desktop-control-dot" aria-hidden="true"></span>
      <span class="desktop-control-text" title="${r(n)}">${r(n)}</span>
      <button id="desktop-control-stop-btn" class="desktop-control-stop-btn" type="button">${o("停止控制 (Cmd/Ctrl+Shift+Esc)")}</button>
    </div>
  `}function ot(e){return e?e.providerId==="cue"||e.providerId==="dot"||e.providerId==="gemini"?!0:e.providerId==="xiaodou"?!!e.lightweightChat||le(b==null?void 0:b.platform):e.authState!=="authenticated"?!1:(e.providerId==="hark"||e.providerId==="muse")&&!!e.lightweightChat:!1}async function Et(e,n,s=u("已复制")){if(e)try{if(await navigator.clipboard.writeText(e),n){const l=n.textContent;n.textContent=s,setTimeout(()=>{n.isConnected&&l!==null&&(n.textContent=l)},1200)}}catch{}}function Rw(e,n){const s=new Date().toLocaleString(Bo()),l=[`# ${e}`,"",u("> 导出时间：{0}",s),""];for(const c of n){const v=new Date(c.createdAtMs).toLocaleString(Bo()),m=c.role==="user"?u("我"):c.senderName||u("助手");if(l.push(`### ${m}（${v}）`,""),c.content.trim()&&l.push(c.content.trim(),""),(c.media??[]).length>0){for(const f of c.media??[])l.push(u("- 附件：{0} ({1})",f.name||f.kind,f.url));l.push("")}c.error&&l.push(u("> 状态说明：{0}",oe(c.error)),""),l.push("---","")}return l.join(`
`)}async function Br(e,n,s,l,c){var v;if(s.length!==0)try{let m=((v=b==null?void 0:b.historyStarts)==null?void 0:v[l])??0;const f=[s];for(;m>0;){const h=await O("load_chat_history",{owner:l,before:m});if(!h.length)throw new Error(u("历史消息读取不完整"));f.push(h),m-=h.length}const $=Rw(n,f.reverse().flat()),I=await O("export_chat_markdown",{filename:e,content:$});if(I.savedPath){b&&(b.notice=u("已导出至：{0}",I.savedPath),B());return}const k=new Blob([$],{type:"text/markdown;charset=utf-8"}),E=URL.createObjectURL(k),y=document.createElement("a");y.href=E,y.download=I.filename||e,document.body.appendChild(y),y.click(),y.remove(),URL.revokeObjectURL(E),await navigator.clipboard.writeText($).catch(()=>{}),b&&(b.notice=u("已导出 Markdown（并复制到剪贴板）"),B())}catch(m){(c??vt)(String(m))}}let Ao=!1,ci="",ui="",pi="";function Yl(e){return e.replace(/```\s*(?:note_action|note-action|noteaction)\b[^\n]*\r?\n[\s\S]*?```/gi,"").replace(/\n{3,}/g,`

`).trim()}function fy(e,n,s,l){const c=l.noteActions??[];if(c.length===0)return"";const v=new Set((e.notes??[]).map($=>$.id)),m=$=>{switch($){case"create":return u("新建笔记");case"append":return u("追加笔记");case"replace":return u("改写笔记");case"delete":return u("删除笔记");case"read":return u("读取笔记");default:return $}},f=$=>{switch($){case"executed":return{text:u("已执行"),cls:"is-executed"};case"pending_approval":return{text:u("待确认"),cls:"is-pending"};case"rejected":return{text:u("已忽略"),cls:"is-rejected"};case"undone":return{text:u("已撤销"),cls:"is-undone"};default:return{text:u("失败"),cls:"is-error"}}};return`<div class="ai-note-actions-list">
    ${c.map($=>{const I=f($.status),k=!!($.noteId&&v.has($.noteId)&&!($.kind==="delete"&&$.status==="executed")),E=$.status==="pending_approval",y=$.status==="executed"&&$.kind!=="read",h=$.error?oe($.error):$.summary?oe($.summary):"";return`
          <div class="ai-note-action-card ${I.cls}">
            <div class="ai-note-action-head">
              <span class="ai-note-kind-badge">${r(m($.kind))}</span>
              <span class="ai-note-action-title">${r($.title||u("未命名笔记"))}</span>
              <span class="ai-note-status-badge ${I.cls}">${r(I.text)}</span>
            </div>
            ${h?`<div class="ai-note-action-sub">${r(h)}</div>`:""}
            ${E&&$.kind==="replace"&&$.content?`<div class="ai-note-action-preview">${r($.content.slice(0,200))}${$.content.length>200?"…":""}</div>`:""}
            ${k||E||y?`<div class="ai-note-action-ops">
                    ${E?`<button class="mini-btn primary-text" data-ai-note-approve="${r($.id)}" data-ai-note-scope="${r(n)}" data-ai-note-target="${r(s)}" data-ai-note-msg="${r(l.id)}" type="button">${o("确认执行")}</button><button class="mini-btn" data-ai-note-reject="${r($.id)}" data-ai-note-scope="${r(n)}" data-ai-note-target="${r(s)}" data-ai-note-msg="${r(l.id)}" type="button">${o("忽略")}</button>`:""}
                    ${k?`<button class="mini-btn" data-ai-note-open="${r($.noteId)}" type="button">${o(E?"查看原笔记":"打开笔记")}</button>`:""}
                    ${y?`<button class="mini-btn warn-text" data-ai-note-undo="${r($.id)}" data-ai-note-scope="${r(n)}" data-ai-note-target="${r(s)}" data-ai-note-msg="${r(l.id)}" type="button">${o("撤销")}</button>`:""}
                  </div>`:""}
          </div>
        `}).join("")}
  </div>`}let Ze=null;function uf(e,n){var s,l,c;if(n.startsWith("group:")){const v=n.slice(6);return((s=e.groupChats.find(m=>m.id===v))==null?void 0:s.messages)??[]}if(n.startsWith("direct:")){const v=n.slice(7),m=v.indexOf(":"),f=m>=0?v.indexOf(":",m+1):-1;if(m>0&&f>m){const $=v.slice(0,m),I=v.slice(m+1,f),k=v.slice(f+1),E=(e.cueDirectChats??[]).find(y=>(y.providerId??"cue")===$&&y.accountUuid===I);return E?(E.activeTopicId??"")===k?E.messages:((c=(l=E.archivedTopics)==null?void 0:l.find(y=>y.id===k))==null?void 0:c.messages)??[]:[]}}return[]}function Xl(e,n,s,l){var k;const c=((k=e.historyStarts)==null?void 0:k[n])??0;if(Ze&&Ze.owner!==n&&(Ze=null),Ze)if(c<Ze.from||c<Ze.to)Ze=null;else if(c>Ze.to){const E=c-Ze.to;if(E<=Ze.lastRecent.length){const y=new Set(Ze.messages.map(D=>D.id)),h=new Set(s.map(D=>D.id)),w=Ze.lastRecent.slice(0,E).filter(D=>!y.has(D.id)&&!h.has(D.id));Ze={owner:n,from:Ze.from,to:c,messages:w.length?[...Ze.messages,...w]:Ze.messages,lastRecent:s.slice()}}else Ze=null}else Ze.lastRecent=s.slice();const v=(Ze==null?void 0:Ze.messages)??[],m=Ze?Ze.from:c,f=E=>E.content.toLowerCase().includes(l)||(E.senderName??"").toLowerCase().includes(l),$=l?s.filter(f):s,I=l?v.filter(f):v;return{owner:n,messages:$,history:I,before:m,visible:$.length+I.length,total:s.length+v.length}}function hy({owner:e,before:n,history:s}){return(n>0?`<button class="mini-link-btn" type="button" data-history-owner="${r(e)}" data-history-before="${n}">${o("加载更早的消息")}</button>`:"")+s.map(c=>{var $;const v=c.role==="user"?u("我"):c.senderName,m=c.role==="user"?"user":"assistant",f=($=c.noteActions)!=null&&$.length?Yl(c.content):c.content;return`<div class="group-msg ${m}" data-msg-id="${r(c.id)}">
      <div class="group-msg-col">
        <div class="group-msg-head">${r(v)} · ${r(jl(c.createdAtMs))}</div>
        <div class="group-bubble ${m}">
          <div class="group-msg-text md-rendered">${eo(f||c.error||"",[])}</div>
          ${Mi(c.media??[])}
        </div>
      </div>
    </div>`}).join("")}async function Uw(e){var m,f;const n=e.dataset.historyOwner,s=Number(e.dataset.historyBefore),l=e.closest("[data-chat-scroll-key]"),c=n&&((m=b==null?void 0:b.historyStarts)==null?void 0:m[n]);if(!n||!c||!l||e.disabled)return;const v=b?uf(b,n).slice():[];e.disabled=!0;try{const $=await O("load_chat_history",{owner:n,before:s});if(!e.isConnected||!$.length)return;const I=((f=b==null?void 0:b.historyStarts)==null?void 0:f[n])??0,k=b?uf(b,n):[],E=l.scrollHeight,y=l.scrollTop,h=l.dataset.chatScrollKey;if((Ze==null?void 0:Ze.owner)===n&&Ze.from===s)Ze={...Ze,from:Math.max(0,s-$.length),messages:[...$,...Ze.messages]};else if(!Ze&&I>=s){const D=I-s;if(D>v.length)return;const C=new Set(k.map(T=>T.id)),x=new Set($.map(T=>T.id)),L=v.slice(0,D).filter(T=>!C.has(T.id)&&!x.has(T.id));Ze={owner:n,from:Math.max(0,s-$.length),to:I,messages:L.length?[...$,...L]:$,lastRecent:k.slice()}}else return;B();const w=document.querySelector(`[data-chat-scroll-key="${CSS.escape(h)}"]`);w&&zn(w,y+w.scrollHeight-E,!1)}catch($){vt(String($))}finally{e.disabled=!1}}function yy(e,n){var N,_,U;const s=(e.cueDirectChats??[]).find(R=>(R.providerId??"cue")===n.providerId&&R.accountUuid===n.uuid),l=(s==null?void 0:s.messages)??[],c=vn.trim().toLowerCase(),v=`${n.providerId}:${n.uuid}`,m=`direct:${v}:${(s==null?void 0:s.activeTopicId)??""}`,f=Xl(e,m,l,c),$=Ra[v]??"",I=tn[v]??[],k=l.some(R=>R.status==="sending"||R.status==="streaming"||R.status==="queued"),E=le(e.platform);let y=null;const h=l.length===0?`
        <div class="group-empty-chat">
          <div class="group-empty-title">${r(n.emptyTitle)}</div>
          <div class="group-empty-desc">${r(n.emptyDesc)}</div>
        </div>
      `:f.visible===0?`
          <div class="group-empty-chat">
            <div class="group-empty-title">${o("未找到匹配消息")}</div>
            <div class="group-empty-desc">${o("关键词「{0}」无命中结果。",r(vn))}</div>
          </div>
        `:f.messages.map(R=>{var J;const F=ny(y,R.createdAtMs);y=R.createdAtMs;const ae=F?`<div class="chat-time-divider"><span>${r(jl(R.createdAtMs))}</span></div>`:"";if(R.role==="user"){const Y=R.media??[],j=Y.length>0?Mi(Y):"";return`
                  ${ae}
                  <div class="group-msg user" data-msg-id="${r(R.id)}">
                    <div class="group-msg-user-col">
                      <div class="group-bubble user">
                        ${j}
                        ${R.content.trim()?`<div class="group-msg-text md-rendered">${eo(R.content,[])}</div>`:""}
                      </div>
                      ${R.content.trim()||Y.length>0?`<div class="chat-msg-actions user">${R.content.trim()?`<button class="mini-link-btn" data-copy-direct-msg-id="${r(R.id)}" type="button">${o("复制")}</button><button class="mini-link-btn" data-save-note-direct-id="${r(R.id)}" type="button">${o("存笔记")}</button>`:""}<button class="mini-link-btn" data-resend-direct-msg-id="${r(R.id)}" type="button" ${la?"disabled":""}>${o("重发")}</button></div>`:""}
                    </div>
                    ${oy()}
                  </div>
                `}const ne=R.status==="sending"?`<span class="group-status-pill sending">${o("思考中…")}</span>`:R.status==="streaming"?`<span class="group-status-pill streaming">${o("输入中…")}</span>`:R.status==="waiting_approval"?`<span class="group-status-pill warn">${o("待授权确认")}</span>`:R.status==="needs_auth"?`<span class="group-status-pill warn">${o("需重新授权")}</span>`:R.status==="error"?`<span class="group-status-pill err">${o("发送失败")}</span>`:"",ee=R.media??[],z=Mi(ee),me=(((J=R.noteActions)==null?void 0:J.length)??0)>0,ve=me?Yl(R.content):R.content,ie=fy(e,"direct",`${n.providerId}:${n.uuid}`,R),fe=ve.trim()||z?`${ve.trim()?`<div class="group-msg-text md-rendered">${eo(ve,[])}</div>`:""}${z}`:me?"":R.status==="sending"?`<div class="group-msg-pending">${o("已建立连接，正在思考…")}</div>`:R.status==="streaming"?`<div class="group-msg-pending">${o("正在输入回复内容…")}</div>`:"",pe=R.status==="waiting_approval"&&R.pendingApproval?`<div class="direct-approval-card">
                      <div class="direct-approval-title">${o("需要授权确认")}</div>
                      <div class="direct-approval-summary">${r(R.pendingApproval.summary)}</div>
                      <div class="direct-approval-actions">
                        ${R.pendingApproval.options.map(Y=>`<button class="btn mini-test-btn direct-approve-action-btn ${Y.destructive?"danger-outline":"primary"}" data-approve-msg-id="${r(R.id)}" data-approve-decision="${r(Y.decision)}" type="button" ${ye?"disabled":""}>${r(Y.label)}</button>`).join("")}
                        ${n.canSwitchWebView?`<button class="btn mini-test-btn direct-switch-webview-btn" type="button" ${ye?"disabled":""}>${o("切回网页端处理")}</button>`:""}
                      </div>
                    </div>`:"",Te=R.status==="error"||R.status==="needs_auth"?`<div class="group-error-box">
                      ${R.error?`<span>${r(oe(R.error))}</span>`:""}
                      <div class="direct-error-inline-actions">
                        <button class="btn mini-test-btn" data-direct-retry-msg-id="${r(R.id)}" type="button" ${ye?"disabled":""}>${o("重试")}</button>
                        ${n.canSwitchWebView?`<button class="btn mini-test-btn direct-switch-webview-btn" type="button" ${ye?"disabled":""}>${o("切回网页端处理")}</button>`:""}
                      </div>
                    </div>`:"",we=R.status==="sending"||R.status==="streaming"||R.status==="queued"?`<button class="mini-link-btn" data-direct-cancel-msg-id="${r(R.id)}" type="button">${o("停止")}</button>`:"",Se=R.content.trim()?`<button class="mini-link-btn" data-copy-direct-msg-id="${r(R.id)}" type="button">${o("复制")}</button><button class="mini-link-btn" data-save-note-direct-id="${r(R.id)}" type="button">${o("存笔记")}</button>`:"",Ue=[E?"":`<span class="group-msg-name">${r(n.displayName)}</span>`,ne,we].filter(Boolean).join("");return`
                ${ae}
                <div class="group-msg assistant" data-msg-id="${r(R.id)}">
                  <div class="group-msg-avatar">${n.avatarHtml}</div>
                  <div class="group-msg-main">
                    ${Ue?`<div class="group-msg-meta">${Ue}</div>`:""}
                    <div class="group-bubble assistant ${R.status==="needs_auth"||R.status==="waiting_approval"?"needs-auth":R.status==="error"?"has-error":""}">
                      ${fe}
                      ${pe}
                      ${ie}
                      ${Te}
                    </div>
                    ${Se?`<div class="chat-msg-actions assistant">${Se}</div>`:""}
                  </div>
                </div>
              `}).join(""),w=l.length>0||!!(s!=null&&s.threadUrl),D=n.isModal?"div":"main",C=n.isModal?"modal-card cue-stage-modal cue-direct-modal":"group-chat-stage cue-direct-stage",x=Yf(I,"data-remove-attach-idx"),L=u(E?"附加图片或文件（单次最多 6 个，单文件 ≤ 50MB）":"附加图片或文件（≤ 50MB 直接上传，> 50MB 自动按本地路径引用；最多 6 个）"),T=u(E?"给 {0} 发消息…":"给 {0} 发消息（支持图片/文件拖入或粘贴，Enter 发送，Shift+Enter 换行）",n.displayName),G=(s==null?void 0:s.archivedTopics)??[],Q=G.length>0,X=((N=s==null?void 0:s.activeTopicTitle)==null?void 0:N.trim())||u("当前对话"),p=$t&&(Q||l.length>0)?`
        <div class="direct-topics-popover" role="menu">
          <div class="direct-topics-head">
            <span>${o("历史话题 ({0})",G.length)}</span>
            <button id="direct-topics-close-btn" class="mini-link-btn" type="button">${o("关闭")}</button>
          </div>
          <div class="direct-topic-item active">
            <div class="direct-topic-main">
              <div class="direct-topic-title">${r(X)}</div>
              <div class="direct-topic-meta">${o("进行中 · {0} 条消息",l.length+(((_=e.historyStarts)==null?void 0:_[m])??0))}</div>
            </div>
            ${l.length>0?`<button class="mini-link-btn danger" data-delete-topic-id="__current__" type="button" title="${o("清空当前对话记录")}">${o("清空")}</button>`:""}
          </div>
          ${G.map(R=>{var F;return`
              <div class="direct-topic-item">
                <button class="direct-topic-pick" data-switch-topic-id="${r(R.id)}" type="button">
                  <div class="direct-topic-title">${r(R.title)}</div>
                  <div class="direct-topic-meta">${o("{0} · {1} 条消息",aa(R.updatedAtMs),R.messages.length+(((F=e.historyStarts)==null?void 0:F[`direct:${v}:${R.id}`])??0))}</div>
                </button>
                <button class="mini-link-btn danger" data-delete-topic-id="${r(R.id)}" type="button" title="${o("删除话题")}">×</button>
              </div>
            `}).join("")}
        </div>
      `:"",S=!E&&!n.isModal?`
      <div class="group-chat-header cue-direct-header wx-direct-header" data-wx-drag="1">
        <div class="cue-direct-identity wx-direct-ident" data-wx-drag="1">
          ${Wl()}
          ${n.presenceDotHtml??""}
          <span class="cue-direct-name">${r(n.displayName)}</span>
          ${n.modeSegHtml??n.badgeHtml}
          ${n.quotaPillHtml??""}
        </div>
        <div class="group-header-actions cue-direct-actions">
          <button id="direct-search-toggle-btn" class="btn ${wa?"primary":""}" type="button" title="${o("搜索当前对话")}">${hn}</button>
          <button id="direct-export-md-btn" class="btn" type="button" title="${o("导出为 Markdown")}" ${l.length===0?"disabled":""}>${L$}</button>
          ${Q?`<div class="direct-topics-wrap"><button id="direct-topics-toggle-btn" class="btn ${$t?"primary":""}" type="button" title="${o("切换历史话题")}">${U$}<span>${o("话题({0})",G.length)}</span></button>${p}</div>`:""}
          <button id="cue-direct-new-topic-btn" class="btn" type="button" ${!w||ye?"disabled":""}>${o("新对话")}</button>
          ${n.extraHeaderActionsHtml}
          ${n.logoutBtnHtml??""}
        </div>
      </div>
      ${n.limitBannerHtml??""}
      `:`
      <div class="group-chat-header cue-direct-header wx-mob-chat-header">
        <div class="cue-direct-identity wx-mob-direct-ident">
          ${E&&n.isModal?`<button id="modal-cancel-btn" class="ghost-icon-btn mobile-chat-back-btn" type="button" aria-label="${o("返回")}">←</button>`:""}
          ${n.presenceDotHtml??""}
          <div class="cue-direct-title-col">
            <div class="cue-direct-title-row">
              <span class="cue-direct-name">${r(n.displayName)}</span>
              ${n.modeSegHtml??n.badgeHtml}
            </div>
            ${n.quotaPillHtml?`<div class="cue-direct-sub">${n.quotaPillHtml}</div>`:n.subHtml?`<div class="cue-direct-sub">${n.subHtml}</div>`:""}
          </div>
        </div>
        <div class="group-header-actions cue-direct-actions wx-mob-hdr-ops">
          <button id="direct-search-toggle-btn" class="wx-hdr-btn icon-only ${wa?"active":""}" type="button" title="${o("搜索当前对话")}">${hn}</button>
          ${Q?`<div class="direct-topics-wrap"><button id="direct-topics-toggle-btn" class="wx-hdr-btn ${$t?"active":""}" type="button" title="${o("历史话题")}">${o("话题({0})",G.length)}</button>${p}</div>`:""}
          <button id="cue-direct-new-topic-btn" class="wx-hdr-btn" type="button" ${!w||ye?"disabled":""}>${o("新对话")}</button>
          ${n.extraHeaderActionsHtml}
          ${n.logoutBtnHtml??""}
          ${n.isModal&&!E?`<button id="modal-cancel-btn" class="ghost-icon-btn" type="button" aria-label="${o("关闭")}">✕</button>`:""}
        </div>
      </div>
      ${n.limitBannerHtml??""}
      `;return`
    <${D} class="${C}" data-direct-provider="${r(n.providerId)}" data-cue-uuid="${r(n.uuid)}">
      ${S}
      ${n.cueAgentBarHtml??""}
      ${wa?`<div class="chat-search-bar">
              <input id="direct-search-input" class="chat-search-input" placeholder="${o("搜索当前对话消息内容…")}" value="${r(vn)}" />
              ${c?`<span class="chat-search-count">${o("匹配 {0} / {1}",f.visible,f.total)}</span>`:""}
              <button id="direct-search-clear-btn" class="mini-link-btn" type="button">${o("关闭")}</button>
            </div>`:""}
      ${n.drawerHtml??""}
      ${Me?`<div class="update-error-box cue-direct-err" role="alert">${r(oe(Me))}</div>`:""}
      <div class="group-messages" data-chat-scroll-key="direct:${r(n.providerId)}:${r(n.uuid)}">${hy(f)}${h}</div>
      <div class="group-composer cue-direct-composer">
        <input id="direct-file-input" type="file" multiple hidden />
        <div id="direct-slash-menu" class="group-mention-menu slash-menu" hidden></div>
        <div class="group-input-row">
          <button id="direct-attach-btn" class="btn direct-attach-btn" type="button" title="${r(L)}" ${la?"disabled":""}>+</button>
          <button id="direct-template-btn" class="btn direct-attach-btn" type="button" title="${o("管理 / 插入 Prompt 模板（输入 / 也可呼出）")}">${Ml}</button>
          <button id="direct-note-btn" class="btn direct-attach-btn" type="button" title="${o("从笔记本引用内容")}">${_i}</button>
          <div class="composer-input-box">
            ${x}
            <textarea
              id="cue-direct-input"
              class="group-chat-input"
              rows="1"
              placeholder="${r(T)}"
            >${r($)}</textarea>
          </div>
          ${k?`<button id="cue-direct-stop-btn" class="btn danger-outline group-send-btn" type="button" data-stop-msg-id="${r(((U=l.slice().reverse().find(R=>R.status==="sending"||R.status==="streaming"||R.status==="queued"))==null?void 0:U.id)??"")}">${o("停止")}</button>`:`<button id="cue-direct-send-btn" class="btn primary group-send-btn" type="button" ${la?"disabled":""}>${u(la?"发送中…":"发送")}</button>`}
        </div>
      </div>
    </${D}>
  `}function $y(e,n,s){const l=n.kind==="openai_api"?"api":"cli",c=iy(e,n),v=n.id===To(e),m=v?Fo(e):[],f=v?dy(e):null,$=m.length>0&&!!f,I=c.isRemote?c.allowed?`<span class="cue-proto-pill ${c.online?c.remoteControlEnabled?"ok":"warn":"offline"}">💻 ${r(c.hostName)} · ${c.online?c.remoteControlEnabled?o("远程控制 · 端到端加密"):o("未开远程权限"):o("目标电脑离线")}</span>`:`<span class="cue-proto-pill offline">💻 ${r(c.hostName)} · ${o("需官方 Pro 同步")}</span>`:$&&f?f.kind==="account"&&f.providerId==="muse"?`<span class="cue-proto-pill ok">${o("Muse 旁聊 · 独立会话")}</span>`:`<span class="cue-proto-pill ok">${o("内置大脑 · 协议直连")}</span>`:`<span class="cue-proto-pill ok">${n.kind==="openai_api"?u("OpenAI API 直连"):u("本地 CLI 直连")}</span>`,k=c.isRemote?c.allowed?u("通过官方 Pro 端到端加密通道远程控制 {0}",c.hostName):u("跨设备远程控制电脑仅限官方 Pro 同步服务"):$?ly(e)||n.model||n.baseUrl:n.kind==="openai_api"?`${n.model} · ${n.baseUrl}`:`${n.command} ${n.args.join(" ")}`.trim(),E=c.isRemote?c.allowed?c.online?c.remoteControlEnabled?"":`<div class="wx-limit-banner warn">${o("目标电脑「{0}」未开启「允许远程控制」，请在电脑端 内置大脑 → 电脑控制 中勾选。",r(c.hostName))}</div>`:`<div class="wx-limit-banner warn">${o("目标电脑「{0}」当前离线，请保持电脑端Zenari运行并连接官方实时同步。",r(c.hostName))}</div>`:`<div class="wx-limit-banner warn">${o("开源版与自建同步不支持跨设备远程控制电脑（仅支持同步账号、Cookie、代理池与聊天记录），请切换官方 Pro 同步服务后使用。")}</div>`:"",y=cn(e,void 0,n.name,"mini",n.kind);return yy(e,{providerId:l,uuid:n.id,displayName:n.name,avatarHtml:y,badgeHtml:I,subHtml:`<span>${r(k)}</span>`,limitBannerHtml:E,extraHeaderActionsHtml:c.isRemote?"":`<button id="ext-direct-edit-btn" class="btn" type="button" ${ye?"disabled":""}>${o("配置")}</button>`,emptyTitle:u("{0} 单聊已就绪",n.name),emptyDesc:c.isRemote?c.allowed?u("通过官方 Pro 端到端加密通道远程控制 {0}",c.hostName):u("跨设备远程控制电脑仅限官方 Pro 同步服务"):n.kind==="openai_api"?u("直接与该 OpenAI 兼容接口流式对话，支持多轮上下文、Markdown 渲染与文件附件。"):u("直接调用本地 CLI 成员对话（桌面端支持实时输出与停止中断）。"),isModal:s,canSwitchWebView:!1})}function ga(e,n,s,l){var X,p;const c=s.providerId==="cue",v=s.providerId==="xiaodou",m=s.providerId==="dot",f=s.providerId==="gemini",$=c||v||m||f,I=!$||v&&!le(e.platform),k=e.platform==="macos"||e.platform==="windows"||e.platform==="ios"||e.platform==="android",E=s.authState==="authenticated",y=Wa(s),h=s.proxyPoolId?(e.proxyPools??[]).find(S=>S.id===s.proxyPoolId):void 0,w=h?u("代理池：{0}",h.name):s.proxyUrl??"",D=Ja(s),C=D?`<img src="${r(D)}" alt="" class="cue-stage-avatar-img" />`:`<div class="stage-logo-tile">${Ct(n)}</div>`,x=E?`<span class="cue-proto-pill ok">${u($?"协议通道已连接":"轻量协议模式")}</span>`:`<span class="cue-proto-pill warn">${u(v?ha==="qr"?"待扫码登录":ha==="cookie"?"待导入 Cookie":"待验证登录":"待授权登录")}</span>`,L=c&&(!E||qn)?`
        <div class="cue-token-box">
          <div class="cue-token-head">
            <span>${o("粘贴 Cue Token / 回调 URL / Cookie")}</span>
            ${E?`<button id="cue-toggle-paste-btn" class="mini-link-btn" type="button">${o("收起")}</button>`:""}
          </div>
          <textarea id="cue-token-input" class="modal-textarea compact-cookie-textarea" rows="2" placeholder="${o("粘贴 cue://...token=...、cue_session_id 或 Cookie JSON")}" ${ye?"disabled":""}>${r(fi)}</textarea>
          <div class="cue-token-actions">
            <button id="cue-import-token-btn" class="btn mini-test-btn" type="button" ${ye?"disabled":""}>${u(ye?"验证中...":"验证并写入")}</button>
          </div>
        </div>
      `:"",T=m&&_n?`
        <div class="cue-token-box">
          <div class="cue-token-head">
            <span>${o("粘贴回调 URL / OpenAI Token")}</span>
            <button id="dot-toggle-paste-btn" class="mini-link-btn" type="button">${o("收起")}</button>
          </div>
          <textarea id="dot-callback-input" class="modal-textarea compact-cookie-textarea" rows="2" placeholder="${o("粘贴 http://localhost:1455/auth/callback?code=... 或 Access Token")}" ${ye?"disabled":""}>${r(ni)}</textarea>
          <div class="cue-token-actions">
            <button id="dot-complete-callback-btn" class="btn mini-test-btn" type="button" ${ye?"disabled":""}>${u(ye?"验证中...":"验证并写入")}</button>
          </div>
        </div>
      `:"",G=f&&ln?`
        <div class="cue-token-box">
          <div class="cue-token-head">
            <span>${o("导入 / 更新 Gemini Cookie")}</span>
            <button id="gemini-toggle-paste-btn" class="mini-link-btn" type="button">${o("收起")}</button>
          </div>
          <textarea id="gemini-cookie-input" class="modal-textarea compact-cookie-textarea" rows="3" placeholder="${o("粘贴包含 __Secure-1PSID / __Secure-1PSIDTS 的 Cookie（Header / Netscape / JSON）")}" ${ye?"disabled":""}>${r(wo)}</textarea>
          <div class="cue-token-actions">
            <button id="gemini-import-cookie-btn" class="btn mini-test-btn" type="button" ${ye?"disabled":""}>${u(ye?"验证中...":"验证并更新")}</button>
          </div>
        </div>
      `:"";if(E){const S=Ja(s),N=S?`<img src="${r(S)}" alt="" class="cue-direct-avatar" />`:`<div class="cue-direct-logo">${Ct(n)}</div>`,_=s.quotaDetail?[oe(s.quotaDetail.planLabel),oe(s.quotaDetail.planSubtext||s.quotaDetail.planValue),s.quotaDetail.extraValue?u("额外 {0}",oe(s.quotaDetail.extraValue)):""].filter(Boolean).join(" · "):s.quotaText&&s.quotaText!=="协议已连接"?oe(s.quotaText):"",U=(X=s.quotaDetail)!=null&&X.extraSubtext?oe(s.quotaDetail.extraSubtext):_,R=[y?`<span class="cue-sub-pill ${y.tone}" title="${r(y.detailText)}">${r(y.shortText)}</span>`:"",_?`<span class="cue-sub-pill" title="${r(U)}">${r(_)}</span>`:"",w?`<span>${o("代理：{0}",r(w))}</span>`:""].filter(Boolean).join(""),F=!le(e.platform)&&!l,ae=`
      <button id="cue-refresh-status-btn" class="btn" type="button" title="${u(ye?"校验中...":"刷新额度与连接状态")}" ${ye?"disabled":""}>${Ro}</button>
    `,ne=F?ae:`
      <button id="cue-refresh-status-btn" class="wx-hdr-btn icon-only" type="button" title="${u(ye?"校验中...":"刷新额度与连接状态")}" ${ye?"disabled":""}>${Ro}</button>
      ${c?`
            <button id="cue-browser-login-btn" class="wx-hdr-btn" type="button" ${ye?"disabled":""}>${o("重授")}</button>
            <button id="cue-toggle-paste-btn" class="wx-hdr-btn" type="button">Token</button>
          `:""}
    `,ee=Gt(e,s),z=`<span class="wx-hdr-presence ${ee.state}" title="${r(ee.label)}"></span>`,me=I?`
        <div class="wx-mode-seg" role="group" aria-label="${o("对话模式切换")}">
          <span class="wx-mode-opt active">${o("⚡ 协议")}</span>
          <button id="direct-switch-webview-btn" class="wx-mode-opt" type="button" title="${o("切换为网页隔离模式")}" ${ye?"disabled":""}>${o("网页")}</button>
        </div>
      `:`<span class="wx-stage-mode-pill proto" title="${o("{0} 原生协议通道",c?"Cue":m?"Dot":u("小豆"))}">${o("⚡ 原生协议")}</span>`,ve=ee.state==="limited"?`<span class="wx-stage-quota-pill critical">${o("已限额{0}",ee.resetText?` · ${r(ee.resetText)}`:"")}</span>`:_?`<span class="wx-stage-quota-pill ${ee.state==="low"?"low":""}" title="${r(U)}">${r(_)}</span>`:"",ie=ee.state==="limited"?`
          <div class="wx-limit-banner">
            <span>${o("当前账号额度已耗尽{0}，建议切换同平台有余量账号。",ee.resetText?`（${r(ee.resetText)}）`:"")}</span>
            <button class="wx-limit-switch-btn" data-smart-switch-provider="${r(s.providerId)}" type="button">${o("一键智能切号")}</button>
          </div>
        `:"",fe=c?s.cueAgents??[]:[],pe=s.activeCueAgentUid&&fe.some(we=>we.agentUid===s.activeCueAgentUid)?s.activeCueAgentUid:((p=fe[0])==null?void 0:p.agentUid)??"",Te=c?`
        <div class="cue-agent-bar">
          <div class="cue-agent-pills">
            <span class="cue-agent-bar-label">${o("角色")}</span>
            ${fe.length===0?`<span class="cue-agent-empty">${o("未拉取 Agent，点右侧同步或直接发送自动创建")}</span>`:fe.map(we=>{const Se=we.agentUid===pe,Ue=we.isCustom?u("自定义"):we.isManus?"Manus":"Agent";return`
                        <div class="cue-agent-pill-wrap ${Se?"active":""}">
                          <button class="cue-agent-pill-btn ${Se?"active":""}" data-select-cue-agent="${r(we.agentUid)}" type="button" title="${r(we.rolePrompt||we.description||we.name)}" ${ye?"disabled":""}>
                            <span class="cue-agent-tag">${r(Ue)}</span>
                            <span>${r(we.name)}</span>
                          </button>
                          ${we.isCustom?`<button class="cue-agent-del-btn" data-delete-cue-role="${r(we.agentUid)}" type="button" title="${o("删除自定义角色")}" ${ye?"disabled":""}>×</button>`:""}
                        </div>
                      `}).join("")}
          </div>
          <div class="cue-agent-bar-ops">
            <button id="cue-sync-agents-btn" class="mini-link-btn" type="button" ${ye?"disabled":""}>${o("同步 Agent")}</button>
            <button id="cue-toggle-role-form-btn" class="mini-link-btn" type="button" ${ye?"disabled":""}>${u(Ao?"收起":"+ 角色")}</button>
          </div>
        </div>
        ${Ao?`
              <div class="cue-role-composer">
                <div class="cue-role-composer-row">
                  <input id="cue-role-name-input" class="modal-input" maxlength="48" placeholder="${o("角色名称（如：产品经理 / 审计员）")}" value="${r(ci)}" ${ye?"disabled":""} />
                  ${fe.filter(we=>!we.isCustom).length>0?`
                        <select id="cue-role-session-select" class="modal-input modal-select" ${ye?"disabled":""}>
                          <option value="">${o("复用当前 Agent 会话")}</option>
                          ${fe.filter(we=>!we.isCustom).map(we=>`<option value="${r(we.sessionUid)}" ${ui===we.sessionUid?"selected":""}>${o("绑定 Agent：{0}",r(we.name))}</option>`).join("")}
                        </select>
                      `:""}
                </div>
                <textarea id="cue-role-prompt-input" class="modal-textarea" rows="2" maxlength="2000" placeholder="${o("角色设定指令（选填，例如：请始终站在严谨代码审计角度指出边界隐患与性能瓶颈）")}" ${ye?"disabled":""}>${r(pi)}</textarea>
                <div class="cue-role-composer-actions">
                  <button id="cue-role-cancel-btn" class="mini-btn" type="button">${o("取消")}</button>
                  <button id="cue-role-save-btn" class="btn mini-test-btn primary" type="button" ${ye?"disabled":""}>${o("创建并切换")}</button>
                </div>
              </div>
            `:""}
      `:"";return yy(e,{providerId:s.providerId,uuid:s.uuid,displayName:at(s.alias),avatarHtml:N,badgeHtml:x,subHtml:R,presenceDotHtml:z,modeSegHtml:me,quotaPillHtml:ve,limitBannerHtml:ie,cueAgentBarHtml:Te,extraHeaderActionsHtml:ne,drawerHtml:c&&qn?`<div class="cue-direct-drawer">${L}</div>`:m&&_n?`<div class="cue-direct-drawer">${T}</div>`:f&&ln?`<div class="cue-direct-drawer">${G}</div>`:"",emptyTitle:u($?"{0} 原生单聊已就绪":"{0} 原生轻量单聊已就绪",Fe(n)),emptyDesc:u(c?"直接发送消息即可与当前账号一对一对话，支持流式协议回复；也可切到左侧「群聊」多模型协同。":v?"已直连小豆 App 原生协议，支持实时流式单聊与多 Agent 群聊协作；无需打开任何网页。":m?"已通过 OpenAI 官方 OAuth 授权直连 ChatGPT Dot，支持实时流式单聊与多 AI 群聊协同；无需打开网页。":f?"已接入 Gemini 原生协议（无内置 WebView 避免封控），支持流式对话、附件上传、多图生成与群聊协同。":"当前已关闭右侧网页视图以节省内存并避免跳转遮挡；涉及授权确认或复杂网页操作时，可随时点击右上角「切回网页端」。"),isModal:l,canSwitchWebView:I,logoutBtnHtml:F?"":c?`<button id="cue-logout-btn" class="btn danger-outline" type="button" ${ye?"disabled":""}>${o("退出")}</button>`:v?`<button id="xiaodou-logout-btn" class="btn danger-outline" type="button" ${ye?"disabled":""}>${o("退出")}</button>`:m?`<button id="dot-logout-btn" class="btn danger-outline" type="button" ${ye?"disabled":""}>${o("退出")}</button>`:f?`<button id="gemini-logout-btn" class="btn danger-outline" type="button" ${ye?"disabled":""}>${o("退出")}</button>`:""})}if(f){const S=e.geminiBrowserWaitingUuid===s.uuid,N=le(e.platform),_=ln||N?`
          <div class="cue-token-box">
            <div class="cue-token-head">
              <span>${o("导入 Cookie（需含 __Secure-1PSID / __Secure-1PSIDTS）")}</span>
              ${N?"":`<button id="gemini-toggle-paste-btn" class="mini-link-btn" type="button">${o("收起")}</button>`}
            </div>
            <textarea id="gemini-cookie-input" class="modal-textarea compact-cookie-textarea" rows="3" placeholder="${o("粘贴 Cookie 请求头（__Secure-1PSID=...; __Secure-1PSIDTS=...）、Netscape cookies.txt 或 JSON 数组...")}" ${ye?"disabled":""}>${r(wo)}</textarea>
            <div class="cue-stage-actions">
              <button id="gemini-import-cookie-btn" class="btn primary" type="button" ${ye?"disabled":""}>${u(ye?"验证中...":"导入 Cookie 并验证")}</button>
              ${N?`<button id="gemini-open-browser-btn" class="btn" type="button" ${ye?"disabled":""}>${o("在外部浏览器打开 Gemini")}</button>`:""}
            </div>
          </div>
        `:"";return`
      <div class="${l?"modal-card cue-stage-modal":"stage-card cue-stage-card"}" data-gemini-uuid="${r(s.uuid)}">
        ${l?`<div class="cue-modal-top"><span class="cue-modal-title">${o("Gemini · 原生协议账号")}</span><button id="modal-cancel-btn" class="ghost-icon-btn" type="button" aria-label="${o("关闭")}">✕</button></div>`:""}
        ${S?`<div class="stage-logo-orbit"><span class="stage-orbit-ring"></span>${C}</div>`:C}
        <div class="cue-stage-heading">
          <div class="placeholder-title">${r(at(s.alias))}</div>
          ${x}
        </div>
        <div class="placeholder-desc">
          ${u(N?"为防止内置 WebView 触发 Google 风控封号，Gemini 采用纯原生协议直连。请在系统浏览器登录 gemini.google.com 后导入 Cookie 接入，建议固定代理线路使用。":S?"已在系统默认浏览器打开 Google 账号选择页，选择已登录账号进入 Gemini 后将自动回填 Cookie。":"为防止内置 WebView 触发 Google 风控封号，Gemini 采用纯原生协议直连。点击下方按钮将在系统默认浏览器打开 Google 账号选择页，可直接选择已登录账号并自动回填 Cookie。")}
        </div>
        ${S?'<div class="progress-track"><div class="progress-bar"></div></div>':""}
        <div class="cue-meta-rows">
          ${w?`<div class="modal-hint">${o("协议代理：")}<code>${r(w)}</code></div>`:""}
        </div>
        ${Me?`<div class="update-error-box" role="alert">${r(oe(Me))}</div>`:""}
        ${N?"":`
              <div class="cue-stage-actions">
                ${S?`<button id="gemini-start-browser-login-btn" class="btn primary" type="button" ${ye?"disabled":""}>${o("重新打开登录页")}</button>
                       <button id="gemini-cancel-browser-login-btn" class="btn" type="button" ${ye?"disabled":""}>${o("取消等待")}</button>`:`<button id="gemini-start-browser-login-btn" class="btn primary" type="button" ${ye?"disabled":""}>${u(ye?"正在启动登录浏览器...":"在外部浏览器登录 Gemini")}</button>
                       <button id="gemini-toggle-paste-btn" class="btn" type="button">${o("手动粘贴 Cookie")}</button>`}
              </div>
              ${S&&!ln?`<div class="cue-stage-actions"><button id="gemini-toggle-paste-btn" class="mini-link-btn" type="button">${o("无法自动吸取？手动粘贴 Cookie")}</button></div>`:""}
            `}
        ${_}
        <div class="cue-stage-danger-row"><button class="mini-link-btn danger" data-provider-id="${r(s.providerId)}" data-remove-uuid="${r(s.uuid)}" type="button">${o("移除该账号")}</button></div>
      </div>
    `}if(m){const S=e.dotBrowserWaitingUuid===s.uuid;return`
      <div class="${l?"modal-card cue-stage-modal":"stage-card cue-stage-card"}" data-dot-uuid="${r(s.uuid)}">
        ${l?`<div class="cue-modal-top"><span class="cue-modal-title">${o("ChatGPT · Dot 协议账号")}</span><button id="modal-cancel-btn" class="ghost-icon-btn" type="button" aria-label="${o("关闭")}">✕</button></div>`:""}
        ${S?`<div class="stage-logo-orbit"><span class="stage-orbit-ring"></span>${C}</div>`:C}
        <div class="cue-stage-heading">
          <div class="placeholder-title">${r(at(s.alias))}</div>
          ${x}
        </div>
        <div class="placeholder-desc">
          ${u(S?"请在打开的系统浏览器中完成 OpenAI / ChatGPT 登录授权；完成后将自动回调 localhost:1455 并接入 Dot 原生协议。":"OpenAI 已禁止内嵌 WebView 登录；点击下方按钮将在系统浏览器完成官方 OAuth 授权并自动回传凭据（支持多号无痕登录与代理线路）。")}
        </div>
        ${S?'<div class="progress-track"><div class="progress-bar"></div></div>':""}
        <div class="cue-meta-rows">
          ${w?`<div class="modal-hint">${o("协议代理：")}<code>${r(w)}</code></div>`:""}
        </div>
        ${Me?`<div class="update-error-box" role="alert">${r(oe(Me))}</div>`:""}
        <div class="cue-stage-actions">
          ${S?`<button id="dot-browser-login-btn" class="btn primary" type="button" ${ye?"disabled":""}>${o("重新打开浏览器")}</button>
                 ${e.dotOauthAuthorizeUrl?`<button id="dot-copy-oauth-url-btn" class="btn" type="button" ${ye?"disabled":""}>${o("复制授权链接（无痕多号）")}</button>`:""}
                 <button id="dot-cancel-waiting-btn" class="btn" type="button" ${ye?"disabled":""}>${o("取消等待")}</button>`:`<button id="dot-browser-login-btn" class="btn primary" type="button" ${ye?"disabled":""}>${u(ye?"正在发起授权...":"打开系统浏览器授权登录")}</button>
                 <button id="dot-toggle-paste-btn" class="btn" type="button">${o("手动粘贴回调 / Token")}</button>`}
          ${I?`<button class="btn" data-provider-id="${r(s.providerId)}" data-toggle-lightweight-uuid="${r(s.uuid)}" data-lightweight-enabled="1" type="button">${o("切换网页隔离模式")}</button>`:""}
        </div>
        ${S&&!_n?`<div class="cue-stage-actions"><button id="dot-toggle-paste-btn" class="mini-link-btn" type="button">${o("浏览器未自动跳回？手动粘贴回调链接 / Token")}</button></div>`:""}
        ${T}
        <div class="cue-stage-danger-row"><button class="mini-link-btn danger" data-provider-id="${r(s.providerId)}" data-remove-uuid="${r(s.uuid)}" type="button">${o("移除该账号")}</button></div>
      </div>
    `}if(v){const S=(Ge==null?void 0:Ge.uuid)===s.uuid?Ge:null,N=(S==null?void 0:S.status)??"loading",_=N==="expired"||N==="refused"||N==="error",U=N==="scanned"?u("已扫码，请在手机端确认登录"):N==="confirmed"?u("正在同步小豆账号信息…"):S!=null&&S.message?oe(S.message):u(N==="loading"?"正在获取小豆登录二维码…":"请使用手机抖音 / 豆包 / 小豆 App 扫码"),R=`
      <div class="xiaodou-sms-form">
        <div class="cue-stage-desc" style="margin:0;">${o("点击下方按钮打开小豆官方安全认证窗口，使用手机号 + 验证码登录；成功后自动关闭窗口并切入纯原生小豆对话。")}</div>
        ${qs?`<div id="xiaodou-sms-hint" class="xiaodou-sms-hint">${r(oe(qs))}</div>`:""}
        <div class="cue-stage-actions">
          <button id="xiaodou-sso-login-btn" class="btn primary" type="button" ${ye?"disabled":""}>${o("手机号 + 验证码登录")}</button>
          <button id="xiaodou-check-login-btn" class="btn" type="button" ${ye?"disabled":""}>${o("已完成登录，立即同步")}</button>
        </div>
      </div>
    `,F=`
      <div class="xiaodou-qr-wrap">
        <div class="xiaodou-qr-box">
          ${S!=null&&S.qrDataUrl?`<img src="${r(S.qrDataUrl)}" alt="${o("小豆登录二维码")}" class="xiaodou-qr-img" draggable="false" />`:`<div class="xiaodou-qr-loading"><span class="avatar-spinner"></span><span>${o("加载中…")}</span></div>`}
          ${N==="scanned"?`<div class="xiaodou-qr-mask"><span>${o("✓ 已扫码")}</span><span>${o("请在手机确认")}</span></div>`:_?`<div class="xiaodou-qr-mask"><span>${u(N==="expired"?"二维码已过期":N==="refused"?"已取消登录":"获取失败")}</span></div>`:""}
        </div>
        <div class="xiaodou-qr-status ${_?"err":""}">${r(U)}</div>
      </div>
      <div class="cue-stage-actions">
        <button id="xiaodou-qr-refresh-btn" class="btn primary" type="button" ${ye?"disabled":""}>${o("刷新二维码")}</button>
      </div>
    `,ae=`
      <div class="cue-token-box">
        <div class="cue-token-head">
          <span>${o("导入 Cookie（支持 Netscape / JSON / Cookie Header）")}</span>
        </div>
        <textarea id="xiaodou-cookie-input" class="modal-textarea compact-cookie-textarea" rows="3" placeholder="${o("粘贴包含 sessionid / sid_tt 的 Cookie...")}" ${ye?"disabled":""}>${r(Ts)}</textarea>
        <div class="cue-stage-actions">
          <button id="xiaodou-import-cookie-btn" class="btn primary" type="button" ${ye?"disabled":""}>${u(ye?"验证中...":"验证并登录")}</button>
        </div>
      </div>
    `,ne=ha==="qr"?F:ha==="cookie"?ae:R;return`
      <div class="${l?"modal-card cue-stage-modal":"stage-card cue-stage-card"}" data-xiaodou-uuid="${r(s.uuid)}">
        ${l?`<div class="cue-modal-top"><span class="cue-modal-title">${o("小豆协议账号")}</span><button id="modal-cancel-btn" class="ghost-icon-btn" type="button" aria-label="${o("关闭")}">✕</button></div>`:""}
        ${C}
        <div class="cue-stage-heading">
          <div class="placeholder-title">${r(at(s.alias))}</div>
          ${x}
        </div>
        <div class="placeholder-desc">
          ${o("小豆为纯原生协议通道（无需打开豆包网页端）。请选择手机号验证码、手机扫码或导入 Cookie 完成登录。")}
        </div>
        <div class="xiaodou-login-tabs" role="tablist" aria-label="${o("小豆登录方式")}">
          <button class="xiaodou-login-tab ${ha==="sms"?"active":""}" data-xiaodou-tab="sms" type="button" ${ye?"disabled":""}>${o("手机验证码")}</button>
          <button class="xiaodou-login-tab ${ha==="qr"?"active":""}" data-xiaodou-tab="qr" type="button" ${ye?"disabled":""}>${o("扫码登录")}</button>
          <button class="xiaodou-login-tab ${ha==="cookie"?"active":""}" data-xiaodou-tab="cookie" type="button" ${ye?"disabled":""}>${o("Cookie 导入")}</button>
        </div>
        ${ne}
        <div class="cue-meta-rows">
          ${w?`<div class="modal-hint">${o("协议代理：")}<code>${r(w)}</code></div>`:""}
        </div>
        ${Me?`<div class="update-error-box" role="alert">${r(oe(Me))}</div>`:""}
        ${I?`<div class="cue-stage-actions"><button class="btn" data-provider-id="${r(s.providerId)}" data-toggle-lightweight-uuid="${r(s.uuid)}" data-lightweight-enabled="1" type="button">${o("切换网页隔离模式")}</button></div>`:""}
        <div class="cue-stage-danger-row"><button class="mini-link-btn danger" data-provider-id="${r(s.providerId)}" data-remove-uuid="${r(s.uuid)}" type="button">${o("移除该账号")}</button></div>
      </div>
    `}const Q=k?`
        <div class="cue-stage-actions">
          <button id="cue-browser-login-btn" class="btn primary" type="button" ${ye?"disabled":""}>${u(ye?"正在等待默认浏览器授权...":"打开默认浏览器登录")}</button>
          <button id="cue-open-ext-btn" class="btn" type="button" ${ye?"disabled":""}>${o("手动打开登录页")}</button>
        </div>
      `:`
        <div class="cue-stage-actions">
          <button id="cue-open-ext-btn" class="btn primary" type="button" ${ye?"disabled":""}>${o("打开系统浏览器登录")}</button>
        </div>
      `;return`
    <div class="${l?"modal-card cue-stage-modal":"stage-card cue-stage-card"}" data-cue-uuid="${r(s.uuid)}">
      ${l?`<div class="cue-modal-top"><span class="cue-modal-title">${o("Cue 协议账号")}</span><button id="modal-cancel-btn" class="ghost-icon-btn" type="button" aria-label="${o("关闭")}">✕</button></div>`:""}
      ${C}
      <div class="cue-stage-heading">
        <div class="placeholder-title">${r(at(s.alias))}</div>
        ${x}
      </div>
      <div class="placeholder-desc">
        ${k?e.platform==="ios"?u("Cue 无网页端应用；点击下方按钮将拉起系统授权弹窗，完成后自动回传凭据。"):u("Cue 无网页端应用；点击下方按钮将在系统默认浏览器新建标签页授权（可复用 Chrome 已登录的 Google 账号），完成后自动回传凭据。"):u("Cue 无网页端应用；请先点击打开系统浏览器完成登录，再粘贴 cue_session_id 或回调链接接入协议通道。")}
      </div>
      <div class="cue-meta-rows">
        ${y?`<div class="cookie-detail-box ${y.tone}" title="${r(y.tooltip)}"><span class="cookie-expiry-dot"></span><span>${r(y.detailText)}</span></div>`:""}
        ${w?`<div class="modal-hint">${o("协议代理：")}<code>${r(w)}</code></div>`:""}
      </div>
      ${Me?`<div class="update-error-box" role="alert">${r(oe(Me))}</div>`:""}
      ${Q}
      ${L}
      <div class="cue-stage-danger-row"><button class="mini-link-btn danger" data-provider-id="${r(s.providerId)}" data-remove-uuid="${r(s.uuid)}" type="button">${o("移除该账号")}</button></div>
    </div>
  `}function Hw(e,n){var c,v,m,f,$,I,k,E;const s=no(e),l=s?e.accounts.find(y=>y.providerId===s.providerId&&y.uuid===s.uuid):void 0;if(s){const y=l?at(l.alias):Fe(n);return`
      <main class="right-placeholder">
        <div class="stage-card">
          <div class="stage-logo-orbit">
            <span class="stage-orbit-ring"></span>
            <div class="stage-logo-tile">${Ct(n)}</div>
          </div>
          <div class="placeholder-title">${o("正在加载「{0}」",r(y))}</div>
          <div class="placeholder-desc">${o("首次打开正在渲染 {0} 页面，加载完成后再次切换将瞬间直达…",r(Fe(n)))}</div>
          <div class="progress-track"><div class="progress-bar"></div></div>
        </div>
      </main>
    `}if(((c=e.activeAccount)==null?void 0:c.providerId)==="api"||((v=e.activeAccount)==null?void 0:v.providerId)==="cli"){const y=Rn(e,(m=e.activeAccount)==null?void 0:m.uuid);if(y)return $y(e,y,!1)}if(n.id==="cue"&&((f=e.activeAccount)==null?void 0:f.providerId)==="cue"){const y=e.accounts.find(h=>{var w;return h.providerId==="cue"&&h.uuid===((w=e.activeAccount)==null?void 0:w.uuid)});if(y)return y.authState==="authenticated"?ga(e,n,y,!1):e.cueBrowserWaitingUuid===y.uuid?`
          <main class="right-placeholder">
            <div class="stage-card cue-stage-card" data-cue-uuid="${r(y.uuid)}">
              <div class="stage-logo-orbit">
                <span class="stage-orbit-ring"></span>
                <div class="stage-logo-tile">${Ct(n)}</div>
              </div>
              <div class="placeholder-title">${o("正在等待系统浏览器完成 Google 授权…")}</div>
              <div class="placeholder-desc">${o("请在默认浏览器中选择 Google 账号并确认返回「Zenari」，授权完成后将自动接入原生协议单聊。")}</div>
              <div class="progress-track"><div class="progress-bar"></div></div>
              ${Me?`<div class="update-error-box" role="alert">${r(oe(Me))}</div>`:""}
              <div class="cue-stage-actions">
                <button id="cue-cancel-waiting-btn" class="btn primary" type="button">${o("返回登录页")}</button>
                <button id="cue-toggle-paste-btn" class="btn" type="button">${o("粘贴 Token")}</button>
              </div>
              ${qn?`
                    <div class="cue-token-box">
                      <div class="cue-token-head">
                        <span>${o("粘贴 Cue Token / 回调 URL / Cookie")}</span>
                        <button id="cue-toggle-paste-btn-close" class="mini-link-btn" type="button">${o("收起")}</button>
                      </div>
                      <textarea id="cue-token-input" class="modal-textarea compact-cookie-textarea" rows="2" placeholder="${o("粘贴 cue://...token=...、cue_session_id 或 Cookie JSON")}" ${ye?"disabled":""}>${r(fi)}</textarea>
                      <div class="cue-token-actions">
                        <button id="cue-import-token-btn" class="btn mini-test-btn" type="button" ${ye?"disabled":""}>${u(ye?"验证中...":"验证并写入")}</button>
                      </div>
                    </div>
                  `:""}
              <div class="cue-stage-danger-row"><button class="mini-link-btn danger" data-provider-id="${r(y.providerId)}" data-remove-uuid="${r(y.uuid)}" type="button">${o("移除该账号")}</button></div>
            </div>
          </main>
        `:`<main class="right-placeholder">${ga(e,n,y,!1)}</main>`}if(e.selectedProviderId==="hark"){const y=e.accounts.find(h=>{var w;return h.providerId==="hark"&&h.uuid===((w=e.activeAccount)==null?void 0:w.uuid)});if(y&&e.harkBrowserWaitingUuid===y.uuid)return`
        <main class="right-placeholder">
          <div class="stage-card cue-stage-card" data-hark-uuid="${r(y.uuid)}">
            <div class="cue-stage-spinner">
              <div class="stage-logo-tile">${Ct(n)}</div>
            </div>
            <div class="placeholder-title">${o("正在等待系统浏览器完成授权…")}</div>
            <div class="placeholder-desc">${o("请在默认浏览器中选择登录账号，授权完成后将自动同步会话并返回「Zenari」。")}</div>
            <div class="progress-track"><div class="progress-bar"></div></div>
            ${_s?`<div class="update-error-box" role="alert">${r(oe(_s))}</div>`:""}
            <div class="cue-stage-actions">
              <button id="hark-cancel-waiting-btn" class="btn primary" type="button" ${yi?"disabled":""}>${o("返回登录页")}</button>
              <button id="hark-reopen-browser-btn" class="btn" type="button" ${yi?"disabled":""}>${o("重新打开默认浏览器")}</button>
            </div>
            <div class="cue-stage-danger-row"><button class="mini-link-btn danger" data-provider-id="${r(y.providerId)}" data-remove-uuid="${r(y.uuid)}" type="button">${o("移除该账号")}</button></div>
          </div>
        </main>
      `}if(n.id==="xiaodou"&&(($=e.activeAccount)==null?void 0:$.providerId)==="xiaodou"){const y=e.accounts.find(h=>{var w;return h.providerId==="xiaodou"&&h.uuid===((w=e.activeAccount)==null?void 0:w.uuid)});if(y)return y.authState==="authenticated"?ga(e,n,y,!1):`
        <main class="right-placeholder">
          ${ga(e,n,y,!1)}
        </main>
      `}if(n.id==="dot"&&((I=e.activeAccount)==null?void 0:I.providerId)==="dot"){const y=e.accounts.find(h=>{var w;return h.providerId==="dot"&&h.uuid===((w=e.activeAccount)==null?void 0:w.uuid)});if(y&&ot(y))return y.authState==="authenticated"?ga(e,n,y,!1):`
        <main class="right-placeholder">
          ${ga(e,n,y,!1)}
        </main>
      `}if(n.id==="gemini"&&((k=e.activeAccount)==null?void 0:k.providerId)==="gemini"){const y=e.accounts.find(h=>{var w;return h.providerId==="gemini"&&h.uuid===((w=e.activeAccount)==null?void 0:w.uuid)});if(y&&ot(y))return y.authState==="authenticated"?ga(e,n,y,!1):`
        <main class="right-placeholder">
          ${ga(e,n,y,!1)}
        </main>
      `}if((n.id==="hark"||n.id==="muse")&&((E=e.activeAccount)==null?void 0:E.providerId)===n.id){const y=e.accounts.find(h=>{var w;return h.providerId===n.id&&h.uuid===((w=e.activeAccount)==null?void 0:w.uuid)});if(ot(y))return ga(e,n,y,!1)}return n.enabled?`
    <main class="right-placeholder">
      <div class="stage-card">
        <div class="stage-logo-tile">${Ct(n)}</div>
        <div class="placeholder-title">${r(Li(n))}</div>
        <div class="placeholder-desc">${o("从左侧选择一个账号进入对话，或新建账号开启独立隔离登录。")}</div>
        <button id="stage-add-btn" class="btn primary" type="button">${o("+ 新增 {0} 账号",r(Fe(n)))}</button>
      </div>
    </main>
  `:`
      <main class="right-placeholder">
        <div class="stage-card">
          <div class="stage-logo-tile">${Ct(n)}</div>
          <div class="placeholder-title">${o("{0} · 待接入",r(Li(n)))}</div>
          <div class="placeholder-desc">${o("首版暂未启用应用内嵌会话。访问官网不会覆盖上次已打开的账号记录。")}</div>
          <button id="stage-open-site-btn" class="btn primary" type="button">${o("打开 {0} 官网",r(Fe(n)))}</button>
        </div>
      </main>
    `}async function ls(e){await ue({kind:"group",nameDraft:u("群聊 {0}",e.groupChats.length+1),selectedMembers:[]})}async function ds(e){await ue({kind:"group",group:e,nameDraft:e.name,selectedMembers:e.members.map(n=>({providerId:n.providerId,uuid:n.uuid}))})}async function pf(e,n="context"){var c,v,m,f,$,I,k,E,y,h,w;const s=!Mt()&&(n==="templates"||n==="automation")?"context":n,l=e.members[0];await ue({kind:"group-knowledge",group:e,tab:s,contextDraft:e.sharedContext??"",skillsDraft:(e.sharedSkills??[]).map(D=>({...D})),rolesDraft:(e.memberRoles??[]).map(D=>({member:{...D.member},role:D.role,cueAgentUid:D.cueAgentUid??null,workNote:D.workNote??"",workNoteUpdatedAtMs:D.workNoteUpdatedAtMs??0})),skillNameDraft:"",skillDescDraft:"",skillContentDraft:"",editingSkillId:null,editingTemplateId:null,tplNameDraft:"",tplDescDraft:"",tplStepsDraft:l?[{member:{...l},stagePrompt:"",expectedDeliverable:""}]:[],autoDraft:{stallRemindEnabled:!!((c=e.automation)!=null&&c.stallRemindEnabled),stallRemindMins:((v=e.automation)==null?void 0:v.stallRemindMins)??30,stallEscalateMins:((m=e.automation)==null?void 0:m.stallEscalateMins)??30,dndEnabled:!!((f=e.automation)!=null&&f.dndEnabled),dndStart:(($=e.automation)==null?void 0:$.dndStart)??"23:00",dndEnd:((I=e.automation)==null?void 0:I.dndEnd)??"08:00",dailyReportEnabled:!!((k=e.automation)!=null&&k.dailyReportEnabled),dailyReportTime:((E=e.automation)==null?void 0:E.dailyReportTime)??"20:00",dailyReportUseBrain:!!((y=e.automation)!=null&&y.dailyReportUseBrain),dailyReportPushIm:!!((h=e.automation)!=null&&h.dailyReportPushIm),lastDailyReportDate:((w=e.automation)==null?void 0:w.lastDailyReportDate)??null},adaptersSnap:null,adaptersJsonDraft:"",adaptersLoaded:!1})}async function Nr(e="model"){const n=b==null?void 0:b.settings.computerUse,s=b==null?void 0:b.settings.localMcp,l=b==null?void 0:b.settings.localGateway,c=!le(b==null?void 0:b.platform),v=b?lr(b):void 0,m=c?Wi:Ka,f={kind:"brain",tab:!c||!Mt()&&e==="gateway"?"model":e,nameDraft:(v==null?void 0:v.name)??u(c?"内置大脑":"本机内置大脑"),baseUrlDraft:(v==null?void 0:v.baseUrl)??"",apiKeyDraft:(v==null?void 0:v.apiKey)??"",modelDraft:(v==null?void 0:v.model)??"",providerPresetDraft:(v==null?void 0:v.providerPreset)??"",supportsVisionDraft:v?!!v.supportsVision:!0,fetchedModels:[],cuEnabledDraft:!!(n!=null&&n.enabled),cuApprovalModeDraft:(n==null?void 0:n.approvalMode)??"auto_gui_ask_shell",cuMaxStepsDraft:(n==null?void 0:n.maxSteps)??0,cuBlocklistDraft:((n==null?void 0:n.appBlocklist)??["Keychain Access","1Password","Bitwarden","Passwords","System Settings"]).join(`
`),cuAllowRemoteControlDraft:!!(n!=null&&n.allowRemoteControl),cuSerializeShellFileDraft:!!(n!=null&&n.serializeShellAndFile),cuQueueStatus:null,localBrainIdDraft:(v==null?void 0:v.id)??m,localBrainKeysDraft:[...(n==null?void 0:n.localBrainAgentKeys)??[]],cuPerms:null,localMcpEnabledDraft:!!(s!=null&&s.enabled),localMcpPortDraft:(s==null?void 0:s.port)??19732,localMcpStatus:null,mcpNameDraft:"",mcpTransportDraft:"stdio",mcpCommandDraft:"",mcpArgsDraft:"",mcpUrlDraft:"",mcpTokenDraft:"",mcpTestResults:{},gwEnabledDraft:!!(l!=null&&l.enabled),gwPortDraft:(l==null?void 0:l.port)??19735,gwAllowLanDraft:!!(l!=null&&l.allowLan),gwShowKey:!1,gwStatus:null,gwEditingPoolId:null,gwPoolNameDraft:"",gwPoolAliasDraft:"",gwPoolStrategyDraft:"round_robin",gwPoolKeysDraft:[],gwPoolTestingId:null,gwPoolTestResults:{}};if(await ue(f),!le(b==null?void 0:b.platform))try{const[$,I,k,E]=await Promise.all([O("check_desktop_control_permissions"),O("get_desktop_queue_status"),O("get_local_mcp_status"),Mt()?O("plugin:pro|get_local_gateway_status"):Promise.resolve(null)]);a===f&&(f.cuPerms=$,f.cuQueueStatus=I,f.localMcpStatus=k,f.localMcpEnabledDraft=k.enabled,f.localMcpPortDraft=k.port,E&&(f.gwStatus=E,f.gwEnabledDraft=E.enabled,f.gwPortDraft=E.port,f.gwAllowLanDraft=E.allowLan),B())}catch{}}async function Ua(e){const n={kind:"external-agents",editingId:(e==null?void 0:e.id)??null,formKind:(e==null?void 0:e.kind)??"openai_api",nameDraft:(e==null?void 0:e.name)??"",baseUrlDraft:(e==null?void 0:e.baseUrl)??"",apiKeyDraft:(e==null?void 0:e.apiKey)??"",modelDraft:(e==null?void 0:e.model)??"",commandDraft:(e==null?void 0:e.command)??"",argsDraft:e?e.args.join(" "):"",workdirDraft:(e==null?void 0:e.workdir)??"",providerPresetDraft:(e==null?void 0:e.providerPreset)??"",supportsVisionDraft:!!(e!=null&&e.supportsVision),enableComputerUseDraft:!!(e!=null&&e.enableComputerUse),fetchedModels:[]};await ue(n)}function mi(e){return!!(e&&/^[A-Za-z0-9_]$/.test(e))}const mf=["全体成员","所有人","全体","all"];function Da(e){return e==="muse"?"Muse":e==="hark"?"Hark":e==="cue"?"Cue":e==="xiaodou"?u("小豆"):e==="dot"?"Dot":e==="gemini"?"Gemini":e==="api"?"API":e==="cli"?"CLI":e}function wy(e,n){const s=[];for(const v of n){const m=v.alias.trim();if(!m)continue;const f=v.providerShort??(v.key?Da(v.key.providerId):"");if(f){if(v.key){const $=v.key.uuid.slice(0,6);$&&(s.push({token:`${m}(${f}#${$})`,member:v}),s.push({token:`${m}#${$}`,member:v}))}s.push({token:`${m}(${f})`,member:v}),s.push({token:`${f}:${m}`,member:v})}s.push({token:m,member:v})}s.sort((v,m)=>m.token.length-v.token.length);const l=[];let c=0;for(;c<e.length;){if(e[c]!=="@"||c>0&&mi(e[c-1])){c+=1;continue}const v=e.slice(c+1),m=v[0];if(m==="「"||m==="『"){const I=m==="「"?"」":"』",k=v.indexOf(I,1);if(k>1&&k<=81){const E=v.slice(1,k);if(!E.includes(`
`)){const y=E.toLowerCase();if(mf.includes(y)){l.push({start:c,end:c+1+k+1,isAll:!0}),c+=1+k+1;continue}const h=s.find(w=>w.token.toLowerCase()===y);if(h){l.push({start:c,end:c+1+k+1,isAll:!1,member:h.member}),c+=1+k+1;continue}}}}const f=v.toLowerCase();let $=!1;for(const I of mf)if(f.startsWith(I)){const k=v[I.length];if(!mi(k)){l.push({start:c,end:c+1+I.length,isAll:!0}),c+=1+I.length,$=!0;break}}if(!$){for(const I of s){const k=I.token;if(f.startsWith(k.toLowerCase())){const E=v[k.length],y=k[k.length-1];if(!(mi(y)&&mi(E))){l.push({start:c,end:c+1+k.length,isAll:!1,member:I.member}),c+=1+k.length,$=!0;break}}}$||(c+=1)}}return l}function ky(e,n,s,l){const c=e.trim(),v=c.toLowerCase();return l.filter($=>$.alias.trim().toLowerCase()===v).length<=1||!n?c:l.filter($=>{const I=$.providerShort??($.key?Da($.key.providerId):"");return $.alias.trim().toLowerCase()===v&&I===n}).length<=1||!s?`${c}(${n})`:`${c}(${n}#${s.slice(0,6)})`}function dl(e,n){const s=wy(e,n);if(s.length===0)return{hasMention:!1,isAll:!1,targets:[],labels:[]};if(s.some(v=>v.isAll))return{hasMention:!0,isAll:!0,targets:[],labels:[u("全体成员")]};const l=[],c=[];for(const v of s)if(v.member&&!l.some(m=>Ye(m,v.member.key))){l.push(v.member.key);const m=v.member.providerShort??Da(v.member.key.providerId);c.push(ky(v.member.alias,m,v.member.key.uuid,n))}return{hasMention:l.length>0,isAll:!1,targets:l,labels:c}}function cl(e,n){const s=wy(e,n.map(v=>({alias:v})));if(s.length===0)return r(e);let l="",c=0;for(const v of s)v.start>c&&(l+=r(e.slice(c,v.start))),l+=`<span class="group-mention-tag">${r(e.slice(v.start,v.end))}</span>`,c=v.end;return c<e.length&&(l+=r(e.slice(c))),l}function Cn(e,n){return e.split(/(`[^`\n]+`)/g).map(l=>l.startsWith("`")&&l.endsWith("`")&&l.length>=2?`<code class="md-inline-code">${r(l.slice(1,-1))}</code>`:l.split(/(\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))/g).map(v=>{const m=/^\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(v);return m?`<a class="md-link" href="${r(m[2])}" target="_blank" rel="noopener noreferrer">${cl(m[1],n)}</a>`:v.split(/(https?:\/\/[^\s<>\]"']+)/g).map($=>{if(/^https?:\/\//i.test($)){let k=$,E="";const y=/([.,;:!?。，；：！？】）》」』>]+)$/.exec(k);for(y&&(k=k.slice(0,-y[1].length),E=y[1]);k.endsWith(")");){const h=(k.match(/\(/g)??[]).length;if((k.match(/\)/g)??[]).length>h)k=k.slice(0,-1),E=")"+E;else break}if(/^https?:\/\/\S+$/i.test(k))return`<a class="md-link" href="${r(k)}" target="_blank" rel="noopener noreferrer">${r(k)}</a>${r(E)}`}let I=cl($,n);return I=I.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),I=I.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),I=I.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),I}).join("")}).join("")).join("")}function Rr(e,n){const s=e.split(`
`),l=[];let c=0;const v=f=>/^\s*\|.+\|\s*$/.test(f),m=f=>/^\s*\|?[\s:|-]+\|\s*$/.test(f);for(;c<s.length;){const f=s[c];if(!f.trim()){c++;continue}if(/^\s*(?:-{3,}|_{3,}|\*{3,})\s*$/.test(f)){l.push('<hr class="md-hr" />'),c++;continue}const $=/^\s*(#{1,6})\s+(.+?)\s*$/.exec(f);if($){const k=$[1].length;l.push(`<h${k} class="md-h md-h${k}">${Cn($[2],n)}</h${k}>`),c++;continue}if(c+1<s.length&&v(f)&&m(s[c+1])){const k=h=>h.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(w=>w.trim()),E=k(f);c+=2;const y=[];for(;c<s.length&&v(s[c]);)y.push(k(s[c])),c++;l.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${E.map(h=>`<th>${Cn(h,n)}</th>`).join("")}</tr></thead><tbody>${y.map(h=>`<tr>${E.map((w,D)=>`<td>${Cn(h[D]??"",n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);continue}if(/^\s*>\s?/.test(f)){const k=[];for(;c<s.length&&/^\s*>\s?/.test(s[c]);)k.push(s[c].replace(/^\s*>\s?/,"")),c++;l.push(`<blockquote class="md-quote">${Cn(k.join(`
`),n)}</blockquote>`);continue}if(/^\s*[-*+]\s+/.test(f)){const k=[];for(;c<s.length&&/^\s*[-*+]\s+/.test(s[c]);)k.push(s[c].replace(/^\s*[-*+]\s+/,"")),c++;l.push(`<ul class="md-list">${k.map(E=>`<li>${Cn(E,n)}</li>`).join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(f)){const k=[];for(;c<s.length&&/^\s*\d+\.\s+/.test(s[c]);)k.push(s[c].replace(/^\s*\d+\.\s+/,"")),c++;l.push(`<ol class="md-list">${k.map(E=>`<li>${Cn(E,n)}</li>`).join("")}</ol>`);continue}const I=[];for(;c<s.length&&s[c].trim()&&!/^\s*(?:#{1,6}\s+|>\s?|[-*+]\s+|\d+\.\s+|(?:-{3,}|_{3,}|\*{3,})\s*$)/.test(s[c])&&!(c+1<s.length&&v(s[c])&&m(s[c+1]));)I.push(s[c]),c++;l.push(`<p class="md-p">${Cn(I.join(`
`),n)}</p>`)}return l.join("")}function eo(e,n){var I,k;const s=e.replace(/\r\n/g,`
`),l=/```([a-zA-Z0-9_.+-]*)[ \t]*\n([\s\S]*?)```/g;let c="",v=0,m;for(;(m=l.exec(s))!==null;){m.index>v&&(c+=Rr(s.slice(v,m.index),n));const E=((I=m[1])==null?void 0:I.trim())||"text",y=m[2].replace(/\n$/,"");c+=`<div class="md-code-block"><div class="md-code-head"><span class="md-code-lang">${r(E)}</span><button class="md-copy-code-btn" type="button">${o("复制代码")}</button></div><pre class="md-pre"><code>${r(y)}</code></pre></div>`,v=m.index+m[0].length}const f=s.slice(v),$=/```([a-zA-Z0-9_.+-]*)[ \t]*\n([\s\S]*)$/.exec(f);if($){const E=f.slice(0,$.index);E&&(c+=Rr(E,n));const y=((k=$[1])==null?void 0:k.trim())||"text",h=$[2];c+=`<div class="md-code-block"><div class="md-code-head"><span class="md-code-lang">${r(y)}</span><button class="md-copy-code-btn" type="button">${o("复制代码")}</button></div><pre class="md-pre"><code>${r(h)}</code></pre></div>`}else f&&(c+=Rr(f,n));return c||cl(e,n)}function vf(e){return e.length<2?"":e.map((n,s)=>{const l=s===0?u("初稿"):s===e.length-1&&e.length>=3?u("综合定稿"):u("交叉评审");return`${n}（${l}）`}).join(" → ")}function xy(e,n,s,l="parallel",c=2,v=[]){var k;const m=dl(e,s),f=l==="commander"?u(" · 指挥官派活（最多 {0} 轮）",c):l==="review"?u(" · 评审流（初稿 → 评审 → 定稿）"):l==="a2a_relay"?u(" · A2A接力（最多 {0} 跳）",c):"";if(m.hasMention){if(m.isAll)return u("检测到 @全体成员：将按排队限流向全员转发{0}",f);const E=new Set(m.targets.map(h=>{var w;return(w=s.find(D=>Ye(D.key,h)))==null?void 0:w.categoryId}).filter(h=>!!h)),y=v.filter(h=>!E.has(h.id));if(l==="review"){const h=[...m.labels.map(w=>`@${w}`),...y.map(w=>u("{0}(自动)",w.label))];if(h.length>=2)return u("检测到正文 @，评审流顺序：{0}",vf(h))}return y.length>0?u("检测到正文 @{0}：将同时转发给 {1}{2}",m.labels.join("、@"),y.map(h=>u("{0}(自动选号)",h.label)).join("、"),f):u("检测到正文 @{0}：将仅转发给被提及成员{1}",m.labels.join("、@"),f)}const $=n.length>0,I=v.length>0;if($||I){const E=[];for(const y of n)E.push(`@${((k=s.find(h=>Ye(h.key,y)))==null?void 0:k.alias)??y.uuid.slice(0,6)}`);for(const y of v)E.push(u("{0}(自动按额度选号)",y.label));return l==="review"&&E.length>=2?u("评审流顺序：{0}",vf(E)):u("仅向 {0} 发送{1}",E.join("、"),f)}return l==="commander"?u("指挥官模式：默认由指挥官拆解任务并并行派发给其他成员执行，完成后自动汇总验收（最多 {0} 轮）；可用 @ 手动直达指定成员",c):l==="review"?u("评审流模式：按成员顺序串行执行（初稿 → 交叉评审 → 综合定稿）；按顺序点选上方成员或在正文按顺序 @ 可自定义先后顺序"):l==="a2a_relay"?u("A2A 接力模式：成员回复正文包含 @成员 将自动触发下一跳（上限 {0} 跳）",c):u("向全体成员发送（输入 @ 可点名，Enter 发送，Shift+Enter 换行）")}function Sy(e,n){let s=-1;for(let c=n.messages.length-1;c>=0;c-=1)if(n.messages[c].role==="user"){s=c;break}if(s<0)return null;const l=n.messages.slice(s+1).filter(c=>c.role==="assistant"&&c.status==="done"&&c.content.trim().length>0).map(c=>({speaker:Ma(e,c),text:c.content.trim()}));return l.length===0?null:{userText:n.messages[s].content.trim(),replies:l}}function gf(e,n){const s=n.members.map(l=>{const c=rt(e,l);return{key:l,providerShort:c.providerShort,alias:c.alias}});return Array.from(new Set(s.flatMap(l=>{const c=Da(l.key.providerId),v=l.key.uuid.slice(0,6),m=[`${l.alias}(${c})`,`${c}:${l.alias}`,l.alias];return l.providerShort&&l.providerShort!==c&&m.unshift(`${l.alias}(${l.providerShort})`),v&&m.unshift(`${l.alias}(${c}#${v})`,`${l.alias}#${v}`),m})))}function Ow(e){return e.messages.some(n=>n.role==="assistant"&&(n.status==="queued"||n.status==="sending"||n.status==="streaming"||n.status==="waiting_approval"))}function Hi(e,n=!1){if(!Ow(e))return"";const s=si===e.id;return`<button ${n?'data-stop-group-relay="1"':'id="group-stop-relay-btn"'} class="wx-toolbar-chip danger" type="button" title="${o("立即中止当前群聊所有进行中与排队接力")}" ${s?"disabled":""}>${o(s?"停止中...":"停止")}</button>`}function Gw(e,n){if(!Mt())return"";const s=n.taskCards??[];if(s.length===0)return"";let l=0,c=0,v=0;for(const k of s)k.status==="done"?c+=1:k.status==="blocked"?v+=1:l+=1;const m=!!al[n.id],f=le(e.platform),$=m?[...s].sort((k,E)=>E.updatedAtMs-k.updatedAtMs).slice(0,8):[],I=m?`<div class="group-task-summary-list">
        ${$.map(k=>{var w;const E=k.status==="done"?"in_progress":"done",y=k.status==="blocked"&&k.lastError?k.lastError:k.stepLabel||(k.currentOwnerName?`@${k.currentOwnerName}`:""),h=((w=k.deliverables)==null?void 0:w.length)??0;return`<div class="group-task-summary-row status-${r(k.status)}">
              <span class="group-task-summary-dot"></span>
              <span class="group-task-summary-title" title="${r(k.title)}">${r(k.title)}</span>
              ${k.currentOwnerName?`<span class="group-task-summary-owner">${r(k.currentOwnerName)}</span>`:""}
              ${y?`<span class="group-task-summary-meta" title="${r(y)}">${r(y)}</span>`:""}
              ${h>0?`<span class="group-task-summary-deliv">${h}</span>`:""}
              <button class="group-task-summary-act" data-summary-card-toggle-id="${r(k.id)}" data-summary-card-next-status="${E}" type="button">${k.status==="done"?o("重开"):o("完成")}</button>
            </div>`}).join("")}
      </div>`:"";return`
    <div class="group-task-summary-bar ${m?"expanded":""}">
      <div class="group-task-summary-head">
        <button id="group-task-summary-toggle" class="group-task-summary-toggle" type="button" title="${o("展开或收起群任务汇总")}">
          <span class="group-task-summary-caret">${m?"▼":"▶"}</span>
          <span class="group-task-summary-label">${o("群任务")}</span>
          ${l>0?`<span class="group-summary-pill running">${o("进行中")} ${l}</span>`:""}
          ${c>0?`<span class="group-summary-pill done">${o("已完成")} ${c}</span>`:""}
          ${v>0?`<span class="group-summary-pill isolated">${o("已隔离")} ${v}</span>`:""}
        </button>
        ${f?"":`<button id="group-summary-open-drawer-btn" class="group-task-summary-manage" type="button">${o("管理")}</button>`}
      </div>
      ${I}
    </div>
  `}function Ww(e,n){let s=-1;for(let y=n.messages.length-1;y>=0;y-=1)if(n.messages[y].role==="user"){s=y;break}if(s<0)return"";const l=n.messages[s],c=n.messages.filter(y=>{var h;return y.role==="assistant"&&((h=y.task)==null?void 0:h.userMsgId)===l.id}),v=c.length>0?c:n.messages.slice(s+1).filter(y=>y.role==="assistant");if(v.length===0)return"";const m=new Map;for(const y of v){const h=y.sender?`${y.sender.providerId}::${y.sender.uuid}`:y.id;m.set(h,y)}const f=Array.from(m.values()),$=f.slice(0,8),I=f.length-$.length,k=$.map(y=>{var C;const h=Ma(e,y);let w="done",D=u("已说完");if(y.status==="queued")w="active queued",D=u("候场中");else if(y.status==="sending")w="active",D=u("思考中");else if(y.status==="streaming")w="active",D=u("输入中");else if(y.status==="waiting_approval"||y.status==="needs_auth")w="warn",D=u("待确认");else if(y.status==="error"){const x=y.stageLabel==="已手动停止"||!!((C=y.error)!=null&&C.includes("停止"));w="err",D=u(x?"已停止":"受阻")}else y.stageLabel==="已拦截空转"&&(w="warn",D=u("已拦截空转"));return`<span class="group-round-chip ${w}"><span class="group-round-name">${r(h)}</span><span class="group-round-badge">${r(D)}</span></span>`}).join(""),E=Hi(n,!0);if(le(e.platform)){const y=f.filter(x=>x.status==="sending"||x.status==="streaming"||x.status==="queued").length,h=f.filter(x=>x.status==="waiting_approval"||x.status==="needs_auth"||x.stageLabel==="已拦截空转").length,w=f.filter(x=>x.status==="error").length,D=f.length-y-h-w,C=[y>0?`<span class="group-round-sum active">${r(u("{0} 进行中",y))}</span>`:"",h>0?`<span class="group-round-sum warn">${r(u("{0} 待确认",h))}</span>`:"",w>0?`<span class="group-round-sum err">${r(u("{0} 受阻",w))}</span>`:""].join("");return`
    <div class="group-round-status-bar compact${xo?" expanded":""}">
      <button class="group-round-toggle" type="button" aria-expanded="${xo?"true":"false"}">
        <span class="group-round-label">${o("本轮")} ${D}/${f.length}</span>
        ${C}
        <span class="group-round-caret">${xo?"▴":"▾"}</span>
      </button>
      ${E?`<div class="group-round-ops">${E}</div>`:""}
      ${xo?`<div class="group-round-chips">${k}${I>0?`<span class="group-round-more">+${I}</span>`:""}</div>`:""}
    </div>
  `}return`
    <div class="group-round-status-bar">
      <span class="group-round-label">${o("本轮状态")}</span>
      <div class="group-round-chips">
        ${k}
        ${I>0?`<span class="group-round-more">+${I}</span>`:""}
      </div>
      ${E?`<div class="group-round-ops">${E}</div>`:""}
    </div>
  `}function Oi(e,n){return Gw(e,n)+Ww(e,n)}function Iy(e,n,s,l=Xl(e,`group:${n.id}`,n.messages,Va.trim().toLowerCase())){const c=new Map;for(const m of n.members){const $=rt(e,m).alias.trim().toLowerCase();c.set($,(c.get($)??0)+1)}let v=null;return hy(l)+(n.messages.length===0?`
      <div class="group-empty-chat">
        <div class="group-empty-title">${o("群聊已就绪")}</div>
        <div class="group-empty-desc">${o("可在下方切换「并行」「评审流」或「A2A 接力」协作模式；输入 @ 可模糊点名，网页成员将自动绑定独立专属会话。")}</div>
      </div>
    `:l.visible===0?`
        <div class="group-empty-chat">
          <div class="group-empty-title">${o("未找到匹配消息")}</div>
          <div class="group-empty-desc">${o("关键词「{0}」无命中结果。",r(Va))}</div>
        </div>
      `:l.messages.map(m=>{var fe,pe,Te,we,Se,Ue,J;const f=ny(v,m.createdAtMs);v=m.createdAtMs;const $=f?`<div class="chat-time-divider"><span>${r(jl(m.createdAtMs))}</span></div>`:"";if(m.role==="user"){const Y=!m.content.includes("@")&&m.targets.length>0&&m.targets.length<n.members.length?`<div class="group-msg-targets">@${m.targets.map(Ne=>{const Ve=rt(e,Ne);return(c.get(Ve.alias.trim().toLowerCase())??0)>1?`${Ve.alias}(${Da(Ne.providerId)})`:Ve.alias}).map(r).join(" · @")}</div>`:"",j=m.replyToId?n.messages.find(Ne=>Ne.id===m.replyToId):void 0,H=j!=null&&j.content.trim()?(()=>{const Ne=j.role==="user"?u("我"):Ma(e,j),Ve=j.content.replace(/\s+/g," ").trim().slice(0,120);return`<div class="group-msg-quote-ref"><span class="group-msg-quote-sender">${r(Ne)}：</span>${r(Ve)}</div>`})():"",ge=Mi(m.media??[]),ke=m.content.trim()?`<div class="group-msg-text md-rendered">${eo(m.content,s)}</div>`:ge?"":'<div class="group-msg-text md-rendered"></div>',Pe=m.content.trim()?`<button class="group-pin-icon-btn" data-quote-group-msg-id="${r(m.id)}" data-tooltip="${o("引用回复")}" aria-label="${o("引用回复")}" type="button">${Wb}</button>`:"";return`
                ${$}
                <div class="group-msg user" data-msg-id="${r(m.id)}">
                  <div class="group-msg-user-col">
                    <div class="group-bubble user">
                      ${Y}
                      ${H}
                      ${ke}
                      ${ge}
                      <div class="group-save-ctx-wrap">
                        <button class="group-pin-icon-btn" data-resend-group-msg-id="${r(m.id)}" data-tooltip="${o("重发消息")}" aria-label="${o("重发消息")}" type="button" ${zt?"disabled":""}>${Ro}</button>
                        ${Pe}
                        <button class="group-pin-icon-btn" data-copy-group-msg-id="${r(m.id)}" data-tooltip="${o("复制消息")}" aria-label="${o("复制消息")}" type="button">${Gb}</button>
                        <button class="group-pin-icon-btn" data-save-note-group-id="${r(m.id)}" data-tooltip="${o("存到笔记本")}" aria-label="${o("存到笔记本")}" type="button">${_i}</button>
                        <button class="group-pin-icon-btn" data-pin-msg-id="${r(m.id)}" data-tooltip="${o("沉淀到共享上下文")}" aria-label="${o("沉淀到共享上下文")}" type="button">${Bs}</button>
                      </div>
                    </div>
                  </div>
                  ${oy()}
                </div>
              `}const I=m.sender,k=I?rt(e,I):null,E=Ma(e,m),y=Y=>Y.status==="queued"||Y.status==="sending"||Y.status==="streaming",h=!!((fe=m.task)!=null&&fe.submissionUnconfirmed),w=(I==null?void 0:I.providerId)==="dot",D=((pe=m.task)==null?void 0:pe.awaitDispatch)&&y(m),C=((Te=m.task)==null?void 0:Te.kind)==="commander_summary",x=m.status==="done"&&((we=m.task)==null?void 0:we.hasDispatch)&&!n.messages.some(Y=>{var j,H,ge;return((j=Y.task)==null?void 0:j.userMsgId)===((H=m.task)==null?void 0:H.userMsgId)&&(Y.hopDepth??0)===(m.hopDepth??0)+1&&(((ge=Y.task)==null?void 0:ge.kind)==="commander_summary"||y(Y))}),L=m.status==="done"&&C&&!n.messages.some(Y=>{var j,H;return((j=Y.task)==null?void 0:j.userMsgId)===((H=m.task)==null?void 0:H.userMsgId)&&Y.hopDepth===m.hopDepth&&y(Y)}),T=I?k!=null&&k.isExternal?`data-open-ext-agent-id="${r(I.uuid)}"`:`data-jump-provider="${r(I.providerId)}" data-jump-uuid="${r(I.uuid)}"`:"",G=m.status==="queued"?`<span class="group-status-pill queued">${o("候场中")}</span>`:m.status==="sending"?`<span class="group-status-pill sending">${o("思考中…")}</span>`:m.status==="streaming"?`<span class="group-status-pill streaming">${o(D?"等待派单":"输入中…")}</span>`:m.status==="waiting_approval"?`<span class="group-status-pill warn">${o("待交互确认")}</span>`:m.status==="needs_auth"?`<span class="group-status-pill warn">${o("需重新登录")}</span>`:m.status==="error"?`<span class="group-status-pill err">${o(h?"提交待确认":"发送受阻")}</span>`:"",Q=m.stageLabel?`<span class="group-stage-pill">${r(m.stageLabel)}</span>`:"",X=m.media??[],p=Mi(X),S=(((Se=m.noteActions)==null?void 0:Se.length)??0)>0,N=S?Yl(m.content):m.content,_=fy(e,"group",n.id,m),U=N.trim()||p?`${N.trim()?`<div class="group-msg-text md-rendered">${eo(N,s)}</div>`:""}${p}`:S?"":m.status==="queued"?`<div class="group-msg-pending">${o("正在协调成员次序，稍后接入发言…")}</div>`:m.status==="sending"?`<div class="group-msg-pending">${o("已收到问题，正在组织思路…")}</div>`:m.status==="streaming"?`<div class="group-msg-pending">${o("正在输入回复内容…")}</div>`:"",R=!!(I&&!(k!=null&&k.isExternal)&&!y(m)&&m.status!=="waiting_approval"&&(w?(Ue=m.task)!=null&&Ue.dotReceipt&&h:!le(e.platform)&&I.providerId!=="cue")),F=Gn.has(m.id),ae=R?`<button class="group-pin-icon-btn ${F?"is-spinning":""}" data-sync-msg-id="${r(m.id)}" data-tooltip="${o("同步最新回复（不重发）")}" aria-label="${o("同步最新回复")}" type="button" ${F?"disabled":""}>${Ro}</button>`:"",ne=m.content.trim()?`<button class="group-pin-icon-btn" data-pin-msg-id="${r(m.id)}" data-tooltip="${o("沉淀到共享上下文")}" aria-label="${o("沉淀到共享上下文")}" type="button">${Bs}</button>`:"",ee=m.content.trim()?`<button class="group-pin-icon-btn" data-quote-group-msg-id="${r(m.id)}" data-tooltip="${o("引用回复")}" aria-label="${o("引用回复")}" type="button">${Wb}</button>`:"",z=m.content.trim()?`${ee}<button class="group-pin-icon-btn" data-copy-group-msg-id="${r(m.id)}" data-tooltip="${o("复制消息")}" aria-label="${o("复制消息")}" type="button">${Gb}</button><button class="group-pin-icon-btn" data-save-note-group-id="${r(m.id)}" data-tooltip="${o("存到笔记本")}" aria-label="${o("存到笔记本")}" type="button">${_i}</button>`:"",me=ae||ne||z?`<div class="group-save-ctx-wrap ${F?"is-active":""}">${z}${ae}${ne}</div>`:"",ve=m.status==="waiting_approval"&&m.pendingApproval?(()=>{const Y=m.pendingApproval,j=Y.inputMode,H=Fa[m.id]??"",ge=u(j==="password"?"请输入密码或口令（不会保存到记录）":"请输入内容后继续"),ke=j?`<input id="group-approval-input-${r(m.id)}" class="modal-input group-approval-input" type="${j==="password"?"password":"text"}" data-group-approval-input="${r(m.id)}" placeholder="${r(Y.inputPlaceholder?oe(Y.inputPlaceholder):ge)}" value="${r(H)}" autocomplete="off" />`:"";return`
                      <div class="direct-approval-card">
                        <div class="direct-approval-title">${o(j?"需要输入信息继续":"需要授权确认")}</div>
                        <div class="direct-approval-summary">${r(Y.summary)}</div>
                        ${ke}
                        <div class="direct-approval-actions">
                          ${Y.options.map(Pe=>`<button class="btn mini-test-btn ${Pe.destructive?"danger-outline":"primary"}" data-group-approve-msg-id="${r(m.id)}" data-group-approve-decision="${r(Pe.decision)}" type="button">${r(Pe.label)}</button>`).join("")}
                          ${I&&!(k!=null&&k.isExternal)?`<button class="btn mini-test-btn" type="button" ${T}>${o("切回网页端")}</button>`:""}
                        </div>
                      </div>
                    `})():"",ie=m.status==="needs_auth"?`
                  <div class="group-auth-card">
                    <span>${r(m.error?oe(m.error):u("检测到安全授权弹窗，请切到该账号确认后重试"))}</span>
                    <div class="group-error-ops">
                      <button class="mini-btn primary-text" data-retry-msg-id="${r(m.id)}"${h?" data-force-retry":""} type="button">${o("重试")}</button>
                      ${R?`<button class="mini-btn" data-sync-msg-id="${r(m.id)}" type="button" ${F?"disabled":""}>${u(F?"同步中…":"同步回复")}</button>`:""}
                      ${I?`<button class="mini-btn warn-btn" type="button" ${T}>${o("前往该账号授权 →")}</button>`:""}
                    </div>
                  </div>
                `:m.status==="error"&&m.error?`
                    <div class="group-error-box">
                      <span>${r(oe(m.error))}</span>
                      <div class="group-error-ops">
                        <button class="mini-btn primary-text" data-retry-msg-id="${r(m.id)}"${h?" data-force-retry":""} type="button">${o("重试")}</button>
                        ${R?`<button class="mini-btn" data-sync-msg-id="${r(m.id)}" type="button" ${F?"disabled":""}>${u(F?"同步中…":"同步回复")}</button>`:""}
                        ${I?`<button class="mini-btn" type="button" ${T}>${k!=null&&k.isExternal?u("检查配置"):u("前往查看")}</button>`:""}
                      </div>
                    </div>
                  `:"";return`
              ${$}
              <div class="group-msg assistant" data-msg-id="${r(m.id)}">
                <button class="group-msg-avatar-btn" type="button" title="${k!=null&&k.isExternal?u("点击编辑「{0}」配置",r(E)):u("点击切换到「{0}」原生会话页",r(E))}" ${T}>
                  ${cn(e,k==null?void 0:k.acc,E,"",(J=k==null?void 0:k.ext)==null?void 0:J.kind)}
                </button>
                <div class="group-msg-col">
                  <div class="group-msg-head">
                    <span class="group-msg-name">${r(E)}</span>
                    ${k?`<span class="group-provider-tag">${r(k.providerShort)}</span>`:""}
                    ${m.autoRoutedChannel?`<span class="group-auto-pill" title="${o("由渠道按剩余额度自动选号")}">${o("自动选号")}</span>`:""}
                    ${Q}
                    ${G}
                  </div>
                  <div class="group-bubble assistant ${m.status==="needs_auth"||m.status==="waiting_approval"?"needs-auth":m.status==="error"?"has-error":""}">
                    ${U}
                    ${_}
                    ${ve}
                    ${ie}
                    ${x||L?`<div class="group-error-ops">
                      ${x?`<button class="mini-btn primary-text" data-retry-msg-id="${r(m.id)}" data-continue-commander type="button">${o("继续指挥")}</button>`:""}
                      ${L?`<button class="mini-btn" data-retry-msg-id="${r(m.id)}" type="button">${o("重新汇总")}</button>`:""}
                    </div>`:""}
                    ${me}
                  </div>
                </div>
              </div>
            `}).join(""))}function Ay(e){var Ue;const n=e.activeGroupId?e.groupChats.find(J=>J.id===e.activeGroupId):void 0;if(!n)return`
      <main class="right-placeholder">
        <div class="stage-card">
          <div class="stage-logo-tile group-stage-icon">${Qa}</div>
          <div class="placeholder-title">${o("创建你的跨服务 AI 群聊")}</div>
          <div class="placeholder-desc">${o("支持 Muse / Hark / Cue 网页账号与 OpenAI API / 本地 CLI 混编入群，内置并行、评审流、A2A 接力与独立会话绑定。")}</div>
          <div class="stage-card-actions">
            <button id="stage-create-group-btn" class="btn primary" type="button">${o("+ 创建群聊")}</button>
          </div>
        </div>
      </main>
    `;const s=n.workflowMode??"parallel",l=n.maxRelayHops??2,c=n.allowRelayReturn!==!1,v=n.relayTemplates??[],m=Mo[n.id]??"";m&&!v.some(J=>J.id===m)&&delete Mo[n.id];const f=Mo[n.id]??"",$=(n.taskCards??[]).filter(J=>J.status!=="done").length,I=Mt()&&v.length>0?`<select id="group-relay-template-select" class="group-relay-tpl-select" title="${o("选择接力模板（发送后自动按序交接）")}">
          <option value="" ${f?"":"selected"}>${o("不用模板")}</option>
          ${v.map(J=>`<option value="${r(J.id)}" ${f===J.id?"selected":""}>${r(J.name)} (${J.steps.length})</option>`).join("")}
        </select>`:"",k=n.crossMemberContext!==!1,E=Ft[n.id]??"",y=Ga[n.id]??null,h=y?n.messages.find(J=>J.id===y&&!!J.content.trim()):void 0;y&&!h&&(Ga[n.id]=null);const w=(Bt[n.id]??[]).filter(J=>n.members.some(Y=>Ye(Y,J))),D=n.members.map(J=>{const Y=rt(e,J),j=n.messages.some(ke=>ke.status==="needs_auth"&&ke.sender&&Ye(ke.sender,J)),H=n.messages.some(ke=>(ke.status==="queued"||ke.status==="sending"||ke.status==="streaming")&&ke.sender&&Ye(ke.sender,J)),ge=!Y.isExternal&&!!(n.threadBindings??[]).some(ke=>Ye(ke.member,J));return{key:J,isExternal:Y.isExternal,acc:Y.acc,ext:Y.ext,providerShort:Y.providerShort,alias:Y.alias,loggedOut:Y.loggedOut,warm:Y.warm,isNeedsAuth:j,isBusy:H,hasBinding:ge}}),C=Js(e,D.filter(J=>!J.loggedOut)),x=new Set(w.map(J=>ya(e,J).id)),L=(It[n.id]??[]).filter(J=>!x.has(J)&&C.some(Y=>Y.id===J&&Y.items.length>=2));(It[n.id]??[]).length!==L.length&&(It[n.id]=L);const T=L.map(J=>{const Y=C.find(j=>j.id===J);return Y?{id:Y.id,label:Y.label}:null}).filter(J=>!!J),G=new Map;for(const J of D){const Y=J.alias.trim().toLowerCase();G.set(Y,(G.get(Y)??0)+1)}const Q=Array.from(new Set(D.flatMap(J=>{const Y=Da(J.key.providerId),j=J.key.uuid.slice(0,6),H=[`${J.alias}(${Y})`,`${Y}:${J.alias}`,J.alias];return J.providerShort&&J.providerShort!==Y&&H.unshift(`${J.alias}(${J.providerShort})`),j&&H.unshift(`${J.alias}(${Y}#${j})`,`${J.alias}#${j}`),H}))),X=D.map(J=>({key:J.key,alias:J.alias,providerShort:Da(J.key.providerId),categoryId:ya(e,J.key).id})),p=xy(E,w,X,s,l,T),S=((Ue=n.sharedContext)!=null&&Ue.trim()?1:0)+(n.sharedSkills??[]).filter(J=>J.enabled).length,N=!!Sy(e,n),_=Va.trim().toLowerCase(),U=Xl(e,`group:${n.id}`,n.messages,_),R=Iy(e,n,Q,U),F=le(e.platform),ae=w.length===0&&T.length===0?u("全体成员"):w.length+T.length===1?w[0]?`@${rt(e,w[0]).alias}`:u("{0}(自动)",T[0].label):u("已选 {0} 项",w.length+T.length),ne=C.map(J=>{const Y=J.items.length>0&&J.items.every(ge=>w.some(ke=>Ye(ke,ge.key))),j=L.includes(J.id),H=J.items.length>=2?`<button class="group-target-chip target-auto-chip ${j?"active":""}" data-group-target-auto="${r(J.id)}" type="button">${o("自动")}</button>`:"";return`
        <div class="target-category-group">
          <button class="target-category-badge ${Y||j?"active":""}" data-group-target-cat="${r(J.id)}" title="${r(J.label)}" type="button">${Tr(e,J)}</button>
          <div class="target-category-items">
            ${H}
            ${J.items.map(ge=>{const ke=w.findIndex(Ve=>Ye(Ve,ge.key)),Pe=ke>=0,Ne=s==="review"&&Pe?`${ke+1}·`:"";return`<button class="group-target-chip ${Pe?"active":""}" data-group-target-provider="${r(ge.key.providerId)}" data-group-target-uuid="${r(ge.key.uuid)}" type="button">${Ne}@${r(ge.alias)}</button>`}).join("")}
          </div>
        </div>
      `}).join(""),z=(e.settings.imChannels??[]).filter(J=>J.enabled&&J.targetKind==="group"&&J.targetGroupId===n.id).map(J=>{const Y=J.kind==="wechat_ilink"?u("微信 · 已接入"):u("QQ · 已接入");return`<button class="im-group-badge-btn" data-open-im-settings="1" type="button" title="${r(J.name)}">${r(Y)}</button>`}).join(""),me=`
    <div class="group-chat-header wx-group-header" data-wx-drag="1">
      <div class="group-header-main" data-wx-drag="1">
        <div class="group-header-title-row" data-wx-drag="1">
          ${Wl()}
          <h2 class="group-chat-title">${r(n.name)}</h2>
          <span class="wx-group-count-txt">(${n.members.length})</span>
          ${z}
        </div>
      </div>
      <div class="group-header-actions wx-group-hdr-ops">
        <button id="group-search-toggle-btn" class="wx-hdr-btn icon-only ${pa?"active":""}" type="button" title="${o("搜索群聊消息")}">${hn}</button>
        <button id="group-knowledge-btn" class="wx-hdr-btn ${S>0?"active":""}" type="button" title="${o("共享上下文与技能")}">${o("知识库{0}",S>0?` (${S})`:"")}</button>
      </div>
    </div>
  `,ve=(n.commander&&n.members.find(J=>Ye(J,n.commander)))??n.members[0]??null,ie=n.members.map(J=>({member:J,meta:rt(e,J)})),fe=new Map;for(const{meta:J}of ie){const Y=`${J.providerShort}::${J.alias}`;fe.set(Y,(fe.get(Y)??0)+1)}const pe=s==="commander"&&n.members.length>0?`<select id="group-commander-select" class="workflow-commander-select" title="${o("指定群聊指挥官")}">
          ${ie.map(({member:J,meta:Y})=>{const j=`${J.providerId}::${J.uuid}`,H=ve?Ye(J,ve):!1,ge=`${Y.providerShort}::${Y.alias}`,Pe=(fe.get(ge)??0)>1?`[${Y.providerShort}] ${Y.alias} (${J.uuid.slice(0,6)})`:`[${Y.providerShort}] ${Y.alias}`;return`<option value="${r(j)}" ${H?"selected":""}>${o("指挥官：{0}",r(Pe))}</option>`}).join("")}
        </select>`:"",Te=s==="commander"&&(ve==null?void 0:ve.providerId)==="hark"?u("提示：Hark 对多角色/指挥指令较敏感，偶发拒答；建议优先选 Muse / Cue / API 做指挥官，如遇拒答可点「新话题」或切换指挥官。"):s==="a2a_relay"&&n.members.some(J=>J.providerId==="hark")?u("提示：当前群含 Hark 成员，接力模式已自动跳过向 Hark 注入接力指令以避免拒答（Hark 仍可作为终点回复）。"):"",we=Te?`<div class="workflow-hark-hint">${r(Te)}</div>`:"",Se=`
    <div class="group-chat-header wx-mob-group-header">
      <div class="wx-mob-group-top-row">
        <div class="wx-mob-group-left">
          <button id="mobile-group-back-btn" class="ghost-icon-btn mobile-chat-back-btn" type="button" title="${o("返回消息列表")}">←</button>
          <h2 class="group-chat-title wx-mob-group-title">${r(n.name)}</h2>
          <span class="wx-group-count-txt">(${n.members.length})</span>
        </div>
        <div class="wx-mob-group-right">
          <button id="group-search-toggle-btn" class="wx-hdr-btn icon-only ${pa?"active":""}" type="button" title="${o("搜索群聊消息")}">${hn}</button>
          <button id="mobile-group-tools-toggle-btn" class="wx-hdr-btn icon-only ${ja?"active":""}" type="button" title="${o("群成员与工具")}">${zr}</button>
        </div>
      </div>
      ${ja?`
        <div class="wx-mob-group-tools-drawer">
          <div class="group-member-bar">
            ${Js(e,D).map(J=>`
                  <div class="member-category-group">
                    <span class="member-category-badge" title="${r(J.label)}" aria-label="${r(J.label)}">${Tr(e,J)}</span>
                    ${J.items.map(Y=>{const j=Y.isExternal?`data-open-ext-agent-id="${r(Y.key.uuid)}"`:`data-jump-provider="${r(Y.key.providerId)}" data-jump-uuid="${r(Y.key.uuid)}"`,H=Y.isExternal?u("点击编辑「{0}」直连配置",r(Y.alias)):Y.hasBinding?u("已绑定群专属会话 · 点击进入「{0}」({1}) 页面",r(Y.alias),r(J.label)):u("点击进入「{0}」({1}) 原生会话页",r(Y.alias),r(J.label));return`
                          <button
                            class="group-member-chip ${Y.isNeedsAuth?"warn":Y.isBusy?"busy":Y.loggedOut?"offline":Y.warm?"warm":""}"
                            ${j}
                            title="${H}"
                            type="button"
                          >
                            <span class="group-chip-dot"></span>
                            <span class="group-chip-name">${r(Y.alias)}</span>
                            ${Y.hasBinding?`<span class="group-chip-provider">${o("会话")}</span>`:""}
                          </button>
                        `}).join("")}
                  </div>
                `).join("")}
          </div>
          <div class="group-header-actions wx-mob-group-ops">
            ${Ai===n.id?`
                  <div class="new-topic-confirm">
                    <span class="new-topic-confirm-label">${o("开启新话题：")}</span>
                    <button id="group-new-topic-keep-btn" class="btn primary" type="button">${o("保留共享上下文")}</button>
                    <button id="group-new-topic-clean-btn" class="btn" type="button">${o("全部清空")}</button>
                    <button id="group-new-topic-cancel-btn" class="btn" type="button">${o("取消")}</button>
                  </div>
                `:`
                  <button id="group-new-topic-btn" class="btn" type="button">${o("新话题")}</button>
                  ${N?`<button id="group-pin-round-btn" class="btn knowledge-btn" type="button">${Bs}<span>${o("沉淀结论")}</span></button>`:""}
                  <button id="group-knowledge-btn" class="btn knowledge-btn" type="button">${o("知识库{0}",S>0?`<span class="count-badge">${S}</span>`:"")}</button>
                  <button id="group-edit-members-btn" class="btn" type="button">${o("编辑成员")}</button>
                  <button id="group-export-md-btn" class="btn" type="button" ${n.messages.length===0?"disabled":""}>${o("导出")}</button>
                  <button id="group-clear-msgs-btn" class="btn" type="button" ${n.messages.length===0?"disabled":""}>${o("清空")}</button>
                `}
          </div>
        </div>
      `:""}
    </div>
  `;return`
    <main class="group-chat-stage">
      ${F?Se:me}
      ${pa?`<div class="chat-search-bar">
              <input id="group-search-input" class="chat-search-input" placeholder="${o("搜索当前群聊消息内容或成员名称…")}" value="${r(Va)}" />
              ${_?`<span class="chat-search-count">${o("匹配 {0} / {1}",U.visible,U.total)}</span>`:""}
              <button id="group-search-clear-btn" class="mini-link-btn" type="button">${o("关闭")}</button>
            </div>`:""}
      <div class="group-messages" data-chat-scroll-key="group:${r(n.id)}">${R}</div>
      <div class="group-composer ${F?"":"wx-group-composer"}">
        <div id="group-live-status-slot">${Oi(e,n)}</div>
        ${F?`
        <div class="group-workflow-bar">
          <div class="workflow-mode-group">
            <span class="workflow-label">${o("模式")}</span>
            <button class="workflow-mode-btn ${s==="parallel"?"active":""}" data-workflow-mode="parallel" type="button">${o("并行")}</button>
            <button class="workflow-mode-btn ${s==="review"?"active":""}" data-workflow-mode="review" type="button">${o("评审流")}</button>
            <button class="workflow-mode-btn ${s==="a2a_relay"?"active":""}" data-workflow-mode="a2a_relay" type="button">${o("A2A接力")}</button>
            <button class="workflow-mode-btn ${s==="commander"?"active":""}" data-workflow-mode="commander" type="button">${o("指挥官")}</button>
          </div>
          ${pe}
          ${s==="a2a_relay"||s==="commander"?`
            <div class="workflow-hops-group">
              <span class="workflow-label">${o(s==="commander"?"轮次上限":"接力上限")}</span>
              <button class="workflow-hop-btn ${l===2?"active":""}" data-relay-hops="2" type="button">${o(s==="commander"?"2轮":"2跳")}</button>
              <button class="workflow-hop-btn ${l===5?"active":""}" data-relay-hops="5" type="button">${o(s==="commander"?"5轮":"5跳")}</button>
              <button class="workflow-hop-btn ${l===8?"active":""}" data-relay-hops="8" type="button">${o(s==="commander"?"8轮":"8跳")}</button>
              <input id="group-max-hops-input" class="group-hops-input" type="number" min="1" max="15" value="${l}" aria-label="${o("接力上限")}" />
            </div>
          `:""}
          ${s==="a2a_relay"?`<button class="workflow-mode-btn ${c?"active":""}" data-toggle-relay-return="1" type="button">${o("允许退回")}</button>`:""}
          <span class="wx-toolbar-stop-wrap">${Hi(n)}</span>
          ${I}
          <button class="workflow-mode-btn ${k?"active":""}" data-toggle-cross-ctx="1" type="button" title="${o("开启后成员可互看未读回复；盲测对比时可关闭")}">${o("成员互看")}</button>
        </div>
        ${we}
        <div class="group-target-chips grouped">
          <button class="group-target-chip ${w.length===0&&L.length===0?"active":""}" data-group-target="all" type="button">${o("全体成员")}</button>
          ${C.map(J=>{const Y=J.items.length>0&&J.items.every(ge=>w.some(ke=>Ye(ke,ge.key))),j=L.includes(J.id),H=J.items.length>=2?`<button
                      class="group-target-chip target-auto-chip ${j?"active":""}"
                      data-group-target-auto="${r(J.id)}"
                      title="${o("{0} 按剩余额度自动轮换选号（与该类具体 @ 互斥）",r(J.label))}"
                      type="button"
                    >${o("自动")}</button>`:"";return`
                <div class="target-category-group">
                  <button
                    class="target-category-badge ${Y||j?"active":""}"
                    data-group-target-cat="${r(J.id)}"
                    title="${o("{0} · 点击全选或取消该类全部成员",r(J.label))}"
                    aria-label="${r(J.label)}"
                    type="button"
                  >${Tr(e,J)}</button>
                  <div class="target-category-items">
                    ${H}
                    ${J.items.map(ge=>{const ke=w.findIndex(Ve=>Ye(Ve,ge.key)),Pe=ke>=0,Ne=s==="review"&&Pe?`${ke+1}·`:"";return`
                          <button
                            class="group-target-chip ${Pe?"active":""}"
                            data-group-target-provider="${r(ge.key.providerId)}"
                            data-group-target-uuid="${r(ge.key.uuid)}"
                            type="button"
                          >${Ne}@${r(ge.alias)}</button>
                        `}).join("")}
                  </div>
                </div>
              `}).join("")}
        </div>
        <div id="group-target-hint" class="group-composer-hint">${r(p)}</div>
        `:`
          <div class="wx-composer-toolbar">
            <div class="wx-toolbar-left">
              <div class="workflow-mode-group compact">
                <button class="workflow-mode-btn ${s==="parallel"?"active":""}" data-workflow-mode="parallel" type="button">${o("并行")}</button>
                <button class="workflow-mode-btn ${s==="review"?"active":""}" data-workflow-mode="review" type="button">${o("评审")}</button>
                <button class="workflow-mode-btn ${s==="a2a_relay"?"active":""}" data-workflow-mode="a2a_relay" type="button">${o("接力")}</button>
                <button class="workflow-mode-btn ${s==="commander"?"active":""}" data-workflow-mode="commander" type="button">${o("指挥官")}</button>
              </div>
              ${pe}
              ${s==="a2a_relay"||s==="commander"?`<div class="workflow-hops-group compact">
                      <button class="workflow-hop-btn ${l===2?"active":""}" data-relay-hops="2" type="button">${o(s==="commander"?"2轮":"2跳")}</button>
                      <button class="workflow-hop-btn ${l===5?"active":""}" data-relay-hops="5" type="button">${o(s==="commander"?"5轮":"5跳")}</button>
                      <button class="workflow-hop-btn ${l===8?"active":""}" data-relay-hops="8" type="button">${o(s==="commander"?"8轮":"8跳")}</button>
                      <input id="group-max-hops-input" class="group-hops-input" type="number" min="1" max="15" value="${l}" title="${o("自定义上限 (1~15)")}" aria-label="${o("接力上限")}" />
                    </div>`:""}
              ${s==="a2a_relay"?`<button class="wx-toolbar-chip ${c?"active":""}" data-toggle-relay-return="1" type="button" title="${o("允许下游 @ 前序成员退回修改")}">${o("允许退回")}</button>`:""}
              <span class="wx-toolbar-stop-wrap">${Hi(n)}</span>
              ${I}
              <button id="wx-group-target-popover-btn" class="wx-toolbar-chip ${w.length>0||T.length>0||Si?"active":""}" type="button" title="${o("指定接收成员（输入 @ 也可快捷点名）")}">@ ${r(ae)}</button>
              <button class="wx-toolbar-chip ${k?"active":""}" data-toggle-cross-ctx="1" type="button" title="${o("开启后成员可互看未读回复；盲测对比时可关闭")}">${o("成员互看")}</button>
            </div>
            <div class="wx-toolbar-right">
              ${Ai===n.id?`<div class="new-topic-confirm compact">
                      <button id="group-new-topic-keep-btn" class="btn primary" type="button">${o("保留上下文")}</button>
                      <button id="group-new-topic-clean-btn" class="btn" type="button">${o("全清空")}</button>
                      <button id="group-new-topic-cancel-btn" class="btn" type="button">${o("取消")}</button>
                    </div>`:`${Mt()?`<button id="group-open-tasks-drawer-btn" class="wx-toolbar-chip ${Vn?"active":""}" type="button" title="${o("查看任务卡、交付物与接力进度")}">${o("任务卡")}${$>0?` (${$})`:""}</button>`:""}
                     <button id="group-new-topic-btn" class="wx-toolbar-chip" type="button" title="${o("清空记录并让网页成员新开对话")}">${o("新话题")}</button>
                     ${N?`<button id="group-pin-round-btn" class="wx-toolbar-chip" type="button" title="${o("沉淀最近一轮结论至共享上下文")}">${Bs}<span>${o("沉淀结论")}</span></button>`:""}`}
            </div>
          </div>
          ${we}
          ${Si?`<div class="wx-target-popover">
                  <div class="wx-target-popover-head">
                    <span>${r(p)}</span>
                    <button id="wx-target-popover-close" class="wx-drawer-close" type="button">×</button>
                  </div>
                  <div class="group-target-chips grouped">
                    <button class="group-target-chip ${w.length===0&&L.length===0?"active":""}" data-group-target="all" type="button">${o("全体成员")}</button>
                    ${ne}
                  </div>
                </div>`:""}
          `}
        <div class="group-input-wrap">
          <div id="group-mention-menu" class="group-mention-menu" hidden></div>
          <div id="group-slash-menu" class="group-mention-menu slash-menu" hidden></div>
          <input id="group-file-input" type="file" multiple hidden />
          <div class="group-input-row">
            <button id="group-attach-btn" class="btn direct-attach-btn" type="button" title="${o(le(e.platform)?"附加图片或文件（单次最多 6 个，单文件 ≤ 50MB）":"附加图片或文件（≤ 50MB 直接上传，> 50MB 自动按本地路径引用；最多 6 个）")}" ${zt?"disabled":""}>+</button>
            <button id="group-template-btn" class="btn direct-attach-btn" type="button" title="${o("Prompt 快捷指令模板（输入 / 呼出）")}">${Ml}</button>
            <button id="group-note-btn" class="btn direct-attach-btn" type="button" title="${o("从笔记本引用内容")}">${_i}</button>
            <div class="composer-input-box">
              ${h?`<div class="group-quote-bar">
                      <span class="group-quote-bar-text">${o("引用")} <strong>${r(h.role==="user"?u("我"):Ma(e,h))}</strong>：${r(h.content.replace(/\s+/g," ").trim().slice(0,120))}</span>
                      <button id="group-quote-clear-btn" class="group-quote-clear" type="button" title="${o("取消引用")}" aria-label="${o("取消引用")}">×</button>
                    </div>`:""}
              ${Yf(va[n.id]??[],"data-remove-group-attach-idx")}
              <textarea
                id="group-chat-input"
                class="group-chat-input"
                rows="1"
                placeholder="${le(e.platform)?u("输入消息，@ 点名…"):u("输入消息，输入 @ 可点名成员，输入 / 可调出提示词模板（Enter 发送，Shift+Enter 换行）")}"
              >${r(E)}</textarea>
            </div>
            <button id="group-send-btn" class="btn primary group-send-btn" type="button" ${zt?"disabled":""}>${u(zt?"发送中…":"发送")}</button>
          </div>
        </div>
      </div>
    </main>
  `}function M(){var y;const e=document.querySelector("#app");if(!e||!b)return;document.documentElement.dataset.platform=b.platform;const n=a.kind!=="none"&&a.kind===Yb;Qn(n);const s=document.activeElement,l=new Set(["modal-alias-input","modal-proxy-input","modal-timezone-input","modal-shortcut-input","modal-diag-summary-input","modal-max-warm-input","modal-idle-reclaim-input","modal-sync-interval-input","modal-bridge-port-input","modal-bridge-steps-input","modal-im-name-input","modal-im-whitelist-input","modal-im-wx-url-input","modal-im-qq-appid-input","modal-im-qq-secret-input","modal-group-name-input","modal-group-context-input","modal-skill-name-input","modal-skill-desc-input","modal-skill-content-input","modal-tpl-name-input","modal-tpl-desc-input","drawer-task-title-input","drawer-task-step-input","drawer-task-deliv-input","modal-adapters-json-input","note-title-input","note-tags-input","note-content-input","note-picker-search-input","notes-mobile-search-input","ext-agent-name-input","ext-agent-url-input","ext-agent-key-input","ext-agent-model-input","ext-agent-cmd-input","ext-agent-args-input","ext-agent-workdir-input","group-chat-input","group-search-input","cue-direct-input","direct-search-input","cue-token-input","gemini-cookie-input","mobile-messages-search","mobile-contact-search","desktop-search-input","fp-split-list-search","custom-site-name","custom-site-short","custom-site-url","custom-site-hosts","tpl-shortcut-input","tpl-title-input","tpl-content-input","pool-name-input","pool-proxies-input","pool-timezone-input","pool-sub-url-input","pool-sub-filter-input","cmd-palette-input","account-username-input","account-password-input","account-password-confirm-input","account-invite-input","account-server-url-input","account-pro-code-input","brain-name-input","brain-url-input","brain-key-input","brain-model-input","cu-max-steps-input","cu-blocklist-input","mcp-local-port","mcp-srv-name","mcp-srv-cmd","mcp-srv-args","mcp-srv-url","mcp-srv-token","gw-port-input","gw-pool-name-input","gw-pool-alias-input","sync-relay-url","sync-lan-share-pass","sync-lan-pull-addr","sync-lan-pull-pass","sync-cloud-cfg-input","sync-webdav-url","sync-webdav-user","sync-webdav-pass","sync-webdav-filename","sync-webdav-sync-pass","sync-sh-pass","sync-sh-invite","sync-sh-e2ee-pass","sync-file-export-pass","sync-file-import-json","sync-file-import-pass",...v$()]),c=(s instanceof HTMLInputElement||s instanceof HTMLTextAreaElement)&&(l.has(s.id)||s.id.startsWith("group-approval-input-"))?{id:s.id,start:s.selectionStart,end:s.selectionEnd,direction:s.selectionDirection}:null,v=Lw(b),m=le(b.platform),f=qe==="groups",$=b.groupChats.some(Vi),I=Il(),k=!!((y=he.result)!=null&&y.hasUpdate),E=m&&f&&!jt&&!!(b.activeGroupId&&b.groupChats.some(h=>h.id===b.activeGroupId));if(m)if(Xb(b),E)e.innerHTML=`
        <div class="mobile-shell wx-mobile">
          <div class="lg-blobs lg-blobs-mobile" aria-hidden="true">
            <div class="lg-blob lg-blob-1"></div>
            <div class="lg-blob lg-blob-2"></div>
            <div class="lg-blob lg-blob-3"></div>
          </div>
          ${Ay(b)}
          ${Mr(b)}
          ${_r()}
          ${qr(b,v)}
          ${vr()}
          ${gr(b,un())}
          ${mr()}
        </div>
      `;else{const h=lt==="home"?qf(b,"mobile",w=>ot(w)):lt==="messages"?qw(b):lt==="broadcast"?_f(b,"mobile",w=>ot(w)):lt==="compare"?Bf(b,"mobile",w=>ot(w)):lt==="me"?Bw(b):_w(b);e.innerHTML=`
        <div class="mobile-shell mobile-im-shell wx-mobile">
          <div class="lg-blobs lg-blobs-mobile" aria-hidden="true">
            <div class="lg-blob lg-blob-1"></div>
            <div class="lg-blob lg-blob-2"></div>
            <div class="lg-blob lg-blob-3"></div>
          </div>
          <div class="mobile-im-body">${h}</div>
          <nav class="mobile-bottom-nav ph-five-tabs" data-lg-lens-axis="x" aria-label="${o("主导航")}">
            <button class="mobile-nav-item ${lt==="home"?"active":""}" data-mobile-tab="home" type="button">
              <span class="mobile-nav-icon">${jy}</span>
              <span class="mobile-nav-label">Home</span>
            </button>
            <button class="mobile-nav-item ${lt==="messages"||lt==="contacts"?"active":""}" data-mobile-tab="messages" type="button">
              <span class="mobile-nav-icon">${Df}${I>0?On(I,"wx-unread-badge mobile-nav-badge"):$?'<span class="warn-dot" aria-hidden="true"></span>':""}</span>
              <span class="mobile-nav-label">Accounts</span>
            </button>
            <button class="mobile-nav-item ${lt==="broadcast"?"active":""}" data-mobile-tab="broadcast" type="button">
              <span class="mobile-nav-icon">${ml}</span>
              <span class="mobile-nav-label">Broadcast</span>
            </button>
            <button class="mobile-nav-item ${lt==="compare"?"active":""}" data-mobile-tab="compare" type="button">
              <span class="mobile-nav-icon">${vl}</span>
              <span class="mobile-nav-label">Compare</span>
            </button>
            <button class="mobile-nav-item ${lt==="me"?"active":""}" data-mobile-tab="me" type="button">
              <span class="mobile-nav-icon">${Pl}${k?'<span class="update-dot" aria-hidden="true"></span>':""}</span>
              <span class="mobile-nav-label">More</span>
            </button>
          </nav>
          ${Mr(b)}
          ${_r()}
          ${qr(b,v)}
          ${vr()}
          ${gr(b,un())}
          ${mr()}
        </div>
      `}else{Xb(b);const h=ta(De),w=!!(h!=null&&h.fullWidthStage)||De==="hub"||De==="broadcast"||De==="compare",D=wn(),C=kn(),x=Go(),L=C&&x,T=D?Za():void 0,G=D&&(T!=null&&T.renderSplitStage)?it(b):null;e.innerHTML=`
      <div class="desktop-shell wx-desktop ${b.platform==="windows"?"is-windows":b.platform==="macos"?"is-macos":""}">
        <div class="lg-blobs" aria-hidden="true">
          <div class="lg-blob lg-blob-1"></div>
          <div class="lg-blob lg-blob-2"></div>
          <div class="lg-blob lg-blob-3"></div>
        </div>
        <div class="wx-top-edge-drag" data-wx-drag="1" aria-hidden="true"></div>
        ${vw(b)}
        <div class="wx-workspace-body">
          ${C?pw(b):""}
          ${C?`<div class="wx-seam-toggle-slot is-left">
                  ${w?"":`<button class="wx-seam-toggle-btn is-left ${ze.listVisible?"active":""}" data-toggle-desktop-pane="list" title="${ze.listVisible?o("收起左侧列表"):o("展开左侧列表")}" aria-label="${ze.listVisible?o("收起左侧列表"):o("展开左侧列表")}" aria-expanded="${ze.listVisible?"true":"false"}" type="button">
                           <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>
                         </button>`}
                </div>`:""}
          ${!w&&C?ww(b,v):""}
          ${C?xw(b,v,f):""}
          ${D&&x&&(T!=null&&T.renderSplitStage)&&G?(()=>{const{effectiveListVisible:Q,minPaneW:X,splitWidth:p}=Xn(),S=L?`
                      <div id="wx-split-resizer" class="wx-split-resizer" title="${o("拖动调整分屏宽度")}"></div>
                      <section class="wx-split-social-pane" style="width:${p}px;min-width:${X}px;flex:0 0 ${p}px;">
                        ${T.renderSplitStage(G)}
                      </section>
                      ${sf(T,G)}
                    `:`
                      <section class="wx-split-social-pane is-expanded" style="flex:1 1 0%;width:auto;min-width:0;">
                        ${T.renderSplitStage(G)}
                      </section>
                      ${sf(T,G)}
                    `,N=`<button id="fp-split-seam-list-toggle-btn" class="wx-seam-toggle-btn is-right ${Q?"active":""}" data-toggle-split-social-list="1" title="${o(Q?"收起社交账号列表":"展开社交账号列表")}" aria-label="${o(Q?"收起社交账号列表":"展开社交账号列表")}" aria-expanded="${Q?"true":"false"}" type="button">
                         <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18"/></svg>
                       </button>`;return`
                    ${S}
                    <div class="wx-seam-toggle-slot is-right">
                      ${N}
                    </div>
                    ${mw(b,T,G)}
                  `})():""}
        </div>
        ${Nw()}
        ${Mr(b)}
        ${_r()}
        ${qr(b,v)}
        ${vr()}
          ${gr(b,un())}
        ${mr()}
      </div>
    `,Io(!1),st(!1)}if(jw(b,v),le(b.platform))ro(document.querySelector(".mobile-bottom-nav"),"mobile-bottom-nav",{axis:"x",goo:!1,itemSelector:".mobile-nav-item",activeSelector:".mobile-nav-item.active",iconSelector:".mobile-nav-icon",onSelect:h=>h.click()}),ro(document.querySelector(".wx-chat-filter-bar.is-mobile"),"mobile-filter-pills",{axis:"x",goo:!1,magnify:!1,itemSelector:".wx-chat-filter-pill",activeSelector:".wx-chat-filter-pill.active",onSelect:h=>h.click()});else if(rn()||Uf(),ro(document.querySelector(".wx-left-rail .wx-rail-nav"),"rail-ai",{axis:"y",goo:!0,itemSelector:".wx-rail-btn",activeSelector:".wx-rail-btn.active",iconSelector:".wx-rail-icon",onSelect:h=>h.click()}),ro(document.querySelector(".wx-split-right-rail .wx-rail-nav"),"rail-social-split",{axis:"y",goo:!0,itemSelector:".wx-rail-btn",activeSelector:".wx-rail-btn.active",iconSelector:".wx-rail-icon",onSelect:h=>h.click()}),ro(document.querySelector(".glass-seg-pill[data-lg-lens='theme-seg']"),"theme-seg",{axis:"x",goo:!1,itemSelector:".glass-seg-btn",activeSelector:".glass-seg-btn.active",onSelect:h=>h.click()}),ro(document.querySelector(".settings-nav-col"),"settings-nav",{axis:"y",goo:!1,itemSelector:".settings-nav-item",activeSelector:".settings-nav-item.active",iconSelector:".settings-nav-dot",onSelect:h=>h.click()}),Ws&&a.kind!=="none"){const h=document.querySelector(".wx-desktop > .inline-modal .modal-card");c$(h,Ql)}if(h$(),c){const h=document.getElementById(c.id);if(h==null||h.focus({preventScroll:!0}),h&&(h instanceof HTMLTextAreaElement||h instanceof HTMLInputElement&&h.type!=="number"))try{h.setSelectionRange(c.start,c.end,c.direction??void 0)}catch{}}if(Tt(),Yb=a.kind,Ws=!1,Ia&&b&&!le(b.platform)&&a.kind==="none"){const h=Ia.indexOf(":"),w=h>0?Ia.slice(0,h):"",D=h>0?Ia.slice(h+1):"",C=Array.from(document.querySelectorAll("[data-quota-hover-provider][data-quota-hover-uuid]")).find(x=>x.dataset.quotaHoverProvider===w&&x.dataset.quotaHoverUuid===D);C?ey(C,!0):Ca()}else Ia&&Ca()}let cs=0;function Xs(){var s,l;const e=b==null?void 0:b.activeGroupId;if(!e)return;const n=b==null?void 0:b.groupChats.find(c=>c.id===e);(s=document.querySelector("#group-task-summary-toggle"))==null||s.addEventListener("click",()=>{if(al[e]=!al[e],b&&n){const c=document.querySelector("#group-live-status-slot");if(c){c.innerHTML=Oi(b,n),Xs();return}}B()}),(l=document.querySelector("#group-summary-open-drawer-btn"))==null||l.addEventListener("click",()=>{ys(!Vn)}),document.querySelectorAll("[data-summary-card-toggle-id]").forEach(c=>{c.addEventListener("click",async()=>{const v=c.dataset.summaryCardToggleId,m=c.dataset.summaryCardNextStatus;!v||!m||await de("plugin:pro|update_group_task_card_status",{groupId:e,cardId:v,status:m,owner:null})})}),document.querySelectorAll("#group-stop-relay-btn, [data-stop-group-relay]").forEach(c=>{c.addEventListener("click",async()=>{if(si!==e){if(si=e,b&&n){const v=document.querySelector("#group-live-status-slot");v&&(v.innerHTML=Oi(b,n));const m=document.querySelector(".wx-toolbar-stop-wrap");m&&(m.innerHTML=Hi(n)),Xs()}try{await de("stop_group_relay",{groupId:e})}finally{si===e&&(si=""),B()}}})})}function Fw(e,n){n.querySelectorAll("[data-open-ext-agent-id]").forEach(l=>{l.addEventListener("click",async()=>{if(a.kind!=="none")return;const c=l.dataset.openExtAgentId,v=(e.externalAgents??[]).find(m=>m.id===c);v&&await Ua(v)})}),n.querySelectorAll("[data-pin-msg-id]").forEach(l=>{l.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const c=l.dataset.pinMsgId,v=e.groupChats.find($=>$.id===e.activeGroupId),m=v==null?void 0:v.messages.find($=>$.id===c);if(!m||!m.content.trim())return;const f=m.role==="user"?u("[用户]"):`[${Ma(e,m)}]`;await de("append_group_shared_context",{groupId:e.activeGroupId,snippet:`${f}: ${m.content.trim()}`})})}),n.querySelectorAll("[data-retry-msg-id]").forEach(l=>{l.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const c=l.dataset.retryMsgId;c&&(delete Fa[c],await de("retry_group_message",{groupId:e.activeGroupId,msgId:c,resumeCommander:l.hasAttribute("data-continue-commander"),forceRetry:l.hasAttribute("data-force-retry")}))})});const s=async(l,c)=>{if(!e.activeGroupId||!l||!c||Co.has(l))return;Co.add(l);const v=n.querySelector(`[data-group-approval-input="${CSS.escape(l)}"]`),m=v?v.value:Fa[l];delete Fa[l],v&&(v.value="");const f=Bi;try{const $=await O("resolve_group_approval",{groupId:e.activeGroupId,msgId:l,decision:c,inputText:m??null});Bi===f&&(b=$),B()}catch($){vt(String($))}finally{Co.delete(l)}};n.querySelectorAll("[data-group-approval-input]").forEach(l=>{const c=l.dataset.groupApprovalInput??"";c&&(l.addEventListener("input",()=>{Fa[c]=l.value}),l.addEventListener("keydown",v=>{v.key==="Enter"&&!an(v)&&(v.preventDefault(),s(c,"submit"))}))}),n.querySelectorAll("[data-group-approve-msg-id]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.groupApproveMsgId??"",v=l.dataset.groupApproveDecision??"";!c||!v||s(c,v)})}),n.querySelectorAll("[data-media-preview-btn]").forEach(l=>{l.addEventListener("click",async()=>{if(a.kind!=="none")return;const c=l.dataset.mediaKind||"file",v=l.dataset.mediaUrl||"",m=l.dataset.mediaCache||null,f=l.dataset.mediaMime||null,$=l.dataset.mediaName||u("附件"),I=l.dataset.mediaPreviewText||null,k=l.dataset.mediaSize?Number(l.dataset.mediaSize):null,E=(f||"").toLowerCase().includes("pdf")||$.toLowerCase().endsWith(".pdf"),y=m?Ut.get(m):v?Ut.get(v):void 0,h={kind:"media-preview",mediaKind:c,url:v,localPath:m,mimeType:f,name:$,textPreview:I,sizeBytes:Number.isFinite(k)?k:null,loading:E?!y&&!!(m||v):!!m,loadedText:null,loadedBlobUrl:m?Kt.get(m)??null:null,pdfPages:(y==null?void 0:y.pages)??null,pdfPageCount:(y==null?void 0:y.pageCount)??null,error:null};if(await ue(h),m)try{const w=await er(m);if(E||(w.mimeType||"").toLowerCase().includes("pdf")){const C=await kl(m,w.dataBase64);a===h&&(h.loading=!1,h.loadedText=w.textContent??h.textPreview??null,h.pdfPages=C.pages,h.pdfPageCount=C.pageCount,h.mimeType||(h.mimeType=w.mimeType),M())}else{const C=await xl(m);a===h&&(h.loading=!1,h.loadedText=w.textContent??h.textPreview??null,h.loadedBlobUrl=C,h.mimeType||(h.mimeType=w.mimeType),M())}}catch(w){a===h&&(h.loading=!1,h.error=String(w),M())}else if(E&&v)try{const w=await zf(v);a===h&&(h.loading=!1,h.pdfPages=w.pages,h.pdfPageCount=w.pageCount,M())}catch(w){a===h&&(h.loading=!1,h.error=String(w),M())}})}),n.querySelectorAll("[data-media-save-cache]").forEach(l=>{l.addEventListener("click",async()=>{const c=l.dataset.mediaSaveCache,v=l.dataset.mediaSaveName||null;if(c)try{const m=await O("save_cached_media_to_downloads",{cacheFile:c,suggestedName:v});vt(u("已保存：{0}",m))}catch(m){vt(String(m))}})}),n.querySelectorAll("[data-sync-msg-id]").forEach(l=>{l.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId||Sa)return;const c=l.dataset.syncMsgId;if(!(!c||Gn.has(c))){Gn.add(c),B();try{await de("sync_group_message_reply",{groupId:e.activeGroupId,msgId:c})}finally{Gn.delete(c),B()}}})}),n.querySelectorAll("[data-resend-group-msg-id]").forEach(l=>{l.addEventListener("click",async()=>{const c=e.activeGroupId;if(!c||zt)return;const v=l.dataset.resendGroupMsgId,m=e.groupChats.find($=>$.id===c),f=m==null?void 0:m.messages.find($=>$.id===v);if(!(!m||!f)){zt=!0,Rt.add(`group:${c}`),M(),Tt();try{const $=await Vr(f.media);if(!f.content.trim()&&$.length===0)return;const I=(f.targets??[]).filter(E=>m.members.some(y=>Ye(y,E))),k=I.length>0&&I.length<m.members.length?I:null;await de("send_group_message",{groupId:c,content:f.content,targetMembers:k,autoChannels:null,attachments:$.length>0?$:void 0,replyToId:f.replyToId??null})}catch($){b&&(b.notice=String($))}finally{zt=!1,M(),Tt()}}})}),n.querySelectorAll("[data-quote-group-msg-id]").forEach(l=>{l.addEventListener("click",()=>{if(a.kind!=="none"||!e.activeGroupId)return;const c=l.dataset.quoteGroupMsgId??"";if(!c)return;Ga[e.activeGroupId]=c,B();const v=document.querySelector("#group-chat-input");v&&v.focus()})}),n.querySelectorAll("[data-copy-group-msg-id]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.copyGroupMsgId,v=e.activeGroupId?e.groupChats.find(f=>f.id===e.activeGroupId):void 0,m=v==null?void 0:v.messages.find(f=>f.id===c);m!=null&&m.content&&Et(m.content,null)})}),n.querySelectorAll("[data-save-note-group-id]").forEach(l=>{l.addEventListener("click",async()=>{var k;const c=l.dataset.saveNoteGroupId,v=e.activeGroupId?e.groupChats.find(E=>E.id===e.activeGroupId):void 0,m=v==null?void 0:v.messages.find(E=>E.id===c);if(!v||!((k=m==null?void 0:m.content)!=null&&k.trim()))return;const f=m.role==="user"?u("我"):Ma(e,m),$=m.content.trim().split(/\r?\n/)[0].replace(/^#+\s*/,"").slice(0,36);await de("upsert_note",{id:null,title:$||`${v.name} · ${f}`,content:m.content.trim(),tags:[v.name],pinned:!1,sourceLabel:`${v.name} · ${f}`})&&b&&(b.notice=u("已收藏到笔记本"),B())})}),n.querySelectorAll(".md-copy-code-btn").forEach(l=>{l.addEventListener("click",()=>{var v;const c=(v=l.closest(".md-code-block"))==null?void 0:v.querySelector("code");c!=null&&c.textContent&&Et(c.textContent,l)})}),n.querySelectorAll("[data-jump-provider]").forEach(l=>{l.addEventListener("click",async()=>{if(a.kind!=="none")return;const c=l.dataset.jumpProvider,v=l.dataset.jumpUuid;if(!c||!v)return;const m=c==="cue"?sr(v).baseUuid:v;qe="provider";const f=e.warmAccounts.some(I=>I.providerId===c&&I.uuid===m);if(await de("switch_account",{providerId:c,uuid:m},f?null:{providerId:c,uuid:m})&&le(e.platform)){const I=b==null?void 0:b.accounts.find(k=>k.providerId===c&&k.uuid===m);ot(I)&&await ue({kind:"cue-auth",providerId:c,uuid:m})}})}),n.querySelectorAll("[data-ai-note-open]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.aiNoteOpen;if(!c)return;const v=(e.notes??[]).find(m=>m.id===c);if(!v){b&&(b.notice=u("该笔记已被移除"),B());return}ue({kind:"note-editor",noteId:v.id,titleDraft:v.title,contentDraft:v.content,tagsDraft:(v.tags??[]).join(", "),pinnedDraft:v.pinned,sourceLabelDraft:v.sourceLabel??null,previewMode:!0})})}),n.querySelectorAll("[data-ai-note-approve], [data-ai-note-reject]").forEach(l=>{l.addEventListener("click",async()=>{const c=!!l.dataset.aiNoteApprove,v=l.dataset.aiNoteApprove||l.dataset.aiNoteReject,m=l.dataset.aiNoteScope,f=l.dataset.aiNoteTarget,$=l.dataset.aiNoteMsg;if(!(!v||!m||!f||!$))try{b=await O("resolve_ai_note_action",{scope:m,targetId:f,msgId:$,actionId:v,approve:c}),B()}catch(I){b&&(b.notice=String(I),B())}})}),n.querySelectorAll("[data-ai-note-undo]").forEach(l=>{l.addEventListener("click",async()=>{const c=l.dataset.aiNoteUndo,v=l.dataset.aiNoteScope,m=l.dataset.aiNoteTarget,f=l.dataset.aiNoteMsg;if(!(!c||!v||!m||!f))try{b=await O("undo_ai_note_action",{scope:v,targetId:m,msgId:f,actionId:c}),b.notice=u("已撤销 AI 笔记修改"),B()}catch($){b&&(b.notice=String($),B())}})})}function jw(e,n){var Pe,Ne,Ve,He,Re,ut,be,pt,mt,bt,ht,Ta,qa,na,oo,io,ed,td,ad,nd,od,id,sd,rd,ld,dd,cd,ud,pd,md,vd,gd,bd,fd,hd,yd,$d,wd,kd,xd,Sd,Id,Ad,Cd,Ed,Pd,Dd,Ld,Md,Td,qd,_d,Bd,Nd,Rd,Ud,Hd,Od,Gd,Wd,Fd,jd,Vd,Kd,zd,Qd,Zd,Jd,Yd,Xd,ec,tc,ac,nc,oc,ic,sc,rc,lc,dc,cc,uc,pc,mc,vc,gc,bc,fc,hc,yc,$c,wc,kc,xc,Sc,Ic,Ac,Cc,Ec,Pc,Dc,Lc,Mc,Tc,qc,_c,Bc,Nc,Rc,Uc,Hc,Oc,Gc,Wc,Fc,jc,Vc,Kc,zc,Qc,Zc,Jc,Yc,Xc,eu,tu,au,nu,ou,iu,su,ru,lu,du,cu,uu,pu,mu,vu,gu,bu,fu,hu,yu,$u,wu,ku,xu,Su,Iu,Au,Cu,Eu,Pu,Du,Lu,Mu,Tu,qu,_u,Bu,Nu,Ru,Uu,Hu,Ou,Gu,Wu,Fu,ju,Vu,Ku,zu,Qu,Zu,Ju,Yu,Xu,ep,tp,ap,np,op,ip,sp,rp,lp,dp,cp,up,pp,mp,vp,gp,bp,fp,hp,yp,$p,wp,kp,xp,Sp,Ip,Ap,Cp,Ep,Pp,Dp,Lp,Mp,Tp,qp,_p,Bp,Np,Rp,Up,Hp,Op,Gp,Wp,Fp,jp,Vp,Kp,zp,Qp,Zp,Jp,Yp,Xp,em,tm,am,nm,om,im,sm,rm,lm,dm,cm,um,pm,mm,vm,gm,bm,fm,hm,ym,$m,wm,km,xm,Sm,Im,Am,Cm,Em,Pm,Dm,Lm,Mm,Tm,qm,_m,Bm,Nm,Rm,Um,Hm,Om,Gm,Wm,Fm,jm,Vm,Km,zm,Qm,Zm,Jm,Ym,Xm,ev,tv,av,nv,ov,iv,sv,rv,lv,dv,cv,uv,pv,mv,vv,gv,bv,fv,hv,yv,$v,wv,kv,xv,Sv,Iv,Av,Cv,Ev,Pv,Dv,Lv,Mv,Tv,qv,_v,Bv,Nv,Rv,Uv,Hv,Ov,Gv,Wv,Fv,jv,Vv,Kv,zv,Qv,Zv,Jv,Yv,Xv,eg,tg,ag,ng,og,ig,sg,rg,lg,dg,cg,ug,pg,mg,vg,gg,bg,fg,hg,yg,$g,wg,kg,xg,Sg,Ig,Ag,Cg,Eg,Pg,Dg,Lg,Mg,Tg,qg,_g,Bg,Ng,Rg,Ug,Hg,Og,Gg,Wg,Fg,jg,Vg,Kg,zg,Qg,Zg,Jg,Yg,Xg,eb,tb,ab,nb,ob,ib,sb,rb,lb,db,cb,ub,pb,mb,vb,gb,bb,fb,hb,yb,$b,wb,kb,xb,Sb,Ib,Ab,Cb;e$(e,{rerender:()=>B(),showToast:t=>{b&&(b.notice=t,B())},openAccount:async(t,i)=>{le(e.platform)||wt("chats"),qe="provider",At(dt(t,i));const d=await de("switch_account",{providerId:t,uuid:i});if(nt(),d&&le(e.platform)){const g=b==null?void 0:b.accounts.find(A=>A.providerId===t&&A.uuid===i);ot(g)&&await ue({kind:"cue-auth",providerId:t,uuid:i})}},quickLaunchPreset:async t=>{const i=b??e,d=i.providers.find(g=>g.enabled&&(g.id===t.id||Zn(g)===t.id));if(d){const g=i.accounts.find(A=>A.providerId===d.id);if(g){le(i.platform)||wt("chats"),qe="provider",At(dt(d.id,g.uuid)),await de("switch_account",{providerId:d.id,uuid:g.uuid}),nt();return}await ue({kind:"add",providerId:d.id,draft:"",proxyDraft:"",proxyViaRelayDraft:!1,proxyPoolIdDraft:"",proxyPoolNodeIdDraft:"",timezoneDraft:"",cookieDraft:""});return}try{const g=t.allowedHosts.split(/[\s,]+/).map(P=>P.trim()).filter(Boolean);b=await O("add_custom_provider",{name:t.name,shortName:t.shortName,entryUrl:t.entryUrl,allowedHosts:g}),Xe(b);const A=b.providers.find(P=>Zn(P)===t.id||P.name===t.name);A?await ue({kind:"add",providerId:A.id,draft:"",proxyDraft:"",proxyViaRelayDraft:!1,proxyPoolIdDraft:"",proxyPoolNodeIdDraft:"",timezoneDraft:"",cookieDraft:""}):B()}catch(g){b&&(b.notice=String(g),B())}},openAddAccountModal:()=>{ue({kind:"add",providerId:n.id,draft:"",proxyDraft:"",proxyViaRelayDraft:!1,proxyPoolIdDraft:"",proxyPoolNodeIdDraft:"",timezoneDraft:"",cookieDraft:""})},openCustomSiteModal:()=>{ue({kind:"custom-provider",nameDraft:"",shortNameDraft:"",entryUrlDraft:"",allowedHostsDraft:""})},openPromptTemplatesModal:()=>{ue({kind:"prompt-templates",editingId:null,shortcutDraft:"",titleDraft:"",contentDraft:""})},openAppearanceModal:()=>{S("appearance")},openTab:t=>{le(e.platform)?lt=t==="home"?"home":t==="accounts"?"messages":t==="broadcast"?"broadcast":t==="compare"?"compare":"me":(wt(t==="home"?"hub":t==="accounts"?"chats":t==="broadcast"?"broadcast":t==="compare"?"compare":"contacts"),nt()),B()},isNativeAccount:t=>ot(t),sendNativeDirectPrompt:async(t,i,d)=>{var P;b=await O("send_direct_message",{providerId:t,uuid:i,content:d});const g=(b.cueDirectChats??[]).find(q=>(q.providerId??"cue")===t&&q.accountUuid===i),A=(g==null?void 0:g.messages)??[];for(let q=A.length-1;q>=0;q-=1)if(A[q].role!=="user"&&((P=A[q].content)!=null&&P.trim()))return A[q].content.trim();return""},saveNote:async(t,i)=>{await de("upsert_note",{id:null,title:t,content:i,tags:["Compare"],pinned:!1,sourceLabel:"Zenari Compare"})},onLockStateChange:()=>{nt()},reloginAccount:async(t,i)=>{le(e.platform)||wt("chats"),qe="provider",At(dt(t,i)),await de("switch_account",{providerId:t,uuid:i}),await de("reload_account",{providerId:t,uuid:i}),nt(),b&&(b.notice="Session refreshed — sign in if prompted",B())},openByokStudio:()=>{ei("byok"),nt(),B()},openGuideModal:()=>{ei("guide"),nt(),B()},openSecurityModal:()=>{ei("security"),nt(),B()},openBugModal:()=>{ei("bug"),nt(),B()}}),l$(e,{rerender:()=>B(),showToast:t=>{b&&(b.notice=t,B())},openExternalUrl:t=>{O("open_external_url",{url:t}).catch(()=>{window.open(t,"_blank","noopener,noreferrer")})},saveToNotebook:async(t,i)=>{await de("upsert_note",{id:null,title:t,content:i,tags:["API Studio"],pinned:!1,sourceLabel:"Zenari API Studio"})},openPrivacyLock:()=>{pl(),nt(),B()},openAddAccount:()=>{ue({kind:"add",providerId:n.id,draft:"",proxyDraft:"",proxyViaRelayDraft:!1,proxyPoolIdDraft:"",proxyPoolNodeIdDraft:"",timezoneDraft:"",cookieDraft:""})},syncOverlay:()=>{nt()}});const s=async()=>{var A,P,q,W,K,re;if(a.kind!=="none")return;const t=b==null?void 0:b.cloudAccount,i=!!(t!=null&&t.loggedIn),d=((A=t==null?void 0:t.serverUrl)==null?void 0:A.trim())||((P=b==null?void 0:b.officialServerUrl)==null?void 0:P.trim())||((q=b==null?void 0:b.settings.webdav)==null?void 0:q.provider)==="self_hosted"&&((W=b.settings.webdav.url)==null?void 0:W.trim())||"",g={kind:"account",authTab:"login",username:(t==null?void 0:t.username)||"",password:"",confirmPassword:"",inviteCode:"",serverUrl:d,showAdvancedServer:!((K=b==null?void 0:b.officialServerUrl)!=null&&K.trim())&&!!d,proCode:"",busy:!1,proBusy:!1,devicesBusy:i,revokingDeviceId:null,devices:null,maxDevices:(t==null?void 0:t.maxDevices)||0};if(await ue(g),i){const te=St;if(await Dn(!0),te!==St)return;try{const Z=await O("account_list_devices"),xe=await O("get_manager_state");if(te!==St||!((re=xe.cloudAccount)!=null&&re.loggedIn))return;b=xe,a===g&&(g.devices=Z.devices,g.maxDevices=Z.maxDevices,g.devicesBusy=!1,M())}catch(Z){if(te!==St)return;a===g&&(g.devicesBusy=!1,g.error=String(Z),M())}}else{const te=St,Z=JSON.stringify(We??null);Dn(!1).then(xe=>{te!==St||a!==g||JSON.stringify(xe??null)!==Z&&M()})}},l=async()=>{var W,K,re,te,Z,xe,_e,$e,Ae,V,se,Ee,Ce,je,Oe,ce,Ke,Be,Le;if(a.kind!=="none")return;es("modal.sync");let t="";try{t=localStorage.getItem("maam_sync_relay_url")||""}catch{}const i=e.settings.webdav,d=nf(!!(i!=null&&i.autoIncludeProxy)),g=of(!!(i!=null&&i.autoIncludeFullConfig)),A=jb(e)?"official":af(i==null?void 0:i.provider),P=A==="webdav"?"webdav":"self_hosted",q=!!((i==null?void 0:i.provider)==="self_hosted"&&((W=i.url)!=null&&W.trim()||(K=i.authToken)!=null&&K.trim())||i!=null&&i.autoSyncEnabled);await ue({kind:"sync",tab:q?"webdav":"lan",includeProxy:g?!0:d,includeFullConfig:g,selectedAccountKeys:e.accounts.map(et=>`${et.providerId}:${et.uuid}`),accountPickerExpanded:!1,relayEnabled:!1,relayUrlDraft:t||(b==null?void 0:b.officialRelayUrl)||"",lanSharePassDraft:"",lanShareInfo:null,lanPullAddrDraft:"",lanPullPassDraft:"",cloudMode:A,cloudProvider:P,webdavUrlDraft:A==="official"&&((re=e.cloudAccount)!=null&&re.loggedIn)?e.cloudAccount.serverUrl:((te=e.settings.webdav)==null?void 0:te.url)||e.officialServerUrl||"",webdavUserDraft:A==="official"&&((Z=e.cloudAccount)!=null&&Z.loggedIn)?e.cloudAccount.username:((xe=e.settings.webdav)==null?void 0:xe.username)??"",webdavPassDraft:((_e=e.settings.webdav)==null?void 0:_e.password)??"",webdavFilenameDraft:(($e=e.settings.webdav)==null?void 0:$e.filename)||"maam-sync.maam",cloudAuthHeaderDraft:((Ae=e.settings.webdav)==null?void 0:Ae.authHeaderName)??"",cloudAuthTokenDraft:((V=e.settings.webdav)==null?void 0:V.authToken)??"",cloudGistIdDraft:((se=e.settings.webdav)==null?void 0:se.gistId)??"",cloudSlotIdDraft:((Ee=e.settings.webdav)==null?void 0:Ee.slotId)||"default",webdavSyncPassDraft:((Ce=e.settings.webdav)==null?void 0:Ce.syncPassphrase)??"",webdavAutoEnabled:!!((je=e.settings.webdav)!=null&&je.autoSyncEnabled),webdavAutoPullStartup:((Oe=e.settings.webdav)==null?void 0:Oe.autoPullOnStartup)??!0,cloudAutoPushOnAuth:((ce=e.settings.webdav)==null?void 0:ce.autoPushOnAuth)??!0,cloudAutoPullOnResume:((Ke=e.settings.webdav)==null?void 0:Ke.autoPullOnResume)??!0,webdavAutoIntervalMins:((Be=e.settings.webdav)==null?void 0:Be.autoPushIntervalMins)??15,webdavAutoIncludeProxy:g?!0:d,webdavAutoIncludeFullConfig:g,selfHostedAuthMode:"login",selfHostedPassDraft:"",selfHostedInviteDraft:"",selfHostedRealtimeEnabled:((Le=e.settings.webdav)==null?void 0:Le.syncRealtimeEnabled)??!0,selfHostedDevicesOpen:!1,selfHostedDevices:null,cloudConfigQr:null,cloudConfigImportDraft:"",webdavHint:void 0,fileExportPassDraft:"",fileExportResult:null,fileImportJsonDraft:"",fileImportPassDraft:"",importSummary:null})},c=async t=>{Ti(t,e)||await ue({kind:"add",providerId:t,draft:"",proxyDraft:"",proxyViaRelayDraft:!1,proxyPoolIdDraft:"",proxyPoolNodeIdDraft:"",timezoneDraft:"",cookieDraft:""})},v=async(t,i)=>{var P,q;if(a.kind!=="none"||e.conflicts.length>0)return;if(At(dt(t,i)),Cr(t==="api"||t==="cli"?`ext:${i}`:`acc:${t}:${i}`),$t=!1,qe==="provider"&&!e.activeGroupId&&((P=e.activeAccount)==null?void 0:P.providerId)===t&&((q=e.activeAccount)==null?void 0:q.uuid)===i&&!le(e.platform)){B();return}const d=e.accounts.find(W=>W.providerId===t&&W.uuid===i),g=e.warmAccounts.some(W=>W.providerId===t&&W.uuid===i);if(ot(d)&&(Me=""),await de("switch_account",{providerId:t,uuid:i},g||ot(d)?null:{providerId:t,uuid:i})&&le(e.platform)){const W=b==null?void 0:b.accounts.find(K=>K.providerId===t&&K.uuid===i);ot(W)&&await ue({kind:"cue-auth",providerId:t,uuid:i})}},m=async t=>{const i=t.kind==="openai_api"?"api":"cli";At(dt(i,t.id)),$t=!1,Me="",qe="provider",await de("switch_account",{providerId:i,uuid:t.id},null)&&await ue({kind:"cue-auth",providerId:i,uuid:t.id})};document.querySelectorAll("[data-mobile-tab]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.mobileTab;!i||lt===i||(lt=i,sa=!1,ja=!1,jt=!0,M())})}),document.querySelectorAll("[data-toggle-qq-group]").forEach(t=>{t.addEventListener("click",i=>{var g;if((g=i.target)!=null&&g.closest(".reorder-stack"))return;const d=t.dataset.toggleQqGroup;d&&(jn.has(d)?jn.delete(d):jn.add(d),dw(),B())})}),(Pe=document.querySelector("#mobile-quick-menu-btn"))==null||Pe.addEventListener("click",t=>{t.stopPropagation(),sa=!sa,B()}),(Ne=document.querySelector("#mobile-quick-backdrop"))==null||Ne.addEventListener("click",()=>{sa=!1,B()}),document.querySelectorAll("[data-quick-add-provider]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.quickAddProvider;sa=!1,d&&await c(d)})}),document.querySelectorAll("[data-quick-action]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.quickAction;sa=!1,d==="create-group"?await ls(e):d==="external"?await Ua():d==="sync"&&await l()})});const f=document.querySelector("#mobile-messages-search");f==null||f.addEventListener("input",()=>{Aa=f.value,B()}),(Ve=document.querySelector("#mobile-messages-search-clear"))==null||Ve.addEventListener("click",()=>{Aa="",B()});const $=document.querySelector("#mobile-contact-search");$==null||$.addEventListener("input",()=>{Wn=$.value,B()}),(He=document.querySelector("#mobile-contact-search-clear"))==null||He.addEventListener("click",()=>{Wn="",B()}),(Re=document.querySelector("#mobile-goto-contacts-btn"))==null||Re.addEventListener("click",()=>{lt="contacts",M()}),document.querySelectorAll("[data-mobile-ext-chat-id]").forEach(t=>{t.addEventListener("click",async i=>{var A;if((A=i.target)!=null&&A.closest(".mob-drag-handle, [data-desktop-pin-id]")||Date.now()<cs||a.kind!=="none")return;const d=t.dataset.mobileExtChatId,g=Rn(e,d);g&&await m(g)})}),document.querySelectorAll("[data-desktop-tab]").forEach(t=>{t.addEventListener("click",()=>{var g;const i=t.dataset.desktopTab;if(!i)return;es(`tab.${i}`),wt(i),ca=0,yt=!1;const d=ta(i);d&&b&&((g=d.onSelect)==null||g.call(d,it(b))),gt="",nt(),B(),st(!0)})}),document.querySelectorAll("[data-split-view-mode]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.splitViewMode;(i==="both"||i==="left"||i==="right")&&mo(i)})}),document.querySelectorAll("[data-collapse-split-side]").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation();const d=t.dataset.collapseSplitSide;d==="left"?mo("right"):d==="right"&&mo("left")})}),document.querySelectorAll("[data-expand-split-side]").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation(),mo("both")})}),document.querySelectorAll("#desktop-close-split-social-btn, [data-close-split-social='1']").forEach(t=>{t.addEventListener("click",()=>{mo("left")})}),document.querySelectorAll("[data-toggle-split-social-list='1']").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation(),Hs=!Hs,Do(),gt="",B(),st(!0)})}),(ut=document.querySelector("#fp-split-list-search"))==null||ut.addEventListener("input",t=>{ki=t.currentTarget.value,B()}),(be=document.querySelector("#fp-split-list-search-clear"))==null||be.addEventListener("click",()=>{ki="",B()}),(pt=document.querySelector("#fp-split-list-plus-btn"))==null||pt.addEventListener("click",()=>{const t=Za();t&&b&&t.onPlusClick(it(b))}),(mt=document.querySelector("#fp-split-rail-expand-btn"))==null||mt.addEventListener("click",()=>{!b||le(b.platform)||mo(ft==="right"?"both":"right")});const I=document.querySelector("#wx-split-resizer");I&&I.addEventListener("pointerdown",t=>{if(t.button!==0||a.kind!=="none")return;t.preventDefault(),t.stopPropagation();const i=document.querySelector(".wx-split-social-pane");if(!i)return;const d=t.pointerId;try{I.setPointerCapture(d)}catch{}const g=t.clientX,A=i.getBoundingClientRect().width,P=A>0?A:Xn().splitWidth;document.body.classList.add("wx-split-dragging");let q=!1;const W=re=>{const te=g-re.clientX,{maxAllowed:Z,minPaneW:xe}=Xn();Po=Math.max(xe,Math.min(Z,Math.round(P+te))),i.style.width=`${Po}px`,i.style.minWidth=`${xe}px`,i.style.flex=`0 0 ${Po}px`,gt="",st(!1)},K=()=>{if(!q){q=!0,I.removeEventListener("pointermove",W),I.removeEventListener("pointerup",K),I.removeEventListener("pointercancel",K),window.removeEventListener("blur",K);try{I.hasPointerCapture(d)&&I.releasePointerCapture(d)}catch{}document.body.classList.remove("wx-split-dragging"),Do(),gt="",st(!0)}};I.addEventListener("pointermove",W),I.addEventListener("pointerup",K),I.addEventListener("pointercancel",K),window.addEventListener("blur",K)}),document.querySelectorAll("[data-dock-domain]").forEach(t=>{t.addEventListener("click",()=>{var d;const i=t.dataset.dockDomain;if(i){if(yt=!1,ca=0,i==="ai")ta(De)&&wt("chats");else{wt(i);const g=ta(i);g&&b&&((d=g.onSelect)==null||d.call(g,it(b)))}gt="",nt(),B(),st(!0)}})}),document.querySelectorAll("[data-toggle-social-rail-dock]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.toggleSocialRailDock;(i==="split"||i==="rail")&&zb(i)})}),(bt=document.querySelector("#glass-cmd-palette-btn"))==null||bt.addEventListener("click",()=>{ue({kind:"command-palette",query:""}).then(()=>{var t;(t=document.querySelector("#cmd-palette-input"))==null||t.focus()})}),document.querySelectorAll("[data-chat-filter]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.chatFilter;if(!i||Ti(i,b))return;const d=!!(b&&!le(b.platform)),g=d&&!kn(),A=d&&!ze.listVisible,P=d&&De!=="chats",q=b,K=(()=>{var _e;if(!d||!q||i==="all")return null;if(i==="group"){const $e=q.groupChats.some(V=>V.id===q.activeGroupId);if(qe==="groups"&&$e)return null;const Ae=q.groupChats[0];return Ae?{kind:"group",groupId:Ae.id}:null}if(i==="external"){if(qe==="provider"&&q.activeAccount&&bn(q.activeAccount.providerId))return null;const $e=(q.externalAgents??[])[0];return $e?{kind:"account",providerId:$e.kind==="openai_api"?"api":"cli",uuid:$e.id,warm:!0}:null}if(qe==="provider"&&((_e=q.activeAccount)==null?void 0:_e.providerId)===i&&q.activeAccount)return null;const te=q.accounts.filter($e=>$e.providerId===i),Z=te.find($e=>$e.authState==="authenticated")??te[0];if(!Z)return null;const xe=q.warmAccounts.some($e=>$e.providerId===Z.providerId&&$e.uuid===Z.uuid);return{kind:"account",providerId:Z.providerId,uuid:Z.uuid,warm:xe||ot(Z)}})();if(Fn===i&&!P&&!g&&!A&&!K)return;Qn();const re=t.closest(".wx-chat-filter-bar");re&&(Rl=re.scrollLeft),d&&(wt("chats"),yt=!1,ft==="right"&&(ft="both",Do()),ze.listVisible||(ze.listVisible=!0,ns()),nt()),Kb(i),gn["desktop:chats"]=0,gn["mobile:messages"]=0,M(),Tt(),d&&(gt="",st(!0),(K==null?void 0:K.kind)==="group"?(qe="groups",Me="",de("select_group_chat",{groupId:K.groupId},null)):(K==null?void 0:K.kind)==="account"&&(qe="provider",Me="",de("switch_account",{providerId:K.providerId,uuid:K.uuid},K.warm?null:{providerId:K.providerId,uuid:K.uuid})))})}),(ht=document.querySelector("#chat-filter-config-btn"))==null||ht.addEventListener("click",t=>{t.stopPropagation();const i=ji(e).filter(g=>g.id!=="all").map(g=>g.id),d=Jn.hidden.filter(g=>i.includes(g));ue({kind:"chat-filter-config",orderDraft:i,hiddenDraft:d})}),document.querySelectorAll("[data-filter-toggle-id]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="chat-filter-config")return;const i=t.dataset.filterToggleId;if(!i)return;const d=new Set(a.hiddenDraft);t.checked?d.delete(i):d.add(i),a.hiddenDraft=[...d]})}),document.querySelectorAll("[data-filter-move-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="chat-filter-config")return;const i=t.dataset.filterMoveId,d=t.dataset.filterMoveDir;if(!i||d!=="up"&&d!=="down")return;const g=a.orderDraft.indexOf(i);if(g===-1)return;const A=d==="up"?g-1:g+1;if(A<0||A>=a.orderDraft.length)return;const P=[...a.orderDraft];[P[g],P[A]]=[P[A],P[g]],a.orderDraft=P,B()})}),(Ta=document.querySelector("#chat-filter-reset-btn"))==null||Ta.addEventListener("click",()=>{a.kind==="chat-filter-config"&&(a.orderDraft=ty(e).filter(t=>t.id!=="all").map(t=>t.id),a.hiddenDraft=[],B())}),(qa=document.querySelector("#chat-filter-save-btn"))==null||qa.addEventListener("click",async()=>{a.kind==="chat-filter-config"&&(aw({order:a.orderDraft,hidden:a.hiddenDraft}),Fn!=="all"&&Jn.hidden.includes(Fn)&&Kb("all"),await ue({kind:"none"}),vt(u("已保存筛选栏设置")))});const k=document.querySelector("#desktop-search-input");k==null||k.addEventListener("input",()=>{da=k.value,B()}),(na=document.querySelector("#desktop-search-clear"))==null||na.addEventListener("click",()=>{da="",B()}),(oo=document.querySelector("#desktop-quick-plus-btn"))==null||oo.addEventListener("click",t=>{t.stopPropagation();const i=ta(De);if(i){yt=!1,i.onPlusClick(it(e));return}if(De==="notes"){yt=!1,ue({kind:"note-editor",noteId:null,titleDraft:"",contentDraft:"",tagsDraft:"",pinnedDraft:!1,sourceLabelDraft:null,previewMode:!1});return}if(De==="pools"){yt=!1,ae({createNew:!0});return}if(De==="chats"){const d=Wo(ao(e));if(d==="group"){yt=!1,ls(e);return}if(d==="external"){yt=!1,Ua();return}if(d!=="all"){yt=!1,c(d);return}}yt=!yt,B()}),(io=document.querySelector("#desktop-quick-backdrop"))==null||io.addEventListener("click",()=>{yt=!1,B()}),document.querySelectorAll("[data-desktop-quick-add]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.desktopQuickAdd;yt=!1,d&&await c(d)})}),document.querySelectorAll("[data-desktop-add-provider]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.desktopAddProvider;d&&await c(d)})}),document.querySelectorAll("[data-desktop-quick-action]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.desktopQuickAction;yt=!1,d==="create-group"?await ls(e):d==="new-note"?await ue({kind:"note-editor",noteId:null,titleDraft:"",contentDraft:"",tagsDraft:"",pinnedDraft:!1,sourceLabelDraft:null,previewMode:!1}):d==="custom-provider"?await ue({kind:"custom-provider",nameDraft:"",shortNameDraft:"",entryUrlDraft:"",allowedHostsDraft:""}):d==="external"?await Ua():d==="proxy-pool-create"?await ae({createNew:!0}):d==="proxy-pool"?await ae():d==="sync"&&await l()})}),document.querySelectorAll("[data-edit-proxy-pool-id]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.editProxyPoolId;ae(i?{poolId:i}:void 0)})}),document.querySelectorAll("[data-toggle-desktop-group]").forEach(t=>{t.addEventListener("click",i=>{var g;if((g=i.target)!=null&&g.closest(".reorder-stack"))return;const d=t.dataset.toggleDesktopGroup;d&&(uw(d),B())})}),document.querySelectorAll("[data-chat-sort-mode]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.chatSortMode==="recent"?"recent":"manual";qt!==i&&(qt=i,Qb(i),B())})}),document.querySelectorAll("[data-chat-sort-toggle]").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation();const d=qt==="recent"?"manual":"recent";qt=d,Qb(d),B()})}),(ed=document.querySelector("#dock-rail-pager-btn"))==null||ed.addEventListener("click",t=>{const i=t.currentTarget,d=Math.max(1,Number(i.dataset.dockPagerTotal||"1")),g=t.shiftKey?-1:1;ca=(ca+g+d)%d,B()}),(td=document.querySelector(".wx-left-rail .wx-rail-nav"))==null||td.addEventListener("wheel",t=>{const i=document.querySelector("#dock-rail-pager-btn");if(!i||Math.abs(t.deltaY)<8)return;const d=Date.now();if(d-os<180)return;os=d,t.preventDefault();const g=Math.max(1,Number(i.dataset.dockPagerTotal||"1")),A=t.deltaY>0?1:-1;ca=(ca+A+g)%g,B()},{passive:!1}),(ad=document.querySelector("#dock-split-right-pager-btn"))==null||ad.addEventListener("click",t=>{const i=t.currentTarget,d=Math.max(1,Number(i.dataset.splitPagerTotal||"1")),g=t.shiftKey?-1:1;Nn=(Nn+g+d)%d,B()}),(nd=document.querySelector(".wx-split-right-rail .wx-rail-nav"))==null||nd.addEventListener("wheel",t=>{const i=document.querySelector("#dock-split-right-pager-btn");if(!i||Math.abs(t.deltaY)<8)return;const d=Date.now();if(d-os<180)return;os=d,t.preventDefault();const g=Math.max(1,Number(i.dataset.splitPagerTotal||"1")),A=t.deltaY>0?1:-1;Nn=(Nn+A+g)%g,B()},{passive:!1}),document.querySelectorAll(".wx-chat-row[data-chat-entry-id]").forEach(t=>{t.addEventListener("dragstart",i=>{if(t.getAttribute("draggable")!=="true"||le(e.platform)||a.kind!=="none"||Sa){i.preventDefault();return}const d=t.dataset.chatEntryId;if(!d){i.preventDefault();return}Sn=d,Er=t.dataset.chatPinned==="1",i.dataTransfer&&(i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",d)),requestAnimationFrame(()=>t.classList.add("dragging"))}),t.addEventListener("dragover",i=>{if(!Sn)return;const d=t.dataset.chatEntryId,g=t.dataset.chatPinned==="1";if(!d||d===Sn||g!==Er)return;i.preventDefault(),i.dataTransfer&&(i.dataTransfer.dropEffect="move");const A=t.getBoundingClientRect(),P=i.clientY<A.top+A.height/2;t.classList.toggle("drag-over-top",P),t.classList.toggle("drag-over-bottom",!P)}),t.addEventListener("dragleave",i=>{t.contains(i.relatedTarget)||t.classList.remove("drag-over-top","drag-over-bottom")}),t.addEventListener("drop",i=>{if(!Sn)return;i.preventDefault(),i.stopPropagation();const d=Sn,g=Er,A=t.dataset.chatEntryId,P=t.dataset.chatPinned==="1",q=t.classList.contains("drag-over-top");if(t.classList.remove("drag-over-top","drag-over-bottom"),Sn=null,!A||A===d||P!==g)return;const W=Array.from(document.querySelectorAll(".wx-chat-row[data-chat-entry-id]")).map(Z=>Z.dataset.chatEntryId).filter(Z=>!!Z),K=[...W],re=K.indexOf(d);if(re===-1)return;K.splice(re,1);const te=K.indexOf(A);te!==-1&&(K.splice(q?te:te+1,0,d),Zb(W,K),B())}),t.addEventListener("dragend",()=>{Sn=null,document.querySelectorAll(".wx-chat-row.dragging, .wx-chat-row.drag-over-top, .wx-chat-row.drag-over-bottom").forEach(i=>i.classList.remove("dragging","drag-over-top","drag-over-bottom"))})}),document.querySelectorAll("[data-desktop-pin-id]").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation();const d=t.dataset.desktopPinId;d&&(cw(d),B())})}),document.querySelectorAll("[data-desktop-brain-pid]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none")return;const i=To(e);At(dt("api",i)),$t=!1,Me="",qe="provider",await de("switch_account",{providerId:"api",uuid:i},null)})}),document.querySelectorAll("[data-desktop-ext-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none")return;const i=t.dataset.desktopExtId,d=Rn(e,i);if(!d)return;const g=d.kind==="openai_api"?"api":"cli";At(dt(g,d.id)),Cr(`ext:${d.id}`),$t=!1,Me="",qe="provider",await de("switch_account",{providerId:g,uuid:d.id},null)})}),(od=document.querySelector("#desktop-drawer-toggle-btn"))==null||od.addEventListener("click",()=>{ys(!Vn)}),(id=document.querySelector("#desktop-drawer-close-btn"))==null||id.addEventListener("click",()=>{ys(!1)});const E=()=>{if(!Vn)return;const t=!!document.querySelector(".wx-detail-drawer");Gs()!==t&&B()};document.querySelectorAll("[data-toggle-desktop-pane]").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation();const d=t.dataset.toggleDesktopPane;if(d==="rail")ze.railVisible=!ze.railVisible;else if(d==="list")ze.listVisible=!ze.listVisible;else return;ns(),Io(!1),gt="",st(!0),requestAnimationFrame(()=>{gt="",st(!0)}),E()})});const y=(t,i,d)=>{t&&(t.addEventListener("dblclick",g=>{g.preventDefault(),g.stopPropagation(),d(),ns(),Io(!1),gt="",st(!0),requestAnimationFrame(()=>{gt="",st(!0)}),E()}),t.addEventListener("pointerdown",g=>{if(g.button!==0||a.kind!=="none")return;g.preventDefault(),g.stopPropagation(),t.setPointerCapture(g.pointerId),t.classList.add("dragging"),document.body.classList.add("wx-col-resizing");const A=g.clientX,P=ze.railWidth,q=ze.listWidth,W=re=>{i(re.clientX-A,P,q),Io(!1),st(!1)},K=()=>{t.classList.remove("dragging"),document.body.classList.remove("wx-col-resizing"),t.removeEventListener("pointermove",W),t.removeEventListener("pointerup",K),t.removeEventListener("pointercancel",K),ns(),Io(!1),st(!0),E()};t.addEventListener("pointermove",W),t.addEventListener("pointerup",K),t.addEventListener("pointercancel",K)}))};y(document.querySelector("#wx-rail-resizer"),(t,i)=>{const d=i+t;d<Z$?ze.railVisible=!1:(ze.railVisible=!0,ze.railWidth=Math.max(qh,Math.min(_h,Math.round(d))))},()=>{ze.railVisible=!0,ze.railWidth=Yr}),y(document.querySelector("#wx-list-resizer"),(t,i,d)=>{const g=d+t;g<J$?ze.listVisible=!1:(ze.listVisible=!0,ze.listWidth=Math.max(Bh,Math.min(Nh,Math.round(g))))},()=>{ze.listVisible=!0,ze.listWidth=Xr}),(sd=document.querySelector("#drawer-group-edit-btn"))==null||sd.addEventListener("click",async()=>{const t=e.groupChats.find(i=>i.id===e.activeGroupId)??e.groupChats[0];t&&await ds(t)}),(rd=document.querySelector("#drawer-group-edit-add-btn"))==null||rd.addEventListener("click",async()=>{const t=e.groupChats.find(i=>i.id===e.activeGroupId)??e.groupChats[0];t&&await ds(t)}),(ld=document.querySelector("#drawer-group-knowledge-btn"))==null||ld.addEventListener("click",async()=>{const t=e.groupChats.find(i=>i.id===e.activeGroupId)??e.groupChats[0];t&&await pf(t)}),(dd=document.querySelector("#drawer-task-new-toggle-btn"))==null||dd.addEventListener("click",()=>{Ii=!Ii,B()}),(cd=document.querySelector("#drawer-task-title-input"))==null||cd.addEventListener("input",t=>{ri=t.currentTarget.value}),(ud=document.querySelector("#drawer-task-owner-select"))==null||ud.addEventListener("change",t=>{li=t.currentTarget.value}),(pd=document.querySelector("#drawer-task-step-input"))==null||pd.addEventListener("input",t=>{$s=t.currentTarget.value}),(md=document.querySelector("#drawer-task-deliv-input"))==null||md.addEventListener("input",t=>{ws=t.currentTarget.value}),(vd=document.querySelector("#drawer-task-create-submit-btn"))==null||vd.addEventListener("click",async()=>{const t=e.activeGroupId;if(!t||!ri.trim()){b&&(b={...b,notice:u("请填写任务卡标题")},B());return}let i=null;const d=li.indexOf("::");d>0&&(i={providerId:li.slice(0,d),uuid:li.slice(d+2)}),await de("plugin:pro|upsert_group_task_card",{groupId:t,cardId:null,title:ri.trim(),owner:i,stepLabel:$s.trim()||null,deliverablePath:ws.trim()||null})&&(ri="",$s="",ws="",Ii=!1,B())}),document.querySelectorAll("[data-task-filter]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.taskFilter;i&&(En=i,B())})}),document.querySelectorAll("[data-task-card-status-id]").forEach(t=>{t.addEventListener("change",async()=>{const i=e.activeGroupId,d=t.dataset.taskCardStatusId;!i||!d||await de("plugin:pro|update_group_task_card_status",{groupId:i,cardId:d,status:t.value,owner:null})})}),document.querySelectorAll("[data-copy-deliverable]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.copyDeliverable??"";i&&Et(i,t)})}),document.querySelectorAll("[data-save-task-template-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=e.activeGroupId,d=t.dataset.saveTaskTemplateId;if(!i||!d)return;await de("plugin:pro|save_task_as_relay_template",{groupId:i,cardId:d,templateName:null})&&b&&(b={...b,notice:u("已将接力链路保存为模板")},B())})}),document.querySelectorAll("[data-delete-task-card-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=e.activeGroupId,d=t.dataset.deleteTaskCardId;!i||!d||await de("plugin:pro|delete_group_task_card",{groupId:i,cardId:d})})}),(gd=document.querySelector("#drawer-group-export-btn"))==null||gd.addEventListener("click",()=>{const t=e.groupChats.find(i=>i.id===e.activeGroupId)??e.groupChats[0];t&&t.messages.length>0&&Br(`${t.name}.md`,u("群聊：{0}",t.name),t.messages,`group:${t.id}`)}),(bd=document.querySelector("#drawer-group-clear-btn"))==null||bd.addEventListener("click",async()=>{const t=e.groupChats.find(i=>i.id===e.activeGroupId)??e.groupChats[0];t&&await de("clear_group_messages",{groupId:t.id})}),(fd=document.querySelector("#drawer-group-delete-btn"))==null||fd.addEventListener("click",async()=>{const t=e.groupChats.find(i=>i.id===e.activeGroupId)??e.groupChats[0];t&&await ue({kind:"delete-group",group:t})}),(hd=document.querySelector("#drawer-ext-edit-btn"))==null||hd.addEventListener("click",async()=>{const t=Qi(e,e.activeAccount);t&&await Ua(t)}),(yd=document.querySelector("#wx-group-target-popover-btn"))==null||yd.addEventListener("click",t=>{t.stopPropagation(),Si=!Si,B()}),($d=document.querySelector("#wx-target-popover-close"))==null||$d.addEventListener("click",()=>{Si=!1,B()}),(wd=document.querySelector("#community-btn"))==null||wd.addEventListener("click",()=>{a.kind==="none"&&Yo(!1)}),(kd=document.querySelector("#sponsor-btn"))==null||kd.addEventListener("click",()=>{a.kind==="none"&&ue({kind:"sponsor"})}),(xd=document.querySelector("#settings-community-btn"))==null||xd.addEventListener("click",()=>{Yo(!1)}),(Sd=document.querySelector("#settings-sponsor-btn"))==null||Sd.addEventListener("click",()=>{ue({kind:"sponsor"})}),(Id=document.querySelector("#settings-update-btn"))==null||Id.addEventListener("click",async()=>{await ue({kind:"update"}),(!he.result||!he.result.hasUpdate&&Date.now()-he.lastCheckedAt>300*1e3)&&!he.checking&&!he.installing&&await qo(!1)}),(Ad=document.querySelector("#update-community-btn"))==null||Ad.addEventListener("click",()=>{Yo(!1)}),(Cd=document.querySelector("#community-refresh-btn"))==null||Cd.addEventListener("click",()=>{a.kind==="community"&&!a.loading&&Yo(!0)}),(Ed=document.querySelector("#topbar-thanks-btn"))==null||Ed.addEventListener("click",()=>{a.kind==="none"&&tf(!1)}),(Pd=document.querySelector("#thanks-refresh-btn"))==null||Pd.addEventListener("click",()=>{a.kind==="thanks"&&!a.loading&&tf(!0)}),(Dd=document.querySelector("#thanks-open-sponsor-btn"))==null||Dd.addEventListener("click",()=>{ue({kind:"sponsor"})}),document.querySelectorAll("[data-copy-wechat]").forEach(t=>{t.addEventListener("click",i=>{const d=i.currentTarget,g=d.dataset.copyWechat??"";Et(g,d,u("已复制群号"))})}),(Ld=document.querySelector("#community-copy-telegram-btn"))==null||Ld.addEventListener("click",t=>{const i=t.currentTarget,d=i.dataset.copyTelegram??"";Et(d,i,u("已复制链接"))}),(Md=document.querySelector("#community-open-telegram-btn"))==null||Md.addEventListener("click",async t=>{const i=t.currentTarget.dataset.telegramUrl;i&&await O("open_external_url",{url:i}).catch(()=>{})}),(Td=document.querySelector("#community-open-github-btn"))==null||Td.addEventListener("click",async t=>{const i=t.currentTarget.dataset.githubUrl;i&&await O("open_external_url",{url:i}).catch(()=>{})}),document.querySelectorAll("[data-wx-drag]").forEach(t=>{t.addEventListener("mousedown",i=>{if(le(e.platform)||i.button!==0||a.kind!=="none")return;const d=i.target;d!=null&&d.closest("button, a, input, textarea, select, [role='button'], [role='menu'], .wx-search-box, .wx-mode-seg, .wx-pane-toggle-group, .wx-col-resizer")||(i.detail===2?O("window_control",{action:"toggle_maximize"}).catch(()=>{}):O("window_control",{action:"start_dragging"}).catch(()=>{}))})}),(qd=document.querySelector("#win-minimize-btn"))==null||qd.addEventListener("click",()=>{O("window_control",{action:"minimize"}).catch(()=>{})}),(_d=document.querySelector("#win-maximize-btn"))==null||_d.addEventListener("click",()=>{O("window_control",{action:"toggle_maximize"}).catch(()=>{})}),(Bd=document.querySelector("#win-close-btn"))==null||Bd.addEventListener("click",()=>{O("window_control",{action:"close"}).catch(()=>{})}),(Nd=document.querySelector("#group-chat-rail-btn"))==null||Nd.addEventListener("click",async()=>{var i;if(qe==="groups"){le(e.platform)&&!jt&&(jt=!0,M());return}a.kind!=="none"&&await ue({kind:"none"}),qe="groups",jt=le(e.platform)&&!e.activeGroupId;const t=e.activeGroupId??((i=e.groupChats[0])==null?void 0:i.id)??null;await de("select_group_chat",{groupId:t})}),(Rd=document.querySelector("#mobile-group-back-btn"))==null||Rd.addEventListener("click",()=>{ja=!1,jt=!0,M()}),(Ud=document.querySelector("#mobile-group-tools-toggle-btn"))==null||Ud.addEventListener("click",()=>{ja=!ja,B()}),document.querySelectorAll("[data-provider]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.provider;!i||qe==="provider"&&i===e.selectedProviderId||(a.kind!=="none"&&await ue({kind:"none"}),qe="provider",await de("select_provider",{providerId:i}))})});const h=async t=>{t.stopPropagation(),await ls(e)};(Hd=document.querySelector("#create-group-btn"))==null||Hd.addEventListener("click",h),(Od=document.querySelector("#stage-create-group-btn"))==null||Od.addEventListener("click",h);const w=async t=>{t.stopPropagation(),await Ua()};(Gd=document.querySelector("#manage-external-agents-btn"))==null||Gd.addEventListener("click",w),(Wd=document.querySelector("#rail-brain-btn"))==null||Wd.addEventListener("click",t=>{t.stopPropagation(),Nr("model")}),(Fd=document.querySelector("#open-brain-mobile-btn"))==null||Fd.addEventListener("click",t=>{t.stopPropagation(),Nr("model")}),(jd=document.querySelector("#open-external-agents-from-group-btn"))==null||jd.addEventListener("click",w),document.querySelectorAll("[data-open-ext-agent-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none")return;const i=t.dataset.openExtAgentId,d=(e.externalAgents??[]).find(g=>g.id===i);d&&await Ua(d)})}),document.querySelectorAll("[data-edit-group-id]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.editGroupId,g=e.groupChats.find(A=>A.id===d);g&&await ds(g)})}),document.querySelectorAll("[data-delete-group-id]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.deleteGroupId,g=e.groupChats.find(A=>A.id===d);g&&await ue({kind:"delete-group",group:g})})}),document.querySelectorAll("[data-select-group-id]").forEach(t=>{t.addEventListener("click",async i=>{var g;if((g=i.target)!=null&&g.closest(".reorder-stack, .mob-drag-handle, [data-desktop-pin-id]")||Date.now()<cs||a.kind!=="none")return;const d=t.dataset.selectGroupId;if(d){if(At(La(d)),Cr(`group:${d}`),le(e.platform)&&(qe="groups",sa=!1),jt=!1,d===e.activeGroupId){M();return}Rt.add(`group:${d}`),await de("select_group_chat",{groupId:d})}})}),(Vd=document.querySelector("#group-knowledge-btn"))==null||Vd.addEventListener("click",async()=>{const t=e.activeGroupId?e.groupChats.find(i=>i.id===e.activeGroupId):void 0;t&&await pf(t)}),document.querySelectorAll("[data-pin-msg-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=t.dataset.pinMsgId,d=e.groupChats.find(P=>P.id===e.activeGroupId),g=d==null?void 0:d.messages.find(P=>P.id===i);if(!g||!g.content.trim())return;const A=g.role==="user"?u("[用户]"):`[${Ma(e,g)}]`;await de("append_group_shared_context",{groupId:e.activeGroupId,snippet:`${A}: ${g.content.trim()}`})})}),document.querySelectorAll("[data-retry-msg-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=t.dataset.retryMsgId;i&&(delete Fa[i],await de("retry_group_message",{groupId:e.activeGroupId,msgId:i,resumeCommander:t.hasAttribute("data-continue-commander"),forceRetry:t.hasAttribute("data-force-retry")}))})});const D=async(t,i)=>{if(!e.activeGroupId||!t||!i||Co.has(t))return;Co.add(t);const d=document.querySelector(`[data-group-approval-input="${CSS.escape(t)}"]`),g=d?d.value:Fa[t];delete Fa[t],d&&(d.value="");const A=Bi;try{const P=await O("resolve_group_approval",{groupId:e.activeGroupId,msgId:t,decision:i,inputText:g??null});Bi===A&&(b=P),B()}catch(P){vt(String(P))}finally{Co.delete(t)}};document.querySelectorAll("[data-group-approval-input]").forEach(t=>{const i=t.dataset.groupApprovalInput??"";i&&(t.addEventListener("input",()=>{Fa[i]=t.value}),t.addEventListener("keydown",d=>{d.key==="Enter"&&!an(d)&&(d.preventDefault(),D(i,"submit"))}))}),document.querySelectorAll("[data-group-approve-msg-id]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.groupApproveMsgId??"",d=t.dataset.groupApproveDecision??"";!i||!d||D(i,d)})}),document.querySelectorAll("[data-media-preview-btn]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none")return;const i=t.dataset.mediaKind||"file",d=t.dataset.mediaUrl||"",g=t.dataset.mediaCache||null,A=t.dataset.mediaMime||null,P=t.dataset.mediaName||u("附件"),q=t.dataset.mediaPreviewText||null,W=t.dataset.mediaSize?Number(t.dataset.mediaSize):null,K=(A||"").toLowerCase().includes("pdf")||P.toLowerCase().endsWith(".pdf"),re=g?Ut.get(g):d?Ut.get(d):void 0,te={kind:"media-preview",mediaKind:i,url:d,localPath:g,mimeType:A,name:P,textPreview:q,sizeBytes:Number.isFinite(W)?W:null,loading:K?!re&&!!(g||d):!!g,loadedText:null,loadedBlobUrl:g?Kt.get(g)??null:null,pdfPages:(re==null?void 0:re.pages)??null,pdfPageCount:(re==null?void 0:re.pageCount)??null,error:null};if(await ue(te),g)try{const Z=await er(g);if(K||(Z.mimeType||"").toLowerCase().includes("pdf")){const _e=await kl(g,Z.dataBase64);a===te&&(te.loading=!1,te.loadedText=Z.textContent??te.textPreview??null,te.pdfPages=_e.pages,te.pdfPageCount=_e.pageCount,te.mimeType||(te.mimeType=Z.mimeType),M())}else{const _e=await xl(g);a===te&&(te.loading=!1,te.loadedText=Z.textContent??te.textPreview??null,te.loadedBlobUrl=_e,te.mimeType||(te.mimeType=Z.mimeType),M())}}catch(Z){a===te&&(te.loading=!1,te.error=String(Z),M())}else if(K&&d)try{const Z=await zf(d);a===te&&(te.loading=!1,te.pdfPages=Z.pages,te.pdfPageCount=Z.pageCount,M())}catch(Z){a===te&&(te.loading=!1,te.error=String(Z),M())}})}),document.querySelectorAll("[data-media-save-cache]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.mediaSaveCache,d=t.dataset.mediaSaveName||null;if(i)try{const g=await O("save_cached_media_to_downloads",{cacheFile:i,suggestedName:d});vt(u("已保存：{0}",g))}catch(g){vt(String(g))}})}),(Kd=document.querySelector("#media-preview-copy-btn"))==null||Kd.addEventListener("click",async()=>{if(a.kind!=="media-preview")return;const t=a.loadedText??a.textPreview??"";if(t)try{await navigator.clipboard.writeText(t),vt(u("已复制全文"))}catch{}}),document.querySelectorAll("[data-sync-msg-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId||Sa)return;const i=t.dataset.syncMsgId;if(!(!i||Gn.has(i))){Gn.add(i),B();try{await de("sync_group_message_reply",{groupId:e.activeGroupId,msgId:i})}finally{Gn.delete(i),B()}}})}),(zd=document.querySelector("#group-edit-members-btn"))==null||zd.addEventListener("click",async()=>{const t=e.activeGroupId?e.groupChats.find(i=>i.id===e.activeGroupId):void 0;t&&await ds(t)}),(Qd=document.querySelector("#group-clear-msgs-btn"))==null||Qd.addEventListener("click",async()=>{e.activeGroupId&&await de("clear_group_messages",{groupId:e.activeGroupId})}),(Zd=document.querySelector("#group-search-toggle-btn"))==null||Zd.addEventListener("click",()=>{var t;pa=!pa,pa||(Va=""),B(),pa&&((t=document.querySelector("#group-search-input"))==null||t.focus())}),(Jd=document.querySelector("#group-search-input"))==null||Jd.addEventListener("input",t=>{Va=t.currentTarget.value,B()}),(Yd=document.querySelector("#group-search-clear-btn"))==null||Yd.addEventListener("click",()=>{pa=!1,Va="",B()}),(Xd=document.querySelector("#group-export-md-btn"))==null||Xd.addEventListener("click",()=>{const t=e.activeGroupId?e.groupChats.find(i=>i.id===e.activeGroupId):void 0;t&&Br(`${t.name}.md`,u("群聊：{0}",t.name),t.messages,`group:${t.id}`)}),document.querySelectorAll("[data-resend-group-msg-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=e.activeGroupId;if(!i||zt)return;const d=t.dataset.resendGroupMsgId,g=e.groupChats.find(P=>P.id===i),A=g==null?void 0:g.messages.find(P=>P.id===d);if(!(!g||!A)){zt=!0,Rt.add(`group:${i}`),M(),Tt();try{const P=await Vr(A.media);if(!A.content.trim()&&P.length===0)return;const q=(A.targets??[]).filter(K=>g.members.some(re=>Ye(re,K))),W=q.length>0&&q.length<g.members.length?q:null;await de("send_group_message",{groupId:i,content:A.content,targetMembers:W,autoChannels:null,attachments:P.length>0?P:void 0,replyToId:A.replyToId??null})}catch(P){b&&(b.notice=String(P))}finally{zt=!1,M(),Tt()}}})}),document.querySelectorAll("[data-quote-group-msg-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=t.dataset.quoteGroupMsgId??"";if(!i)return;Ga[e.activeGroupId]=i,B();const d=document.querySelector("#group-chat-input");d&&d.focus()})}),(ec=document.querySelector("#group-quote-clear-btn"))==null||ec.addEventListener("click",()=>{e.activeGroupId&&(Ga[e.activeGroupId]=null,B())}),document.querySelectorAll("[data-copy-group-msg-id]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.copyGroupMsgId,d=e.activeGroupId?e.groupChats.find(A=>A.id===e.activeGroupId):void 0,g=d==null?void 0:d.messages.find(A=>A.id===i);g!=null&&g.content&&Et(g.content,null)})}),document.querySelectorAll("[data-save-note-group-id]").forEach(t=>{t.addEventListener("click",async()=>{var W;const i=t.dataset.saveNoteGroupId,d=e.activeGroupId?e.groupChats.find(K=>K.id===e.activeGroupId):void 0,g=d==null?void 0:d.messages.find(K=>K.id===i);if(!d||!((W=g==null?void 0:g.content)!=null&&W.trim()))return;const A=g.role==="user"?u("我"):Ma(e,g),P=g.content.trim().split(/\r?\n/)[0].replace(/^#+\s*/,"").slice(0,36);await de("upsert_note",{id:null,title:P||`${d.name} · ${A}`,content:g.content.trim(),tags:[d.name],pinned:!1,sourceLabel:`${d.name} · ${A}`})&&b&&(b.notice=u("已收藏到笔记本"),B())})}),document.querySelectorAll(".md-copy-code-btn").forEach(t=>{t.addEventListener("click",()=>{var d;const i=(d=t.closest(".md-code-block"))==null?void 0:d.querySelector("code");i!=null&&i.textContent&&Et(i.textContent,t)})}),(tc=document.querySelector("#group-new-topic-btn"))==null||tc.addEventListener("click",()=>{a.kind!=="none"||!e.activeGroupId||(Ai=e.activeGroupId,B())}),(ac=document.querySelector("#group-new-topic-cancel-btn"))==null||ac.addEventListener("click",()=>{Ai=null,B()});const C=async t=>{const i=e.activeGroupId;Ai=null,i&&(Ft[i]="",Bt[i]=[],It[i]=[],await de("start_group_new_topic",{groupId:i,keepSharedContext:t}))};(nc=document.querySelector("#group-new-topic-keep-btn"))==null||nc.addEventListener("click",()=>{C(!0)}),(oc=document.querySelector("#group-new-topic-clean-btn"))==null||oc.addEventListener("click",()=>{C(!1)}),(ic=document.querySelector("#group-pin-round-btn"))==null||ic.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const t=e.groupChats.find(P=>P.id===e.activeGroupId);if(!t)return;const i=Sy(e,t);if(!i)return;const d=i.userText?u("已有结论（议题：{0}）",i.userText.replace(/\s+/g," ").slice(0,80)):u("已有结论"),g=i.replies.map((P,q)=>u("- 观点{0}: {1}",q+1,P.text.replace(/\s+/g," ").slice(0,280))),A=`${d}
${g.join(`
`)}`.slice(0,1800);await de("append_group_shared_context",{groupId:e.activeGroupId,snippet:A})}),document.querySelectorAll("[data-workflow-mode]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=t.dataset.workflowMode,d=e.groupChats.find(g=>g.id===e.activeGroupId);!i||!d||(d.workflowMode??"parallel")===i||await de("update_group_workflow",{groupId:d.id,workflowMode:i,maxRelayHops:d.maxRelayHops??2,commander:d.commander??null})})}),(sc=document.querySelector("#group-commander-select"))==null||sc.addEventListener("change",async t=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=t.currentTarget.value,d=i.indexOf("::");if(d<=0)return;const g=e.groupChats.find(A=>A.id===e.activeGroupId);g&&await de("update_group_workflow",{groupId:g.id,workflowMode:g.workflowMode??"commander",maxRelayHops:g.maxRelayHops??2,commander:{providerId:i.slice(0,d),uuid:i.slice(d+2)}})}),document.querySelectorAll("[data-relay-hops]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=Number(t.dataset.relayHops??"2"),d=e.groupChats.find(g=>g.id===e.activeGroupId);!d||!Number.isFinite(i)||(d.maxRelayHops??2)===i||await de("update_group_workflow",{groupId:d.id,workflowMode:d.workflowMode??"a2a_relay",maxRelayHops:i,commander:d.commander??null})})}),(rc=document.querySelector("#group-max-hops-input"))==null||rc.addEventListener("change",async t=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=e.groupChats.find(A=>A.id===e.activeGroupId);if(!i)return;const d=Number(t.currentTarget.value),g=Math.max(1,Math.min(15,Number.isFinite(d)?Math.round(d):i.maxRelayHops??2));await de("update_group_workflow",{groupId:i.id,workflowMode:i.workflowMode??"a2a_relay",maxRelayHops:g,commander:i.commander??null})}),document.querySelectorAll("[data-toggle-relay-return]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=e.groupChats.find(g=>g.id===e.activeGroupId);if(!i)return;const d=i.allowRelayReturn!==!1;await de("update_group_workflow",{groupId:i.id,workflowMode:i.workflowMode??"a2a_relay",maxRelayHops:i.maxRelayHops??2,commander:i.commander??null,allowRelayReturn:!d})})}),(lc=document.querySelector("#group-relay-template-select"))==null||lc.addEventListener("change",t=>{if(!e.activeGroupId)return;const i=t.currentTarget.value.trim();i?Mo[e.activeGroupId]=i:delete Mo[e.activeGroupId]}),(dc=document.querySelector("#group-open-tasks-drawer-btn"))==null||dc.addEventListener("click",()=>{ys(!Vn)}),Xs(),document.querySelectorAll("[data-toggle-cross-ctx]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none"||!e.activeGroupId)return;const i=e.groupChats.find(g=>g.id===e.activeGroupId);if(!i)return;const d=i.crossMemberContext!==!1;await de("update_group_workflow",{groupId:i.id,workflowMode:i.workflowMode??"parallel",maxRelayHops:i.maxRelayHops??2,commander:i.commander??null,crossMemberContext:!d})})}),document.querySelectorAll("[data-jump-provider]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="none")return;const i=t.dataset.jumpProvider,d=t.dataset.jumpUuid;if(!i||!d)return;const g=i==="cue"?sr(d).baseUuid:d;qe="provider";const A=e.warmAccounts.some(q=>q.providerId===i&&q.uuid===g);if(await de("switch_account",{providerId:i,uuid:g},A?null:{providerId:i,uuid:g})&&le(e.platform)){const q=b==null?void 0:b.accounts.find(W=>W.providerId===i&&W.uuid===g);ot(q)&&await ue({kind:"cue-auth",providerId:i,uuid:g})}})}),(cc=document.querySelector('[data-group-target="all"]'))==null||cc.addEventListener("click",()=>{e.activeGroupId&&(Bt[e.activeGroupId]=[],It[e.activeGroupId]=[],B())}),document.querySelectorAll("[data-group-target-auto]").forEach(t=>{t.addEventListener("click",()=>{const i=e.activeGroupId,d=t.dataset.groupTargetAuto;if(!i||!d)return;const g=[...It[i]??[]],A=g.indexOf(d);A>=0?g.splice(A,1):(g.push(d),Bt[i]=(Bt[i]??[]).filter(P=>ya(e,P).id!==d)),It[i]=g,B()})}),document.querySelectorAll("[data-group-target-cat]").forEach(t=>{t.addEventListener("click",()=>{const i=e.activeGroupId,d=t.dataset.groupTargetCat;if(!i||!d)return;const g=e.groupChats.find(W=>W.id===i);if(!g)return;const A=g.members.filter(W=>!rt(e,W).loggedOut&&ya(e,W).id===d);if(A.length===0)return;const P=[...Bt[i]??[]];if(A.every(W=>P.some(K=>Ye(K,W))))Bt[i]=P.filter(W=>!A.some(K=>Ye(W,K)));else{for(const W of A)P.some(K=>Ye(K,W))||P.push({providerId:W.providerId,uuid:W.uuid});Bt[i]=P,It[i]=(It[i]??[]).filter(W=>W!==d)}B()})}),document.querySelectorAll("[data-group-target-provider]").forEach(t=>{t.addEventListener("click",()=>{const i=e.activeGroupId,d=t.dataset.groupTargetProvider,g=t.dataset.groupTargetUuid;if(!i||!d||!g)return;const A=[...Bt[i]??[]],P=A.findIndex(q=>q.providerId===d&&q.uuid===g);if(P>=0)A.splice(P,1);else{A.push({providerId:d,uuid:g});const q=ya(e,{providerId:d}).id;It[i]=(It[i]??[]).filter(W=>W!==q)}Bt[i]=A,B()})});const x=async(t,i,d,g)=>{if(!t||t.length===0)return;const A=50*1024*1024,P=[...i[d]??[]];for(const q of Array.from(t)){if(P.length>=6){g(u("单次最多附加 6 个文件"));break}if(q.size>A){g(le(e.platform)?u("文件「{0}」超过 {1} 限制",q.name,"50MB"):u("文件「{0}」超过 50MB，请点击「+」选择以本地路径附加",q.name));continue}const W=(q.type||"").trim(),K=Jf(q.name),re=W||K||"application/octet-stream",te=re.toLowerCase(),Z=te.startsWith("image/")||!!K,xe=Z||te.startsWith("video/")||te.startsWith("audio/");try{if(!xe&&q.size<=60*1024){const Oe=await q.text();if(!Oe.includes("\0")){P.push({name:q.name,mimeType:re,size:q.size,isBinary:!1,textContent:Oe});continue}}const{dataUrl:_e,base64:$e}=await S$(q),Ae=Z?"png":"bin";let V=q.name||`${Z?"image":"file"}-${Date.now()}.${Ae}`,se=Z&&!te.startsWith("image/")?K||"image/png":re,Ee=q.size,Ce=$e,je=k$(se,e.platform)&&q.size<=12*1024*1024?_e:void 0;if($$(V,se)){let Oe=!1;if(!le(e.platform))try{const ce=await O("convert_heic_to_jpeg",{name:V,dataBase64:$e});ce&&ce.dataBase64&&(V=ce.name,se=ce.mimeType,Ee=ce.size,Ce=ce.dataBase64,je=ce.previewDataUrl,Oe=!0)}catch{}if(!Oe){const ce=await x$(q);ce&&(V=w$(V),se="image/jpeg",Ee=ce.size,Ce=ce.base64,je=ce.size<=12*1024*1024?ce.dataUrl:void 0)}}P.push({name:V,mimeType:se,size:Ee,isBinary:!0,dataBase64:Ce,previewDataUrl:je})}catch{g(u("读取文件「{0}」失败",q.name))}}i[d]=P,B()};gi=null;const L=async(t,i,d)=>{if(le(e.platform))return!1;const g=[...t[i]??[]];if(g.length>=6)return d(u("单次最多附加 6 个文件")),B(),!1;try{const A=await O("read_clipboard_image");return!A||!A.dataBase64?!1:(g.push({name:A.name,mimeType:A.mimeType,size:A.size,isBinary:!0,dataBase64:A.dataBase64,previewDataUrl:A.previewDataUrl}),t[i]=g,B(),!0)}catch{return!1}},T=async t=>{const i=e.activeGroupId;i&&await x(t,va,i,d=>{b&&(b.notice=d)})},G=async(t,i,d,g)=>{var q;if(le(e.platform)){(q=document.querySelector(d))==null||q.click();return}const A=[...t[i]??[]],P=6-A.length;if(P<=0){g(u("单次最多附加 6 个文件")),B();return}try{const W=await O("pick_local_attachment_files",{maxCount:P});if(!W||W.length===0)return;for(const K of W){if(A.length>=6)break;A.push({name:K.name,mimeType:K.mimeType,size:K.size,isBinary:K.isBinary,textContent:K.textContent,dataBase64:K.dataBase64,previewDataUrl:K.previewDataUrl,localPath:K.localPath})}t[i]=A,B()}catch(W){g(String(W)),B()}};(uc=document.querySelector("#group-attach-btn"))==null||uc.addEventListener("click",()=>{const t=e.activeGroupId;t&&G(va,t,"#group-file-input",i=>{b&&(b.notice=i)})}),(pc=document.querySelector("#group-file-input"))==null||pc.addEventListener("change",t=>{const i=t.currentTarget,d=Array.from(i.files??[]);i.value="",d.length>0&&T(d)}),document.querySelectorAll("[data-remove-group-attach-idx]").forEach(t=>{t.addEventListener("click",()=>{const i=e.activeGroupId;if(!i)return;const d=Number(t.dataset.removeGroupAttachIdx??"-1"),g=va[i]??[];d>=0&&d<g.length&&(g.splice(d,1),va[i]=g,B())})});const Q=async()=>{const t=e.activeGroupId;if(!t||zt)return;const i=(Ft[t]??"").trim(),d=va[t]??[];if(!i&&d.length===0)return;zt=!0;let g=null,A=!1;try{const P=d.filter(Ae=>!Ae.isBinary&&Ae.textContent!=null),q=d.filter(Ae=>Ae.isBinary&&(Ae.dataBase64!=null||!!Ae.localPath)),W=P.map(Ae=>{var se;const V=Ae.name.includes(".")?((se=Ae.name.split(".").pop())==null?void 0:se.toLowerCase())??"text":"text";return`${u("[附件: {0}]",Ae.name)}
\`\`\`${V}
${(Ae.textContent??"").trimEnd()}
\`\`\``}).join(`

`),K=[i,W].filter(Boolean).join(`

`),re=await Nb(q),te=e.groupChats.find(Ae=>Ae.id===t),Z=(Bt[t]??[]).filter(Ae=>te==null?void 0:te.members.some(V=>Ye(V,Ae))),xe=((te==null?void 0:te.members)??[]).map(Ae=>({key:Ae,alias:rt(e,Ae).alias,providerShort:Da(Ae.providerId)})),_e=dl(K,xe);let $e=[];if(!_e.isAll){const Ae=_e.hasMention?_e.targets:Z,V=new Set(Ae.map(se=>ya(e,se).id));$e=(It[t]??[]).filter(se=>!V.has(se)&&((te==null?void 0:te.members)??[]).some(Ee=>!rt(e,Ee).loggedOut&&ya(e,Ee).id===se)),It[t]=$e}g=Ga[t]??null,Rt.add(`group:${t}`),Ft[t]="",va[t]=[],Ga[t]=null,M(),Tt(),A=await de("send_group_message",{groupId:t,content:K,targetMembers:Z.length>0?Z:null,autoChannels:$e.length>0?$e:null,attachments:re.length>0?re:void 0,replyToId:g,templateId:Mo[t]||null}),A&&Rt.add(`group:${t}`)}finally{zt=!1,A||(!Ft[t]&&i&&(Ft[t]=i),(va[t]??[]).length===0&&d.length>0&&(va[t]=d),!Ga[t]&&g&&(Ga[t]=g)),M(),Tt()}},X=(t,i,d)=>{const g=e.promptTemplates??[];let A=-1,P=0,q=[];const W=()=>{A=-1,P=0,q=[],i&&(i.hidden=!0,i.innerHTML="")},K=Z=>{const xe=q[Z];if(!xe||!t||A<0)return;const _e=t.selectionStart??t.value.length,$e=t.value,Ae=$e.slice(0,A)+xe.content+$e.slice(_e);t.value=Ae,d(Ae);const V=A+xe.content.length;t.setSelectionRange(V,V),W()},re=()=>{var Z;if(!i||q.length===0){W();return}P>=q.length&&(P=0),P<0&&(P=q.length-1),i.innerHTML=`<div class="group-mention-group-title">${o("快捷指令模板（↑↓选择 · Enter插入）")}</div>`+q.map((xe,_e)=>`
          <button class="group-mention-item ${_e===P?"active":""}" data-slash-idx="${_e}" type="button">
            <span class="group-mention-item-label">/${r(xe.shortcut)} · ${r(xe.title)}</span>
            <span class="group-mention-item-sub">${r(xe.content.slice(0,48))}</span>
          </button>
        `).join(""),i.hidden=!1,i.querySelectorAll("[data-slash-idx]").forEach(xe=>{xe.addEventListener("mousedown",_e=>{_e.preventDefault();const $e=Number(xe.dataset.slashIdx??"-1");$e>=0&&K($e)})}),(Z=i.querySelector(".group-mention-item.active"))==null||Z.scrollIntoView({block:"nearest"})},te=()=>{if(!t||!i||g.length===0){W();return}const Z=t.selectionStart??t.value.length,xe=t.value.slice(0,Z),_e=/(?:^|\s)\/([^\s]*)$/.exec(xe);if(!_e){W();return}const $e=_e[1].toLowerCase(),Ae=_e.index+(_e[0].startsWith("/")?0:1),V=g.filter(se=>!$e||se.shortcut.toLowerCase().includes($e)||se.title.toLowerCase().includes($e)||se.content.toLowerCase().includes($e));if(V.length===0){W();return}A=Ae,q=V.slice(0,12),P=0,re()};return t==null||t.addEventListener("input",te),t==null||t.addEventListener("click",te),t==null||t.addEventListener("blur",()=>{window.setTimeout(W,120)}),{isOpen:()=>!!(i&&!i.hidden&&q.length>0),handleKeyDown:Z=>!i||i.hidden||q.length===0?!1:Z.key==="ArrowDown"?(Z.preventDefault(),P=(P+1)%q.length,re(),!0):Z.key==="ArrowUp"?(Z.preventDefault(),P=(P-1+q.length)%q.length,re(),!0):Z.key==="Enter"&&!an(Z)||Z.key==="Tab"?(Z.preventDefault(),K(P),!0):Z.key==="Escape"?(Z.preventDefault(),Z.stopPropagation(),W(),!0):!1}},p=document.querySelector("#group-chat-input");if(p&&e.activeGroupId){const t=e.activeGroupId,i=e.groupChats.find(ce=>ce.id===t),d=document.querySelector("#group-mention-menu"),g=document.querySelector("#group-target-hint"),A=((i==null?void 0:i.members)??[]).map(ce=>({key:ce,alias:rt(e,ce).alias,providerShort:Da(ce.providerId),categoryId:ya(e,ce).id})),P=(i==null?void 0:i.workflowMode)??"parallel",q=(i==null?void 0:i.maxRelayHops)??2,W=i?Js(e,i.members.filter(ce=>!rt(e,ce).loggedOut).map(ce=>({key:ce}))):[],K=i?[{label:u("全体成员"),sub:u("向全部有效成员转发"),insert:Bo()==="en"?"all":"全体成员"},...Js(e,i.members.map(ce=>({key:ce}))).flatMap(ce=>ce.items.map(({key:Ke})=>{var _a;const Be=rt(e,Ke),Le=Da(Ke.providerId),et=ky(Be.alias,Le,Ke.uuid,A),Wt=(_a=(i.memberRoles??[]).find(so=>Ye(so.member,Ke)))==null?void 0:_a.role;return{label:et,sub:Be.loggedOut?u("{0} · 未登录",ce.label):Be.pageError?u("{0} · 状态异常",ce.label):Wt?`${ce.label} · ${Wt}`:ce.label,insert:et,groupLabel:ce.label}}))]:[];let re=[],te=-1,Z=0;const xe=(ce,Ke)=>{const Be=ce.slice(0,Ke);for(let Le=Be.length-1;Le>=0;Le-=1){const et=Be[Le];if(/\s/.test(et))return null;if(et==="@")return Le>0&&mi(Be[Le-1])?null:{start:Le,query:Be.slice(Le+1)}}return null},_e=()=>{var Le,et,Wt;if(!i)return;const ce=dl(p.value,A);if(!ce.hasMention)return;const Ke=It[t]??[];if(Ke.length===0)return;let Be=Ke;if(ce.isAll)Be=[];else{const _a=new Set(ce.targets.map(so=>ya(e,so).id));Be=Ke.filter(so=>!_a.has(so))}if(Be.length!==Ke.length){It[t]=Be;const _a=Ke.filter(xn=>!Be.includes(xn));for(const xn of _a){(Le=document.querySelector(`[data-group-target-auto="${CSS.escape(xn)}"]`))==null||Le.classList.remove("active");const Vo=W.find(dr=>dr.id===xn);!!(Vo&&Vo.items.length>0&&Vo.items.every(dr=>(Bt[t]??[]).some(Cy=>Ye(Cy,dr.key))))||(et=document.querySelector(`[data-group-target-cat="${CSS.escape(xn)}"]`))==null||et.classList.remove("active")}(Bt[t]??[]).filter(xn=>i.members.some(Vo=>Ye(Vo,xn))).length===0&&Be.length===0&&((Wt=document.querySelector('[data-group-target="all"]'))==null||Wt.classList.add("active"))}},$e=()=>{if(!g||!i)return;const ce=(Bt[t]??[]).filter(Be=>i.members.some(Le=>Ye(Le,Be))),Ke=(It[t]??[]).map(Be=>{const Le=W.find(et=>et.id===Be);return Le?{id:Le.id,label:Le.label}:null}).filter(Be=>!!Be);g.textContent=xy(p.value,ce,A,P,q,Ke)},Ae=()=>{re=[],te=-1,Z=0,d&&(d.hidden=!0,d.innerHTML="")},V=ce=>{const Ke=re[ce];if(!Ke||te<0)return;const Be=p.selectionStart??p.value.length,Le=p.value,et=`@${Ke.insert} `,Wt=Le.slice(0,te)+et+Le.slice(Be);p.value=Wt,Ft[t]=Wt;const _a=te+et.length;p.setSelectionRange(_a,_a),Ae(),_e(),$e()},se=()=>{var Ke;if(!d||re.length===0){Ae();return}Z>=re.length&&(Z=0),Z<0&&(Z=re.length-1);let ce="";d.innerHTML=re.map((Be,Le)=>{let et="";return Be.groupLabel&&Be.groupLabel!==ce&&(ce=Be.groupLabel,et=`<div class="group-mention-group-title">${r(Be.groupLabel)}</div>`),`
            ${et}
            <button
              class="group-mention-item ${Le===Z?"active":""}"
              data-mention-idx="${Le}"
              type="button"
            >
              <span class="group-mention-item-label">@${r(Be.label)}</span>
              <span class="group-mention-item-sub">${r(Be.sub)}</span>
            </button>
          `}).join(""),d.hidden=!1,d.querySelectorAll("[data-mention-idx]").forEach(Be=>{Be.addEventListener("mousedown",Le=>{Le.preventDefault();const et=Number(Be.dataset.mentionIdx??"-1");et>=0&&V(et)})}),(Ke=d.querySelector(".group-mention-item.active"))==null||Ke.scrollIntoView({block:"nearest"})},Ee=()=>{if(!d||K.length===0){Ae();return}const ce=p.selectionStart??p.value.length,Ke=xe(p.value,ce);if(!Ke){Ae();return}const Be=Ke.query.trim().toLowerCase(),Le=K.filter(et=>!Be||et.label.toLowerCase().includes(Be)||et.sub.toLowerCase().includes(Be));if(Le.length===0){Ae();return}te=Ke.start,re=Le,Z=0,se()},Ce=X(p,document.querySelector("#group-slash-menu"),ce=>{Ft[t]=ce,lo(p)});lo(p),p.addEventListener("input",()=>{Ft[t]=p.value,lo(p),_e(),$e(),Ee()}),p.addEventListener("click",()=>{Ee()}),p.addEventListener("blur",()=>{window.setTimeout(Ae,120)});const je=ce=>{var Le;const Ke=Kr(ce.clipboardData);if(Ke.length>0){ce.preventDefault(),T(Ke);return}if(!(((Le=ce.clipboardData)==null?void 0:Le.getData("text/plain"))??"")&&e.activeGroupId&&!le(e.platform)){const et=e.activeGroupId;L(va,et,Wt=>{b&&(b.notice=Wt)})}},Oe=p.closest(".group-chat-stage");Rb(Oe,ce=>{T(ce)}),p.addEventListener("paste",je),gi=je,p.addEventListener("keydown",ce=>{if(d&&!d.hidden&&re.length>0){if(ce.key==="ArrowDown"){ce.preventDefault(),Z=(Z+1)%re.length,se();return}if(ce.key==="ArrowUp"){ce.preventDefault(),Z=(Z-1+re.length)%re.length,se();return}if(ce.key==="Enter"&&!an(ce)||ce.key==="Tab"){ce.preventDefault(),V(Z);return}if(ce.key==="Escape"){ce.preventDefault(),ce.stopPropagation(),Ae();return}}Ce.handleKeyDown(ce)||ce.key==="Enter"&&!an(ce)&&(!ce.shiftKey||ce.metaKey||ce.ctrlKey)&&(ce.preventDefault(),Q())})}p==null||p.addEventListener("blur",()=>{sl&&(sl=!1,requestAnimationFrame(()=>{var t;!Oa&&((t=document.activeElement)==null?void 0:t.id)!=="group-chat-input"&&M()}))}),(mc=document.querySelector("#group-send-btn"))==null||mc.addEventListener("click",()=>{Q()}),(vc=document.querySelector("#theme-toggle-btn"))==null||vc.addEventListener("click",()=>{Fb()});const S=async(t="general")=>{if(a.kind!=="none")return;const i=e.settings.browserBridge,d={kind:"settings",tab:t,minimizeToTray:e.settings.minimizeToTray,preventSleep:!!e.settings.preventSleep,telemetryEnabled:e.settings.telemetryEnabled??!0,diagSummary:"",diagPreview:null,diagBusy:!1,diagResult:null,diagError:null,globalShortcut:e.settings.globalShortcut,autoApprove:!!e.settings.autoApprove,isolateSameProxyKeepAlive:!!e.settings.isolateSameProxyKeepAlive,maxWarmDesktopViews:Math.max(2,Math.min(24,e.settings.maxWarmDesktopViews??10)),idleReclaimMins:Math.max(0,Math.min(180,e.settings.idleReclaimMins??30)),silentSyncIntervalMins:e.settings.silentSyncIntervalMins??15,enableProtocolTransport:e.settings.enableProtocolTransport??!0,uiZoomPercent:ma(e.settings.uiZoomPercent),downloadDirectory:e.settings.downloadDirectory??"",replyNotificationEnabled:e.settings.replyNotificationEnabled??!0,replySoundEnabled:e.settings.replySoundEnabled??!0,replySoundPreset:Rs(e.settings.replySoundPreset).id,replySoundVolume:Math.max(10,Math.min(100,e.settings.replySoundVolume??85)),replySoundCustomName:e.settings.replySoundCustomName??null,replySoundCustomDataUrl:e.settings.replySoundCustomDataUrl??null,clearReplySoundCustom:!1,notifyOnlyWhenBackground:!!e.settings.notifyOnlyWhenBackground,bridgeEnabled:!!(i!=null&&i.enabled),bridgePort:i!=null&&i.port&&i.port>=1024?i.port:17865,bridgeMaxSteps:i!=null&&i.maxAgentSteps&&i.maxAgentSteps>=1?i.maxAgentSteps:12,bridgeRequireApproval:(i==null?void 0:i.requireApprovalForSensitive)??!0,bridgeStatus:null,bridgeSaving:!1,bridgeMessage:null,imStatuses:[],imEditing:null,imSaving:!1,imMessage:null,imWechatQr:null,imWechatQrStatus:null,imWechatQrPolling:!1,translationEngine:e.settings.translationEngine||"free",translationTargetLang:e.settings.translationTargetLang||"zh-CN",translationSecondaryLang:e.settings.translationSecondaryLang||"en",translationMuseUuids:[...e.settings.translationMuseUuids??[]]};await ue(d),le(e.platform)||(O("get_browser_bridge_status").then(g=>{a===d&&a.kind==="settings"&&(a.bridgeStatus=g,M())}).catch(()=>{}),O("get_im_channel_statuses").then(g=>{a===d&&a.kind==="settings"&&(a.imStatuses=g,M())}).catch(()=>{}),Qw(d))};(gc=document.querySelector("#settings-btn"))==null||gc.addEventListener("click",()=>{S()}),document.querySelectorAll("[data-open-im-settings]").forEach(t=>{t.addEventListener("click",()=>{S("integrations")})}),document.querySelectorAll("[data-settings-tab]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="settings"||a.saving)return;const i=t.dataset.settingsTab;if(!i||a.tab===i)return;a.tab=i,Ni[".settings-tab-body"]=0,M();const d=document.querySelector(".settings-tab-body");d&&(d.scrollTop=0)})}),(bc=document.querySelector("#modal-language-select"))==null||bc.addEventListener("change",t=>{var d;const i=t.currentTarget.value;i!=="zh-CN"&&i!=="en"||(qy(i),bh(),B(),(d=document.querySelector("#modal-language-select"))==null||d.focus({preventScroll:!0}))}),(fc=document.querySelector("#modal-pick-download-directory"))==null||fc.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="settings"||t.saving||t.pickingDownloadDirectory)){t.pickingDownloadDirectory=!0,t.error=void 0,B();try{const i=await O("pick_download_directory",{currentDirectory:t.downloadDirectory||null});i&&(t.downloadDirectory=i)}catch(i){t.error=String(i)}finally{t.pickingDownloadDirectory=!1,a===t&&B()}}}),(hc=document.querySelector("#modal-reset-download-directory"))==null||hc.addEventListener("click",()=>{a.kind!=="settings"||a.saving||a.pickingDownloadDirectory||(a.downloadDirectory="",a.error=void 0,B())});const N=t=>{const i=document.querySelector("#modal-ui-zoom-slider");i&&(i.value=String(t));const d=document.querySelector("#modal-ui-zoom-pct");d&&(d.textContent=`${t}%`),document.querySelectorAll("[data-ui-zoom-preset]").forEach(g=>{g.classList.toggle("active",Number(g.dataset.uiZoomPreset)===t)})};if((yc=document.querySelector("#modal-ui-zoom-slider"))==null||yc.addEventListener("input",t=>{if(a.kind!=="settings")return;const i=ma(Number(t.currentTarget.value));a.uiZoomPercent=i,N(i),wi(i,!1)}),document.querySelectorAll("[data-ui-zoom-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="settings"||a.saving)return;const i=ma(Number(t.dataset.uiZoomPreset));a.uiZoomPercent=i,N(i),wi(i,!1)})}),($c=document.querySelector("#modal-ui-zoom-reset-btn"))==null||$c.addEventListener("click",()=>{a.kind!=="settings"||a.saving||(a.uiZoomPercent=100,N(100),wi(100,!1))}),(wc=document.querySelector("#open-account-btn"))==null||wc.addEventListener("click",()=>{s()}),(kc=document.querySelector("#sync-btn"))==null||kc.addEventListener("click",()=>{l()}),a.kind==="account"){const t=async d=>{var A;const g=St;d.devicesBusy=!0,M();try{const P=await O("account_list_devices"),q=await O("get_manager_state");if(g!==St||!((A=q.cloudAccount)!=null&&A.loggedIn))return;b=q,a===d&&(d.devices=P.devices,d.maxDevices=P.maxDevices)}catch(P){if(g!==St)return;a===d&&(d.error=String(P))}finally{g===St&&a===d&&(d.devicesBusy=!1,M())}},i=async()=>{var re,te;const d=a;if(d.kind!=="account"||d.busy)return;const g=d.username.trim(),A=d.password,P=d.authTab==="register";if(!g){d.error=u("请输入用户名"),M();return}if(!A){d.error=u("请输入密码"),M();return}if(P&&A!==d.confirmPassword){d.error=u("两次输入的密码不一致"),M();return}const W=!!!((re=b==null?void 0:b.officialServerUrl)!=null&&re.trim())||d.showAdvancedServer?d.serverUrl.trim()||null:((te=b==null?void 0:b.officialServerUrl)==null?void 0:te.trim())||null,K=++St;d.busy=!0,d.error=void 0,d.hint=void 0,M();try{if(b=await O("account_auth",{serverUrl:W,username:g,password:A,inviteCode:P&&d.inviteCode.trim()?d.inviteCode.trim():null,isRegister:P}),K!==St||(Xe(b),await Dn(!0),K!==St))return;a===d&&(d.password="",d.confirmPassword="",d.inviteCode="",d.hint=u(P?"注册并登录成功":"登录成功"),d.busy=!1,await t(d))}catch(Z){a===d&&(d.busy=!1,d.error=String(Z),M())}};document.querySelectorAll("[data-account-auth-tab]").forEach(d=>{d.addEventListener("click",()=>{if(a.kind!=="account"||a.busy)return;const g=d.dataset.accountAuthTab==="register"?"register":"login";a.authTab=g,a.error=void 0,a.hint=void 0,M()})}),(xc=document.querySelector("#account-toggle-server-btn"))==null||xc.addEventListener("click",()=>{a.kind!=="account"||a.busy||(a.showAdvancedServer=!a.showAdvancedServer,M())}),(Sc=document.querySelector("#account-username-input"))==null||Sc.addEventListener("input",d=>{a.kind==="account"&&(a.username=d.currentTarget.value,a.error=void 0)}),(Ic=document.querySelector("#account-password-input"))==null||Ic.addEventListener("input",d=>{a.kind==="account"&&(a.password=d.currentTarget.value,a.error=void 0)}),(Ac=document.querySelector("#account-password-confirm-input"))==null||Ac.addEventListener("input",d=>{a.kind==="account"&&(a.confirmPassword=d.currentTarget.value,a.error=void 0)}),(Cc=document.querySelector("#account-invite-input"))==null||Cc.addEventListener("input",d=>{a.kind==="account"&&(a.inviteCode=d.currentTarget.value,a.error=void 0)}),(Ec=document.querySelector("#account-server-url-input"))==null||Ec.addEventListener("input",d=>{a.kind==="account"&&(a.serverUrl=d.currentTarget.value,a.error=void 0)}),(Pc=document.querySelector("#account-pro-code-input"))==null||Pc.addEventListener("input",d=>{a.kind==="account"&&(a.proCode=d.currentTarget.value,a.error=void 0)}),["#account-username-input","#account-password-input","#account-password-confirm-input","#account-invite-input","#account-server-url-input"].forEach(d=>{var g;(g=document.querySelector(d))==null||g.addEventListener("keydown",A=>{A.key==="Enter"&&!an(A)&&(A.preventDefault(),i())})}),(Dc=document.querySelector("#account-auth-submit-btn"))==null||Dc.addEventListener("click",()=>{i()}),(Lc=document.querySelector("#account-refresh-btn"))==null||Lc.addEventListener("click",()=>{const d=a;if(d.kind!=="account"||d.devicesBusy)return;const g=St;d.error=void 0,d.hint=void 0,Dn(!0).then(()=>{if(g===St&&a===d)return t(d)})}),(Mc=document.querySelector("#account-pro-activate-btn"))==null||Mc.addEventListener("click",async()=>{const d=a;if(d.kind!=="account"||d.proBusy)return;const g=d.proCode.trim();if(!g){d.error=u("请输入 Pro 兑换码或授权码"),M();return}d.proBusy=!0,d.error=void 0,d.hint=void 0,M();try{We=await O("plugin:pro|activate_pro_license",{token:g}),Eo=!0,b=await O("account_refresh_profile"),a===d&&(d.proCode="",d.hint=u("Pro 会员授权激活成功"),await t(d))}catch(A){a===d&&(d.error=String(A))}finally{a===d&&(d.proBusy=!1,M())}}),(Tc=document.querySelector("#account-pro-unbind-btn"))==null||Tc.addEventListener("click",async()=>{const d=a;if(!(d.kind!=="account"||d.proBusy)){d.proBusy=!0,d.error=void 0,d.hint=void 0,M();try{We=await O("plugin:pro|clear_pro_license"),a===d&&(d.hint=u("已解除本机授权绑定"))}catch(g){a===d&&(d.error=String(g))}finally{a===d&&(d.proBusy=!1,M())}}}),(qc=document.querySelector("#account-open-sync-btn"))==null||qc.addEventListener("click",async()=>{await ue({kind:"none"}),await l()}),document.querySelectorAll("[data-account-revoke-device]").forEach(d=>{d.addEventListener("click",async()=>{const g=a,A=d.dataset.accountRevokeDevice||"";if(!(g.kind!=="account"||!A||g.revokingDeviceId)){g.revokingDeviceId=A,g.error=void 0,g.hint=void 0,M();try{const P=await O("account_revoke_device",{deviceId:A});b=await O("get_manager_state"),a===g&&(g.devices=P,g.hint=u("已下线指定设备"))}catch(P){a===g&&(g.error=String(P))}finally{a===g&&(g.revokingDeviceId=null,M())}}})}),(_c=document.querySelector("#account-logout-btn"))==null||_c.addEventListener("click",async()=>{const d=a;if(!(d.kind!=="account"||d.busy)){St+=1,d.busy=!0,d.devicesBusy=!1,d.error=void 0,d.hint=void 0,M();try{b=await O("account_logout"),Xe(b),await Dn(!1),a===d&&(d.devices=null,d.password="",d.confirmPassword="",d.inviteCode="",d.hint=u("已退出当前账号"))}catch(g){a===d&&(d.error=String(g))}finally{a===d&&(d.busy=!1,M())}}})}(Bc=document.querySelector("#sync-account-picker-toggle"))==null||Bc.addEventListener("click",()=>{a.kind==="sync"&&(a.accountPickerExpanded=!a.accountPickerExpanded,M())}),(Nc=document.querySelector("#sync-account-select-all"))==null||Nc.addEventListener("click",()=>{a.kind==="sync"&&(a.selectedAccountKeys=e.accounts.map(t=>`${t.providerId}:${t.uuid}`),a.error=void 0,M())}),(Rc=document.querySelector("#sync-account-select-none"))==null||Rc.addEventListener("click",()=>{a.kind==="sync"&&(a.selectedAccountKeys=[],a.error=void 0,M())}),document.querySelectorAll(".sync-account-pick-cb").forEach(t=>{t.addEventListener("change",i=>{if(a.kind!=="sync")return;const d=i.currentTarget,g=(d.dataset.accountKey||"").trim();if(!g)return;const A=g.toLowerCase(),P=a.selectedAccountKeys.filter(W=>W.toLowerCase()!==A);d.checked&&P.push(g),a.selectedAccountKeys=P,a.error=void 0;const q=document.querySelector("#sync-account-picker-count");if(q){const W=new Set(P.map(te=>te.toLowerCase())),K=e.accounts.length,re=e.accounts.filter(te=>W.has(`${te.providerId}:${te.uuid}`.toLowerCase())).length;q.textContent=re===K?u("同步 / 导出账号：全部 {0} 个",K):u("同步 / 导出账号：已选 {0} / {1} 个",re,K)}})}),(Uc=document.querySelector("#sync-full-config-toggle"))==null||Uc.addEventListener("change",t=>{var g,A;const i=a;if(i.kind!=="sync")return;const d=!!t.currentTarget.checked;i.includeFullConfig=d,i.webdavAutoIncludeFullConfig=d;try{localStorage.setItem(Jr,d?"1":"0")}catch{}if(d){i.includeProxy=!0,i.webdavAutoIncludeProxy=!0;try{localStorage.setItem(oi,"1")}catch{}}i.error=void 0,i.copyHint=void 0,((g=e.settings.webdav)==null?void 0:g.provider)==="self_hosted"&&((A=e.settings.webdav)!=null&&A.authToken)&&O("update_cloud_sync_config",{config:_(i),syncPassphrase:i.webdavSyncPassDraft,autoSyncEnabled:i.selfHostedRealtimeEnabled,autoPullOnStartup:!0,autoPushOnAuth:!0,autoPullOnResume:!0,autoPushIntervalMins:i.webdavAutoIntervalMins,autoIncludeProxy:i.includeProxy,autoIncludeFullConfig:d}).then(P=>{b=P,Xe(b)}).catch(()=>{}),M()}),(Hc=document.querySelector("#sync-include-proxy-toggle"))==null||Hc.addEventListener("change",t=>{var A,P;const i=a;if(i.kind!=="sync")return;const d=!!t.currentTarget.checked;i.includeProxy=d,i.webdavAutoIncludeProxy=d;try{localStorage.setItem(oi,d?"1":"0")}catch{}const g=document.querySelector("#sync-webdav-auto-proxy");g&&(g.checked=d),i.error=void 0,i.copyHint=void 0,((A=e.settings.webdav)==null?void 0:A.provider)==="self_hosted"&&((P=e.settings.webdav)!=null&&P.authToken)&&O("update_cloud_sync_config",{config:_(i),syncPassphrase:i.webdavSyncPassDraft,autoSyncEnabled:i.selfHostedRealtimeEnabled,autoPullOnStartup:!0,autoPushOnAuth:!0,autoPullOnResume:!0,autoPushIntervalMins:i.webdavAutoIntervalMins,autoIncludeProxy:d,autoIncludeFullConfig:i.includeFullConfig}).then(q=>{b=q,Xe(b)}).catch(()=>{})}),(Oc=document.querySelector("#sync-relay-toggle"))==null||Oc.addEventListener("change",t=>{a.kind==="sync"&&(a.relayEnabled=!!t.currentTarget.checked,a.error=void 0,a.copyHint=void 0,M())}),(Gc=document.querySelector("#sync-relay-url"))==null||Gc.addEventListener("input",t=>{if(a.kind!=="sync")return;const i=t.currentTarget.value;a.relayUrlDraft=i;try{const d=i.trim();d?localStorage.setItem("maam_sync_relay_url",d):localStorage.removeItem("maam_sync_relay_url")}catch{}a.error=void 0}),(Wc=document.querySelector("#sync-tab-lan"))==null||Wc.addEventListener("click",()=>{a.kind==="sync"&&(a.tab="lan",a.error=void 0,a.copyHint=void 0,a.webdavHint=void 0,M())}),(Fc=document.querySelector("#sync-tab-webdav"))==null||Fc.addEventListener("click",()=>{a.kind==="sync"&&(a.tab="webdav",a.error=void 0,a.copyHint=void 0,a.webdavHint=void 0,M())}),(jc=document.querySelector("#sync-tab-file"))==null||jc.addEventListener("click",()=>{a.kind==="sync"&&(a.tab="file",a.error=void 0,a.copyHint=void 0,a.webdavHint=void 0,M())});const _=t=>{var d,g;const i=t.cloudMode==="official"&&((d=e.cloudAccount)!=null&&d.loggedIn)&&e.cloudAccount.isOfficial?e.cloudAccount:null;return i?{provider:"self_hosted",url:i.serverUrl,username:i.username,password:"",filename:t.webdavFilenameDraft.trim()||null,authHeaderName:"",authToken:t.cloudAuthTokenDraft.trim()||((g=e.settings.webdav)==null?void 0:g.authToken)||"",gistId:"",slotId:t.cloudSlotIdDraft.trim()||"default",syncRealtimeEnabled:t.selfHostedRealtimeEnabled}:{provider:t.cloudProvider,url:t.webdavUrlDraft.trim(),username:t.webdavUserDraft.trim(),password:t.webdavPassDraft,filename:t.webdavFilenameDraft.trim()||null,authHeaderName:t.cloudAuthHeaderDraft.trim(),authToken:t.cloudAuthTokenDraft.trim(),gistId:t.cloudGistIdDraft.trim(),slotId:t.cloudSlotIdDraft.trim()||"default",syncRealtimeEnabled:t.selfHostedRealtimeEnabled}},U=(t,i)=>{var K;const d=i.settings.webdav;if(!d)return;const g=af(d.provider),A=g==="webdav"?"webdav":jb(i)?"official":"self_hosted",P=A==="official"&&((K=i.cloudAccount)!=null&&K.loggedIn)?i.cloudAccount:null;t.cloudMode=A,t.cloudProvider=g,t.cloudDraftsByProvider={},t.webdavUrlDraft=P?P.serverUrl:d.url??"",t.webdavUserDraft=P?P.username:d.username??"",t.webdavPassDraft=d.password??"",t.webdavFilenameDraft=d.filename||"maam-sync.maam",t.cloudAuthHeaderDraft=d.authHeaderName??"",t.cloudAuthTokenDraft=d.authToken??"",t.cloudGistIdDraft=d.gistId??"",t.cloudSlotIdDraft=d.slotId||"default",t.webdavSyncPassDraft=d.syncPassphrase??"",t.webdavAutoEnabled=!!d.autoSyncEnabled,t.webdavAutoPullStartup=d.autoPullOnStartup??!0,t.cloudAutoPushOnAuth=d.autoPushOnAuth??!0,t.cloudAutoPullOnResume=d.autoPullOnResume??!0,t.webdavAutoIntervalMins=d.autoPushIntervalMins??15;const q=of(!!d.autoIncludeFullConfig),W=nf(!!d.autoIncludeProxy);t.webdavAutoIncludeFullConfig=q,t.includeFullConfig=q,t.webdavAutoIncludeProxy=q?!0:W,t.includeProxy=q?!0:W,t.selfHostedRealtimeEnabled=d.syncRealtimeEnabled??!0};document.querySelectorAll("[data-cloud-mode]").forEach(t=>{t.addEventListener("click",()=>{var q,W,K,re,te,Z;if(a.kind!=="sync")return;const i=t.dataset.cloudMode,d=i==="official"||i==="webdav"||i==="self_hosted"?i:"webdav";if(d===a.cloudMode)return;a.cloudDraftsByProvider??(a.cloudDraftsByProvider={}),a.cloudDraftsByProvider[a.cloudMode]={url:a.webdavUrlDraft,username:a.webdavUserDraft,password:a.webdavPassDraft,filename:a.webdavFilenameDraft,authHeaderName:a.cloudAuthHeaderDraft,authToken:a.cloudAuthTokenDraft,gistId:a.cloudGistIdDraft,slotId:a.cloudSlotIdDraft};const g=((q=e.settings.webdav)==null?void 0:q.provider)??"webdav",A=d==="webdav"?"webdav":"self_hosted",P=a.cloudDraftsByProvider[d]??(d==="official"&&((W=e.cloudAccount)!=null&&W.loggedIn)?{url:e.cloudAccount.serverUrl,username:e.cloudAccount.username,password:"",filename:((K=e.settings.webdav)==null?void 0:K.filename)||"maam-sync.maam",authHeaderName:"",authToken:((re=e.settings.webdav)==null?void 0:re.authToken)??"",gistId:"",slotId:((te=e.settings.webdav)==null?void 0:te.slotId)||"default"}:A===g&&e.settings.webdav&&!(d==="self_hosted"&&((Z=e.cloudAccount)!=null&&Z.loggedIn)&&e.cloudAccount.isOfficial&&yh(e.settings.webdav.url,e.cloudAccount.serverUrl))?{url:e.settings.webdav.url??"",username:e.settings.webdav.username??"",password:e.settings.webdav.password??"",filename:e.settings.webdav.filename||"maam-sync.maam",authHeaderName:e.settings.webdav.authHeaderName??"",authToken:e.settings.webdav.authToken??"",gistId:e.settings.webdav.gistId??"",slotId:e.settings.webdav.slotId||"default"}:{url:"",username:"",password:"",filename:"maam-sync.maam",authHeaderName:"",authToken:"",gistId:"",slotId:"default"});a.cloudMode=d,a.cloudProvider=A,a.webdavUrlDraft=P.url,a.webdavUserDraft=P.username,a.webdavPassDraft=P.password,a.webdavFilenameDraft=P.filename,a.cloudAuthHeaderDraft=P.authHeaderName,a.cloudAuthTokenDraft=P.authToken,a.cloudGistIdDraft=P.gistId,a.cloudSlotIdDraft=P.slotId,a.cloudConfigQr=null,a.webdavHint=void 0,a.error=void 0,M()})}),(Vc=document.querySelector("#sync-webdav-url"))==null||Vc.addEventListener("input",t=>{a.kind==="sync"&&(a.webdavUrlDraft=t.currentTarget.value,a.error=void 0,a.webdavHint=void 0)}),(Kc=document.querySelector("#sync-webdav-user"))==null||Kc.addEventListener("input",t=>{a.kind==="sync"&&(a.webdavUserDraft=t.currentTarget.value,a.error=void 0)}),(zc=document.querySelector("#sync-webdav-pass"))==null||zc.addEventListener("input",t=>{a.kind==="sync"&&(a.webdavPassDraft=t.currentTarget.value,a.error=void 0)}),(Qc=document.querySelector("#sync-webdav-filename"))==null||Qc.addEventListener("input",t=>{a.kind==="sync"&&(a.webdavFilenameDraft=t.currentTarget.value,a.error=void 0)}),(Zc=document.querySelector("#sync-cloud-header"))==null||Zc.addEventListener("input",t=>{a.kind==="sync"&&(a.cloudAuthHeaderDraft=t.currentTarget.value,a.error=void 0)}),(Jc=document.querySelector("#sync-cloud-token"))==null||Jc.addEventListener("input",t=>{a.kind==="sync"&&(a.cloudAuthTokenDraft=t.currentTarget.value,a.error=void 0)}),(Yc=document.querySelector("#sync-cloud-gist-id"))==null||Yc.addEventListener("input",t=>{a.kind==="sync"&&(a.cloudGistIdDraft=t.currentTarget.value,a.error=void 0)}),(Xc=document.querySelector("#sync-cloud-slot"))==null||Xc.addEventListener("input",t=>{a.kind==="sync"&&(a.cloudSlotIdDraft=t.currentTarget.value,a.error=void 0)}),(eu=document.querySelector("#sync-webdav-sync-pass"))==null||eu.addEventListener("input",t=>{if(a.kind!=="sync")return;a.webdavSyncPassDraft=t.currentTarget.value;const i=document.querySelector("#sync-sh-e2ee-pass");i&&i.value!==a.webdavSyncPassDraft&&(i.value=a.webdavSyncPassDraft),a.error=void 0}),document.querySelectorAll("[data-sh-auth-mode]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="sync")return;const i=t.dataset.shAuthMode==="register"?"register":"login";a.selfHostedAuthMode!==i&&(a.selfHostedAuthMode=i,a.error=void 0,M())})}),(tu=document.querySelector("#sync-sh-pass"))==null||tu.addEventListener("input",t=>{a.kind==="sync"&&(a.selfHostedPassDraft=t.currentTarget.value,a.error=void 0)}),(au=document.querySelector("#sync-sh-invite"))==null||au.addEventListener("input",t=>{a.kind==="sync"&&(a.selfHostedInviteDraft=t.currentTarget.value,a.error=void 0)}),(nu=document.querySelector("#sync-sh-e2ee-pass"))==null||nu.addEventListener("input",t=>{if(a.kind!=="sync")return;a.webdavSyncPassDraft=t.currentTarget.value;const i=document.querySelector("#sync-webdav-sync-pass");i&&i.value!==a.webdavSyncPassDraft&&(i.value=a.webdavSyncPassDraft),a.error=void 0}),(ou=document.querySelector("#sync-sh-realtime"))==null||ou.addEventListener("change",t=>{a.kind==="sync"&&(a.selfHostedRealtimeEnabled=t.currentTarget.checked)}),(iu=document.querySelector("#sync-sh-submit-btn"))==null||iu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.selfHostedAuthBusy)){t.selfHostedAuthBusy=!0,t.error=void 0,t.webdavHint=void 0,M();try{b=await O("self_hosted_sync_auth",{url:t.webdavUrlDraft.trim(),username:t.webdavUserDraft.trim(),password:t.selfHostedPassDraft,inviteCode:t.selfHostedAuthMode==="register"&&t.selfHostedInviteDraft.trim()?t.selfHostedInviteDraft.trim():null,syncPassphrase:t.webdavSyncPassDraft,isRegister:t.selfHostedAuthMode==="register",syncRealtimeEnabled:t.selfHostedRealtimeEnabled}),Xe(b),a===t&&(U(t,b),t.selfHostedPassDraft="",t.selfHostedInviteDraft="",t.webdavHint=t.selfHostedAuthMode==="register"?u("自建同步账号注册并连接成功"):u("自建同步账号登录成功"))}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.selfHostedAuthBusy=!1,M())}}}),(su=document.querySelector("#sync-sh-pull-events-btn"))==null||su.addEventListener("click",async()=>{var i;const t=a;if(!(t.kind!=="sync"||t.selfHostedPullEventsBusy)){t.selfHostedPullEventsBusy=!0,t.error=void 0,t.webdavHint=void 0,M();try{b=await O("self_hosted_sync_pull_events_now"),Xe(b),a===t&&(t.webdavHint=((i=b.settings.webdav)==null?void 0:i.lastSyncStatus)||u("实时消息同步完成"))}catch(d){a===t&&(t.error=String(d))}finally{a===t&&(t.selfHostedPullEventsBusy=!1,M())}}}),(ru=document.querySelector("#sync-sh-devices-btn"))==null||ru.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.selfHostedDevicesBusy)){if(t.selfHostedDevicesOpen&&t.selfHostedDevices){t.selfHostedDevicesOpen=!1,M();return}t.selfHostedDevicesBusy=!0,t.error=void 0,M();try{const i=await O("self_hosted_sync_list_devices");a===t&&(t.selfHostedDevices=i,t.selfHostedDevicesOpen=!0)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.selfHostedDevicesBusy=!1,M())}}}),document.querySelectorAll("[data-revoke-device]").forEach(t=>{t.addEventListener("click",async()=>{const i=a,d=t.dataset.revokeDevice||"";if(!(i.kind!=="sync"||!d||i.selfHostedRevokingId)){i.selfHostedRevokingId=d,i.error=void 0,M();try{const g=await O("self_hosted_sync_revoke_device",{deviceId:d});b=await O("get_manager_state"),Xe(b),a===i&&(i.selfHostedDevices=g,g.length===0&&(i.selfHostedDevicesOpen=!1,U(i,b)),i.webdavHint=u("已踢出指定设备"))}catch(g){a===i&&(i.error=String(g))}finally{a===i&&(i.selfHostedRevokingId=null,M())}}})}),(lu=document.querySelector("#sync-sh-logout-btn"))==null||lu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.selfHostedLogoutBusy)){t.selfHostedLogoutBusy=!0,t.error=void 0,M();try{b=await O("self_hosted_sync_logout"),Xe(b),a===t&&(U(t,b),t.selfHostedDevices=null,t.selfHostedDevicesOpen=!1,t.webdavHint=u("已退出自建同步账号"))}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.selfHostedLogoutBusy=!1,M())}}}),(du=document.querySelector("#sync-webdav-test-btn"))==null||du.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.webdavTestBusy)){t.webdavTestBusy=!0,t.error=void 0,t.webdavHint=void 0,M();try{const i=await O("test_cloud_sync",{config:_(t)});a===t&&(i.resolvedGistId&&!t.cloudGistIdDraft.trim()&&(t.cloudGistIdDraft=i.resolvedGistId),t.webdavHint=i.message)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.webdavTestBusy=!1,M())}}}),(cu=document.querySelector("#sync-webdav-push-btn"))==null||cu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.webdavPushBusy||t.webdavPullBusy)){if(((b==null?void 0:b.accounts.length)??0)>0&&t.selectedAccountKeys.length===0){t.error=u("请至少选择一个要同步的账号"),M();return}t.webdavPushBusy=!0,t.error=void 0,t.webdavHint=void 0,t.importSummary=null,M();try{const i=await O("push_cloud_sync",{config:_(t),passphrase:t.webdavSyncPassDraft,includeProxy:t.includeProxy,accountKeys:t.selectedAccountKeys,includeFullConfig:t.includeFullConfig});if(a===t){const d=Math.max(1,Math.round(i.sizeBytes/1024)),g=i.resolvedGistId&&!t.cloudGistIdDraft.trim()?u("（已自动创建私有 Gist：{0}）",i.resolvedGistId):"";i.resolvedGistId&&(t.cloudGistIdDraft=i.resolvedGistId),t.webdavHint=u("已加密上传 {0} 个账号（含 {1} 个登录态，约 {2} KB）",i.accountCount,i.cookieAccountCount,d)+g}}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.webdavPushBusy=!1,M())}}}),(uu=document.querySelector("#sync-webdav-pull-btn"))==null||uu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.webdavPullBusy||t.webdavPushBusy)){t.webdavPullBusy=!0,t.error=void 0,t.webdavHint=void 0,t.importSummary=null,M();try{const i=await O("pull_cloud_sync",{config:_(t),passphrase:t.webdavSyncPassDraft,includeProxy:t.includeProxy,includeFullConfig:t.includeFullConfig});b=i.snapshot,Xe(b),a===t&&(t.importSummary=i.summary)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.webdavPullBusy=!1,M())}}}),(pu=document.querySelector("#sync-webdav-auto-enabled"))==null||pu.addEventListener("change",t=>{a.kind==="sync"&&(a.webdavAutoEnabled=t.currentTarget.checked)}),(mu=document.querySelector("#sync-webdav-auto-pull"))==null||mu.addEventListener("change",t=>{a.kind==="sync"&&(a.webdavAutoPullStartup=t.currentTarget.checked)}),(vu=document.querySelector("#sync-cloud-auto-push-auth"))==null||vu.addEventListener("change",t=>{a.kind==="sync"&&(a.cloudAutoPushOnAuth=t.currentTarget.checked)}),(gu=document.querySelector("#sync-cloud-auto-pull-resume"))==null||gu.addEventListener("change",t=>{a.kind==="sync"&&(a.cloudAutoPullOnResume=t.currentTarget.checked)}),(bu=document.querySelector("#sync-webdav-auto-proxy"))==null||bu.addEventListener("change",t=>{if(a.kind!=="sync")return;const i=t.currentTarget.checked;a.webdavAutoIncludeProxy=i,a.includeProxy=i;try{localStorage.setItem(oi,i?"1":"0")}catch{}const d=document.querySelector("#sync-include-proxy-toggle");d&&(d.checked=i)}),(fu=document.querySelector("#sync-webdav-auto-full"))==null||fu.addEventListener("change",t=>{if(a.kind!=="sync")return;const i=t.currentTarget.checked;a.webdavAutoIncludeFullConfig=i,a.includeFullConfig=i;try{localStorage.setItem(Jr,i?"1":"0")}catch{}if(i){a.includeProxy=!0,a.webdavAutoIncludeProxy=!0;try{localStorage.setItem(oi,"1")}catch{}}M()}),(hu=document.querySelector("#sync-webdav-auto-interval"))==null||hu.addEventListener("change",t=>{a.kind==="sync"&&(a.webdavAutoIntervalMins=Number(t.currentTarget.value)||15)}),(yu=document.querySelector("#sync-webdav-auto-save-btn"))==null||yu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.webdavAutoSaving)){t.webdavAutoSaving=!0,t.error=void 0,t.webdavHint=void 0,M();try{const i=t.cloudMode!=="webdav";b=await O("update_cloud_sync_config",{config:_(t),syncPassphrase:t.webdavSyncPassDraft,autoSyncEnabled:i?t.selfHostedRealtimeEnabled:t.webdavAutoEnabled,autoPullOnStartup:i?!0:t.webdavAutoPullStartup,autoPushOnAuth:i?!0:t.cloudAutoPushOnAuth,autoPullOnResume:i?!0:t.cloudAutoPullOnResume,autoPushIntervalMins:t.webdavAutoIntervalMins,autoIncludeProxy:i?t.includeProxy:t.webdavAutoIncludeProxy,autoIncludeFullConfig:i?t.includeFullConfig:t.webdavAutoIncludeFullConfig}),Xe(b),a===t&&(t.webdavHint=u("同步设置已保存"))}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.webdavAutoSaving=!1,M())}}}),($u=document.querySelector("#sync-cloud-cfg-gen-btn"))==null||$u.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.cloudConfigQrBusy)){t.cloudConfigQrBusy=!0,t.error=void 0,M();try{const i=await O("export_cloud_sync_config_qr",{config:_(t),syncPassphrase:t.webdavSyncPassDraft,autoSyncEnabled:t.webdavAutoEnabled,autoPullOnStartup:t.webdavAutoPullStartup,autoPushOnAuth:t.cloudAutoPushOnAuth,autoPullOnResume:t.cloudAutoPullOnResume,autoPushIntervalMins:t.webdavAutoIntervalMins,autoIncludeProxy:t.webdavAutoIncludeProxy});a===t&&(t.cloudConfigQr=i)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.cloudConfigQrBusy=!1,M())}}}),(wu=document.querySelector("#sync-cloud-cfg-copy-btn"))==null||wu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||!t.cloudConfigQr)){try{await navigator.clipboard.writeText(t.cloudConfigQr.configUri),t.webdavHint=u("已复制配置串")}catch{t.webdavHint=u("复制失败，请手动复制配置串")}M()}}),(ku=document.querySelector("#sync-cloud-cfg-input"))==null||ku.addEventListener("input",t=>{a.kind==="sync"&&(a.cloudConfigImportDraft=t.currentTarget.value,a.error=void 0)});const R=async(t,i)=>{const d=i.trim();if(!d){t.error=u("请先粘贴 maam-cloud-cfg:// 配置串"),M();return}t.cloudConfigImportBusy=!0,t.error=void 0,t.webdavHint=void 0,M();try{b=await O("import_cloud_sync_config_uri",{configUri:d,pullNow:!0}),Xe(b),a===t&&(t.tab="webdav",t.cloudConfigImportDraft="",U(t,b),t.webdavHint=u("已导入云端同步配置并完成首轮同步"))}catch(g){a===t&&(t.error=String(g))}finally{a===t&&(t.cloudConfigImportBusy=!1,M())}};(xu=document.querySelector("#sync-cloud-cfg-import-btn"))==null||xu.addEventListener("click",async()=>{const t=a;t.kind!=="sync"||t.cloudConfigImportBusy||await R(t,t.cloudConfigImportDraft)}),(Su=document.querySelector("#sync-cloud-cfg-scan-btn"))==null||Su.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.cloudConfigImportBusy)){t.cloudConfigImportBusy=!0,t.error=void 0,M();try{const i=await O("scan_sync_qr_code");if(a!==t||i.cancelled)return;const d=(i.content||"").trim();if(!d){t.error=u("未识别到有效的同步二维码内容");return}await R(t,d)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.cloudConfigImportBusy=!1,M())}}}),(Iu=document.querySelector("#sync-lan-share-pass"))==null||Iu.addEventListener("input",t=>{a.kind==="sync"&&(a.lanSharePassDraft=t.currentTarget.value,a.error=void 0)}),(Au=document.querySelector("#sync-lan-pull-addr"))==null||Au.addEventListener("input",t=>{if(a.kind!=="sync")return;const i=t.currentTarget.value;a.lanPullAddrDraft=i;const d=i.indexOf("#");if(i.trim().startsWith("maam-sync://")&&d>0){const g=i.slice(0,d).trim(),A=i.slice(d+1).trim();if(A)try{a.lanPullAddrDraft=g,a.lanPullPassDraft=decodeURIComponent(A),t.currentTarget.value=a.lanPullAddrDraft;const P=document.querySelector("#sync-lan-pull-pass");P&&(P.value=a.lanPullPassDraft)}catch{}}a.error=void 0}),(Cu=document.querySelector("#sync-lan-pull-pass"))==null||Cu.addEventListener("input",t=>{a.kind==="sync"&&(a.lanPullPassDraft=t.currentTarget.value,a.error=void 0)}),(Eu=document.querySelector("#sync-file-export-pass"))==null||Eu.addEventListener("input",t=>{a.kind==="sync"&&(a.fileExportPassDraft=t.currentTarget.value,a.error=void 0)}),(Pu=document.querySelector("#sync-file-import-pass"))==null||Pu.addEventListener("input",t=>{a.kind==="sync"&&(a.fileImportPassDraft=t.currentTarget.value,a.error=void 0)}),(Du=document.querySelector("#sync-file-import-json"))==null||Du.addEventListener("input",t=>{a.kind==="sync"&&(a.fileImportJsonDraft=t.currentTarget.value,a.fileImportFileName=void 0,a.error=void 0)}),(Lu=document.querySelector("#sync-file-picker"))==null||Lu.addEventListener("change",async t=>{var A;const i=a;if(i.kind!=="sync")return;const g=(A=t.currentTarget.files)==null?void 0:A[0];if(g)try{const P=await g.text();if(a!==i)return;i.fileImportFileName=g.name,i.fileImportJsonDraft=P,i.error=void 0,M()}catch(P){if(a!==i)return;i.error=u("读取备份文件失败: {0}",String(P)),M()}}),(Mu=document.querySelector("#sync-lan-start-btn"))==null||Mu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.lanShareBusy)){if(((b==null?void 0:b.accounts.length)??0)>0&&t.selectedAccountKeys.length===0){t.error=u("请至少选择一个要同步的账号"),M();return}t.lanShareBusy=!0,t.error=void 0,t.copyHint=void 0,M();try{const i=t.relayEnabled?await O("start_relay_sync_share",{relayUrl:t.relayUrlDraft.trim()||null,includeProxy:t.includeProxy,accountKeys:t.selectedAccountKeys,includeFullConfig:t.includeFullConfig}):await O("start_lan_sync_share",{passphrase:t.lanSharePassDraft.trim()||null,includeProxy:t.includeProxy,accountKeys:t.selectedAccountKeys,includeFullConfig:t.includeFullConfig});a===t&&(t.lanShareInfo=i)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.lanShareBusy=!1,M())}}}),(Tu=document.querySelector("#sync-lan-stop-btn"))==null||Tu.addEventListener("click",async()=>{const t=a;t.kind==="sync"&&(await O("stop_lan_sync_share").catch(()=>{}),a===t&&(t.lanShareInfo=null,t.copyHint=void 0,M()))}),(qu=document.querySelector("#sync-lan-copy-uri-btn"))==null||qu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||!t.lanShareInfo)){try{await navigator.clipboard.writeText(t.lanShareInfo.syncUri),t.copyHint=u("已复制同步串（可在另一台设备地址栏直接粘贴）")}catch{t.copyHint=u("复制失败，请手动抄录地址与口令")}M()}}),(_u=document.querySelector("#sync-lan-scan-btn"))==null||_u.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.lanScanBusy||t.lanPullBusy)){t.lanScanBusy=!0,t.error=void 0,t.copyHint=void 0,t.importSummary=null,M();try{const i=await O("scan_sync_qr_code");if(a!==t||i.cancelled)return;const d=(i.content||"").trim();if(!d){t.error=u("未识别到有效的同步二维码内容");return}if(d.startsWith("maam-cloud-cfg://")){await R(t,d);return}let g=d,A=t.lanPullPassDraft.trim();const P=d.indexOf("#");if(P>0){g=d.slice(0,P).trim();const W=d.slice(P+1).trim();if(W)try{A=decodeURIComponent(W)}catch{A=W}}if(t.lanPullAddrDraft=g,A&&(t.lanPullPassDraft=A),!A){t.copyHint=u("已识别同步地址，请补充输入口令后点击「拉取并合并」");return}t.lanPullBusy=!0,M();const q=await O("pull_lan_sync_share",{address:g,passphrase:A,includeProxy:t.includeProxy,includeFullConfig:t.includeFullConfig});b=q.snapshot,Xe(b),a===t&&(t.importSummary=q.summary)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.lanScanBusy=!1,t.lanPullBusy=!1,M())}}}),(Bu=document.querySelector("#sync-lan-pull-btn"))==null||Bu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.lanPullBusy)){if(t.lanPullAddrDraft.trim().startsWith("maam-cloud-cfg://")){await R(t,t.lanPullAddrDraft.trim());return}t.lanPullBusy=!0,t.error=void 0,t.importSummary=null,M();try{const i=await O("pull_lan_sync_share",{address:t.lanPullAddrDraft.trim(),passphrase:t.lanPullPassDraft.trim(),includeProxy:t.includeProxy,includeFullConfig:t.includeFullConfig});b=i.snapshot,Xe(b),a===t&&(t.importSummary=i.summary)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.lanPullBusy=!1,M())}}}),(Nu=document.querySelector("#sync-file-export-btn"))==null||Nu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.fileExportBusy)){if(((b==null?void 0:b.accounts.length)??0)>0&&t.selectedAccountKeys.length===0){t.error=u("请至少选择一个要同步的账号"),M();return}t.fileExportBusy=!0,t.error=void 0,t.copyHint=void 0,M();try{const i=await O("export_sync_bundle",{passphrase:t.fileExportPassDraft,includeProxy:t.includeProxy,accountKeys:t.selectedAccountKeys,includeFullConfig:t.includeFullConfig});a===t&&(t.fileExportResult=i)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.fileExportBusy=!1,M())}}}),(Ru=document.querySelector("#sync-file-reveal-btn"))==null||Ru.addEventListener("click",async()=>{var t;a.kind!=="sync"||((t=a.fileExportResult)==null?void 0:t.downloadId)==null||await O("reveal_downloaded_file",{downloadId:a.fileExportResult.downloadId}).catch(()=>{})}),(Uu=document.querySelector("#sync-file-download-btn"))==null||Uu.addEventListener("click",()=>{if(a.kind!=="sync"||!a.fileExportResult)return;const t=a.fileExportResult,i=new Blob([t.bundleJson],{type:"application/json;charset=utf-8"}),d=URL.createObjectURL(i),g=document.createElement("a");g.href=d,g.download=t.filename,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e3)}),(Hu=document.querySelector("#sync-file-copy-btn"))==null||Hu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||!t.fileExportResult)){try{await navigator.clipboard.writeText(t.fileExportResult.bundleJson),t.copyHint=u("已复制密文备份内容")}catch{t.copyHint=u("复制失败，请点击保存 .maam 文件")}M()}}),(Ou=document.querySelector("#sync-file-import-btn"))==null||Ou.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="sync"||t.fileImportBusy)){t.fileImportBusy=!0,t.error=void 0,t.importSummary=null,M();try{const i=await O("import_sync_bundle",{bundleJson:t.fileImportJsonDraft,passphrase:t.fileImportPassDraft,includeProxy:t.includeProxy,includeFullConfig:t.includeFullConfig});b=i.snapshot,Xe(b),a===t&&(t.importSummary=i.summary)}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.fileImportBusy=!1,M())}}});const F=t=>{var d,g;return!t||(((d=t.subscriptionNodes)==null?void 0:d.length)??0)>0||!!((g=t.subscriptionUrl)!=null&&g.trim())||t.proxies.length===0?"sub":"manual"},ae=async t=>{es("modal.proxy_pool");const i=e.proxyPools??[],d=!!(t!=null&&t.createNew),g=d?void 0:t!=null&&t.poolId?i.find(q=>q.id===t.poolId)??i[0]:i[0],A=g?e.accounts.filter(q=>q.proxyPoolId===g.id).map(q=>({providerId:q.providerId,uuid:q.uuid})):[],P=e.settings.relayProxy;await ue({kind:"proxy-pool",poolId:g?g.id:null,createOnly:d,nameDraft:g?g.name:i.length===0?u("默认代理池"):u("代理池 {0}",i.length+1),proxiesDraft:g?g.proxies.join(`
`):"",timezoneDraft:(g==null?void 0:g.timezone)??"",bypassTunDraft:(g==null?void 0:g.bypassTun)??!0,dynamicRotatingDraft:!!(g!=null&&g.dynamicRotating),selectedAccounts:A,sourceTab:F(g),subUrlDraft:(g==null?void 0:g.subscriptionUrl)??"",subFilterDraft:(g==null?void 0:g.nodeFilter)??"",subNodes:((g==null?void 0:g.subscriptionNodes)??[]).map(q=>({...q})),relayEnabledDraft:!!(P!=null&&P.enabled),relayPoolIdDraft:(P==null?void 0:P.poolId)??"",relayNodeIdDraft:(P==null?void 0:P.nodeId)??"",relayManualUrlDraft:(P==null?void 0:P.manualUrl)??"",relayBypassTunDraft:(P==null?void 0:P.bypassTun)??!0,relayEnableIpv6Draft:!!(P!=null&&P.enableIpv6)})};(Gu=document.querySelector("#proxy-pool-btn"))==null||Gu.addEventListener("click",()=>{ae()}),(Wu=document.querySelector("#settings-open-proxy-pool-btn"))==null||Wu.addEventListener("click",()=>{ae()}),a.kind==="proxy-pool"&&((Fu=document.querySelector("#relay-enabled-checkbox"))==null||Fu.addEventListener("change",t=>{a.kind!=="proxy-pool"||a.relaySaving||(a.relayEnabledDraft=t.currentTarget.checked,a.relayError=void 0,a.relaySavedMsg=void 0,M())}),(ju=document.querySelector("#relay-pool-select"))==null||ju.addEventListener("change",t=>{a.kind!=="proxy-pool"||a.relaySaving||(a.relayPoolIdDraft=t.currentTarget.value,a.relayNodeIdDraft="",a.relayError=void 0,a.relaySavedMsg=void 0,M())}),(Vu=document.querySelector("#relay-node-select"))==null||Vu.addEventListener("change",t=>{a.kind!=="proxy-pool"||a.relaySaving||(a.relayNodeIdDraft=t.currentTarget.value,a.relayError=void 0,a.relaySavedMsg=void 0)}),(Ku=document.querySelector("#relay-manual-url-input"))==null||Ku.addEventListener("input",t=>{a.kind!=="proxy-pool"||a.relaySaving||(a.relayManualUrlDraft=t.currentTarget.value,a.relayError=void 0,a.relaySavedMsg=void 0)}),(zu=document.querySelector("#relay-bypass-tun-checkbox"))==null||zu.addEventListener("change",t=>{a.kind!=="proxy-pool"||a.relaySaving||(a.relayBypassTunDraft=t.currentTarget.checked,a.relayError=void 0,a.relaySavedMsg=void 0)}),(Qu=document.querySelector("#relay-enable-ipv6-checkbox"))==null||Qu.addEventListener("change",t=>{a.kind!=="proxy-pool"||a.relaySaving||(a.relayEnableIpv6Draft=t.currentTarget.checked,a.relayError=void 0,a.relaySavedMsg=void 0)}),(Zu=document.querySelector("#relay-save-btn"))==null||Zu.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="proxy-pool"||t.relaySaving)){t.relaySaving=!0,t.relayError=void 0,t.relaySavedMsg=void 0,M();try{b=await O("update_relay_proxy_settings",{enabled:t.relayEnabledDraft,poolId:t.relayPoolIdDraft.trim()||null,nodeId:t.relayPoolIdDraft.trim()&&t.relayNodeIdDraft.trim()||null,manualUrl:t.relayPoolIdDraft.trim()?null:t.relayManualUrlDraft.trim()||null,bypassTun:t.relayBypassTunDraft,enableIpv6:t.relayEnableIpv6Draft}),a===t&&(t.relaySavedMsg=u("全局前置线路已保存"))}catch(i){a===t&&(t.relayError=String(i))}finally{t.relaySaving=!1,a===t&&M()}}}),document.querySelectorAll("[data-select-pool]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="proxy-pool"||a.saving||a.subFetching)return;const i=t.dataset.selectPool,d=(e.proxyPools??[]).find(g=>g.id===i);d&&(a={kind:"proxy-pool",poolId:d.id,nameDraft:d.name,proxiesDraft:d.proxies.join(`
`),timezoneDraft:d.timezone??"",bypassTunDraft:d.bypassTun??!0,dynamicRotatingDraft:!!d.dynamicRotating,selectedAccounts:e.accounts.filter(g=>g.proxyPoolId===d.id).map(g=>({providerId:g.providerId,uuid:g.uuid})),sourceTab:F(d),subUrlDraft:d.subscriptionUrl??"",subFilterDraft:d.nodeFilter??"",subNodes:(d.subscriptionNodes??[]).map(g=>({...g})),relayEnabledDraft:a.relayEnabledDraft,relayPoolIdDraft:a.relayPoolIdDraft,relayNodeIdDraft:a.relayNodeIdDraft,relayManualUrlDraft:a.relayManualUrlDraft,relayBypassTunDraft:a.relayBypassTunDraft,relayEnableIpv6Draft:a.relayEnableIpv6Draft,relaySavedMsg:a.relaySavedMsg},M())})}),(Ju=document.querySelector("#pool-new-tab-btn"))==null||Ju.addEventListener("click",()=>{a.kind!=="proxy-pool"||a.saving||a.subFetching||(a={kind:"proxy-pool",poolId:null,createOnly:!1,nameDraft:u("代理池 {0}",(e.proxyPools??[]).length+1),proxiesDraft:"",timezoneDraft:"",bypassTunDraft:!0,dynamicRotatingDraft:!1,selectedAccounts:[],sourceTab:F(),subUrlDraft:"",subFilterDraft:"",subNodes:[],relayEnabledDraft:a.relayEnabledDraft,relayPoolIdDraft:a.relayPoolIdDraft,relayNodeIdDraft:a.relayNodeIdDraft,relayManualUrlDraft:a.relayManualUrlDraft,relayBypassTunDraft:a.relayBypassTunDraft,relayEnableIpv6Draft:a.relayEnableIpv6Draft,relaySavedMsg:a.relaySavedMsg},M())}),document.querySelectorAll("[data-pool-source-tab]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="proxy-pool"||a.saving||a.testing||a.subFetching)return;const i=t.dataset.poolSourceTab==="manual"?"manual":"sub";a.sourceTab!==i&&(a.sourceTab=i,a.error=void 0,M())})}),(Yu=document.querySelector("#pool-sub-url-input"))==null||Yu.addEventListener("input",t=>{a.kind==="proxy-pool"&&(a.subUrlDraft=t.currentTarget.value,a.subError=void 0,a.error=void 0)}),(Xu=document.querySelector("#pool-sub-filter-input"))==null||Xu.addEventListener("input",t=>{a.kind==="proxy-pool"&&(a.subFilterDraft=t.currentTarget.value,M())}),(ep=document.querySelector("#pool-sub-fetch-btn"))==null||ep.addEventListener("click",async()=>{const t=a;if(t.kind!=="proxy-pool"||t.subFetching||t.saving||t.testing)return;const i=t.subUrlDraft.trim();if(!i){t.subError=u("请先输入订阅链接或分享节点内容"),M();return}t.subFetching=!0,t.subError=void 0,t.error=void 0,M();try{let d;const g=await Promise.race([O("fetch_subscription_nodes",{source:i}),new Promise((q,W)=>{d=setTimeout(()=>W(new Error(u("拉取订阅超时（30秒），请检查网络或订阅链接"))),3e4)})]).finally(()=>{d!==void 0&&clearTimeout(d)}),A=t.subFilterDraft.split(/[|,，\s]+/).map(q=>q.trim().toLowerCase()).filter(Boolean),P=g.map((q,W)=>({...q,enabled:A.length>0?A.some(K=>q.name.toLowerCase().includes(K)):W<40}));a===t&&(t.subNodes=P,t.subTestMap=void 0)}catch(d){a===t&&(t.subError=String(d))}finally{a===t&&(t.subFetching=!1,M())}}),(tp=document.querySelector("#pool-sub-select-matched-btn"))==null||tp.addEventListener("click",()=>{if(a.kind!=="proxy-pool")return;const t=a.subFilterDraft.split(/[|,，\s]+/).map(i=>i.trim().toLowerCase()).filter(Boolean);a.subNodes=a.subNodes.map(i=>({...i,enabled:t.length===0||t.some(d=>i.name.toLowerCase().includes(d))})),M()}),(ap=document.querySelector("#pool-sub-select-all-btn"))==null||ap.addEventListener("click",()=>{a.kind==="proxy-pool"&&(a.subNodes=a.subNodes.map(t=>({...t,enabled:!0})),M())}),(np=document.querySelector("#pool-sub-clear-btn"))==null||np.addEventListener("click",()=>{a.kind==="proxy-pool"&&(a.subNodes=a.subNodes.map(t=>({...t,enabled:!1})),M())}),(op=document.querySelector("#pool-sub-keep-ok-btn"))==null||op.addEventListener("click",()=>{if(a.kind!=="proxy-pool")return;const t=a.subTestMap??{};a.subNodes=a.subNodes.map(i=>{var d;return{...i,enabled:!!((d=t[i.id])!=null&&d.ok)}}),M()}),(ip=document.querySelector("#pool-sub-sort-btn"))==null||ip.addEventListener("click",()=>{if(a.kind!=="proxy-pool")return;const t=a.subTestMap??{},i=d=>{const g=t[d.id];return g?g.ok?g.latencyMs:Number.MAX_SAFE_INTEGER-1:Number.MAX_SAFE_INTEGER};a.subNodes=[...a.subNodes].sort((d,g)=>i(d)-i(g)),M()}),document.querySelectorAll("[data-sub-node-id]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="proxy-pool")return;const i=t.dataset.subNodeId,d=a.subNodes.find(g=>g.id===i);d&&(d.enabled=t.checked),M()})}),(sp=document.querySelector("#pool-name-input"))==null||sp.addEventListener("input",t=>{a.kind==="proxy-pool"&&(a.nameDraft=t.currentTarget.value)}),(rp=document.querySelector("#pool-proxies-input"))==null||rp.addEventListener("input",t=>{if(a.kind==="proxy-pool"){a.proxiesDraft=t.currentTarget.value,a.testResults=void 0;const i=document.querySelector("#pool-manual-count");if(i){const d=a.proxiesDraft.split(/\r?\n/).map(g=>g.trim()).filter(g=>g&&!g.startsWith("#")).length;i.textContent=`(${d})`}}}),(lp=document.querySelector("#pool-timezone-input"))==null||lp.addEventListener("input",t=>{a.kind==="proxy-pool"&&(a.timezoneDraft=t.currentTarget.value)}),(dp=document.querySelector("#pool-bypass-tun-checkbox"))==null||dp.addEventListener("change",t=>{a.kind==="proxy-pool"&&(a.bypassTunDraft=t.currentTarget.checked)}),(cp=document.querySelector("#pool-enable-ipv6-checkbox"))==null||cp.addEventListener("change",t=>{a.kind==="proxy-pool"&&(a.relayEnableIpv6Draft=t.currentTarget.checked)}),(up=document.querySelector("#pool-dynamic-rotating-checkbox"))==null||up.addEventListener("change",t=>{a.kind==="proxy-pool"&&(a.dynamicRotatingDraft=t.currentTarget.checked)}),document.querySelectorAll("[data-pool-timezone-preset]").forEach(t=>{t.addEventListener("click",()=>{a.kind==="proxy-pool"&&(a.timezoneDraft=t.dataset.poolTimezonePreset??"",M())})}),(pp=document.querySelector("#pool-select-all-btn"))==null||pp.addEventListener("click",()=>{a.kind==="proxy-pool"&&(a.selectedAccounts=e.accounts.map(t=>({providerId:t.providerId,uuid:t.uuid})),M())}),(mp=document.querySelector("#pool-select-unassigned-btn"))==null||mp.addEventListener("click",()=>{a.kind==="proxy-pool"&&(a.selectedAccounts=e.accounts.filter(t=>!t.proxyPoolId&&!t.proxyUrl).map(t=>({providerId:t.providerId,uuid:t.uuid})),M())}),(vp=document.querySelector("#pool-clear-select-btn"))==null||vp.addEventListener("click",()=>{a.kind==="proxy-pool"&&(a.selectedAccounts=[],M())}),document.querySelectorAll("[data-pool-account-uuid]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="proxy-pool")return;const i=t.dataset.poolAccountUuid??"",g={providerId:t.dataset.poolAccountProvider||n.id,uuid:i};t.checked?a.selectedAccounts.some(A=>A.providerId===g.providerId&&A.uuid===g.uuid)||(a.selectedAccounts=[...a.selectedAccounts,g]):a.selectedAccounts=a.selectedAccounts.filter(A=>!(A.providerId===g.providerId&&A.uuid===g.uuid)),M()})}),(gp=document.querySelector("#pool-test-btn"))==null||gp.addEventListener("click",async()=>{var g;const t=a;if(t.kind!=="proxy-pool"||t.testing||t.subFetching)return;const i=t.sourceTab;if(i==="sub"){if(!t.subNodes.some(A=>A.enabled)){t.subError=u("请先勾选至少 1 个订阅节点"),M();return}}else if(t.proxiesDraft.split(/\r?\n/).map(P=>P.trim()).filter(P=>P&&!P.startsWith("#")).length===0){t.error=u("请先输入至少一条代理地址"),M();return}const d=Wf(t.selectedAccounts,n.id,i==="sub",e.providers);t.testing=!0,t.error=void 0,i==="sub"&&(t.subError=void 0),M();try{if(i==="sub"){const A=await O("test_proxy_pool",{providerId:d,rawProxies:[],subscriptionNodes:t.subNodes,bypassTun:t.bypassTunDraft,enableIpv6:t.relayEnableIpv6Draft});if(a===t){const P={};for(const q of A)q.nodeId&&(P[q.nodeId]={ok:q.ok,latencyMs:q.latencyMs,message:q.message});t.subTestMap=P}}else{const A=t.proxiesDraft.split(/\r?\n/).map(q=>q.trim()).filter(Boolean),P=await O("test_proxy_pool",{providerId:d,rawProxies:A,subscriptionNodes:null,bypassTun:t.bypassTunDraft,enableIpv6:t.relayEnableIpv6Draft});a===t&&(t.testResults=P)}}catch(A){a===t&&(i==="sub"?t.subError=String(A):t.error=String(A))}finally{a===t&&(t.testing=!1,M(),t.error&&((g=document.querySelector("#modal-error-box"))==null||g.scrollIntoView({block:"nearest"})))}}),(bp=document.querySelector("#pool-delete-btn"))==null||bp.addEventListener("click",async()=>{if(a.kind!=="proxy-pool"||!a.poolId||a.saving)return;a.saving=!0,M(),await de("delete_proxy_pool",{poolId:a.poolId})?await ue({kind:"none"}):a.kind==="proxy-pool"&&(a.saving=!1,M())}));const ne=async t=>{if(a.kind!=="none"||e.conflicts.length>0)return;const i=e.accounts.filter(P=>P.providerId===t);if(i.length===0)return;const g=[...i].filter(P=>ll(P,_t(e,P)).available).sort((P,q)=>df(P,q,e))[0];if(!g){b&&(b={...b,notice:u("暂无可用在线账号，请先登录或等待同步")},B());return}if(Jt(e.activeAccount,g)){b&&(b={...b,notice:u("当前账号已是可用余量最多的账号")},B());return}const A=e.warmAccounts.some(P=>P.providerId===g.providerId&&P.uuid===g.uuid);await de("switch_account",{providerId:g.providerId,uuid:g.uuid},A?null:{providerId:g.providerId,uuid:g.uuid})};(fp=document.querySelector("#smart-switch-btn"))==null||fp.addEventListener("click",async()=>{await ne(n.id)}),document.querySelectorAll("[data-smart-switch-provider]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.smartSwitchProvider||n.id;await ne(d)})}),(hp=document.querySelector("#sort-quota-btn"))==null||hp.addEventListener("click",async()=>{if(a.kind!=="none"||e.conflicts.length>0)return;const t=e.accounts.filter(A=>A.providerId===n.id);if(t.length<=1)return;const d=[...t].sort((A,P)=>df(A,P,e)).map(A=>A.uuid);if(!d.some((A,P)=>A!==t[P].uuid)){b&&(b={...b,notice:u("当前已是按可用余量降序排列")},B());return}await de("reorder_accounts",{providerId:n.id,orderedUuids:d})});const ee=async()=>{await de("open_official_site",{providerId:n.id})};(yp=document.querySelector("#open-site-btn"))==null||yp.addEventListener("click",ee),($p=document.querySelector("#stage-open-site-btn"))==null||$p.addEventListener("click",ee),(wp=document.querySelector("#sync-all-btn"))==null||wp.addEventListener("click",async()=>{const t=document.querySelector("#sync-all-btn");t==null||t.classList.add("spinning");try{await de("trigger_quota_sync")}finally{setTimeout(()=>t==null?void 0:t.classList.remove("spinning"),650)}});const z=async()=>{await ue({kind:"add",providerId:n.id,draft:"",proxyDraft:"",proxyViaRelayDraft:!1,proxyPoolIdDraft:"",proxyPoolNodeIdDraft:"",timezoneDraft:"",cookieDraft:""})};(kp=document.querySelector("#add-account-btn"))==null||kp.addEventListener("click",z),(xp=document.querySelector("#stage-add-btn"))==null||xp.addEventListener("click",z);const me=a.kind==="cue-auth"?a:null,ve=(()=>{var i;if(me){const d=me.providerId??"cue";if(d==="api"||d==="cli"){const A=Rn(e,me.uuid);return A?{providerId:d,uuid:A.id,displayName:A.name,isExternal:!0,externalAgent:A}:null}const g=e.accounts.find(A=>A.providerId===d&&A.uuid===me.uuid);return g?{providerId:g.providerId,uuid:g.uuid,displayName:g.alias,isExternal:!1,account:g}:null}if(!e.activeAccount)return null;if(e.activeAccount.providerId==="api"||e.activeAccount.providerId==="cli"){const d=Rn(e,(i=e.activeAccount)==null?void 0:i.uuid);return d?{providerId:e.activeAccount.providerId,uuid:d.id,displayName:d.name,isExternal:!0,externalAgent:d}:null}const t=e.accounts.find(d=>{var g,A;return d.providerId===((g=e.activeAccount)==null?void 0:g.providerId)&&d.uuid===((A=e.activeAccount)==null?void 0:A.uuid)});return t&&(t.providerId==="cue"||t.providerId==="xiaodou"||ot(t))?{providerId:t.providerId,uuid:t.uuid,displayName:t.alias,isExternal:!1,account:t}:null})();if(ve){const t=ve.uuid,i=ve.providerId,d=`${i}:${t}`,g=async V=>{if(!ye){ye=!0,Me="",B();try{await V()}catch(se){Me=String(se)}finally{ye=!1,B()}}};(Sp=document.querySelector("#direct-search-toggle-btn"))==null||Sp.addEventListener("click",()=>{var V;wa=!wa,wa||(vn=""),B(),wa&&((V=document.querySelector("#direct-search-input"))==null||V.focus())}),(Ip=document.querySelector("#direct-search-input"))==null||Ip.addEventListener("input",V=>{vn=V.currentTarget.value,B()}),(Ap=document.querySelector("#direct-search-clear-btn"))==null||Ap.addEventListener("click",()=>{wa=!1,vn="",B()}),(Cp=document.querySelector("#direct-export-md-btn"))==null||Cp.addEventListener("click",()=>{const V=(e.cueDirectChats??[]).find(se=>(se.providerId??"cue")===i&&se.accountUuid===t);!V||V.messages.length===0||Br(u("{0}-对话记录.md",ve.displayName),u("{0} 单聊记录",ve.displayName),V.messages,`direct:${i}:${t}:${V.activeTopicId??""}`,se=>{Me=se,B()})}),document.querySelectorAll("[data-copy-direct-msg-id]").forEach(V=>{V.addEventListener("click",()=>{const se=V.dataset.copyDirectMsgId,Ee=(e.cueDirectChats??[]).find(je=>(je.providerId??"cue")===i&&je.accountUuid===t),Ce=Ee==null?void 0:Ee.messages.find(je=>je.id===se);Ce!=null&&Ce.content&&Et(Ce.content,V)})}),document.querySelectorAll("[data-save-note-direct-id]").forEach(V=>{V.addEventListener("click",async()=>{var Oe;const se=V.dataset.saveNoteDirectId,Ee=(e.cueDirectChats??[]).find(ce=>(ce.providerId??"cue")===i&&ce.accountUuid===t),Ce=Ee==null?void 0:Ee.messages.find(ce=>ce.id===se);if(!((Oe=Ce==null?void 0:Ce.content)!=null&&Oe.trim()))return;const je=Ce.content.trim().split(/\r?\n/)[0].replace(/^#+\s*/,"").slice(0,36);try{b=await O("upsert_note",{id:null,title:je||ve.displayName,content:Ce.content.trim(),tags:[i],pinned:!1,sourceLabel:ve.displayName}),b.notice=u("已收藏到笔记本"),B()}catch(ce){Me=String(ce),B()}})}),document.querySelectorAll("[data-resend-direct-msg-id]").forEach(V=>{V.addEventListener("click",async()=>{if(la)return;const se=V.dataset.resendDirectMsgId,Ee=(e.cueDirectChats??[]).find(Oe=>(Oe.providerId??"cue")===i&&Oe.accountUuid===t),Ce=Ee==null?void 0:Ee.messages.find(Oe=>Oe.id===se);if(!Ce)return;const je=`direct:${i}:${t}`;la=!0,Me="",Rt.add(je),B();try{const Oe=await Vr(Ce.media);if(!Ce.content.trim()&&Oe.length===0)return;b=await O("send_direct_message",{providerId:i,uuid:t,content:Ce.content,attachments:Oe.length>0?Oe:void 0}),Rt.add(je)}catch(Oe){Me=String(Oe)}finally{la=!1,B()}})}),(Ep=document.querySelector("#ext-direct-edit-btn"))==null||Ep.addEventListener("click",async()=>{const V=ve.externalAgent;if(V){if(V.id===To(e)){await Nr("model");return}await Ua(V)}});const A=async V=>{await x(V,tn,d,se=>{Me=se})};(Pp=document.querySelector("#direct-attach-btn"))==null||Pp.addEventListener("click",()=>{G(tn,d,"#direct-file-input",V=>{Me=V})}),(Dp=document.querySelector("#direct-file-input"))==null||Dp.addEventListener("change",V=>{const se=V.currentTarget,Ee=Array.from(se.files??[]);se.value="",Ee.length>0&&A(Ee)}),document.querySelectorAll("[data-remove-attach-idx]").forEach(V=>{V.addEventListener("click",()=>{const se=Number(V.dataset.removeAttachIdx??"-1"),Ee=tn[d]??[];se>=0&&se<Ee.length&&(Ee.splice(se,1),tn[d]=Ee,B())})}),(Lp=document.querySelector("#cue-browser-login-btn"))==null||Lp.addEventListener("click",()=>{g(async()=>{b=await O("start_cue_browser_login",{uuid:t})})}),(Mp=document.querySelector("#cue-open-ext-btn"))==null||Mp.addEventListener("click",async()=>{try{await O("open_external_url",{url:"https://cue.im/login"})}catch(V){Me=String(V),B()}});const P=document.querySelector("#cue-token-input");P==null||P.addEventListener("input",()=>{fi=P.value,Me=""}),(Tp=document.querySelector("#cue-import-token-btn"))==null||Tp.addEventListener("click",()=>{const V=fi.trim();if(!V){Me=u("请先粘贴 Cue Token、回调链接或 Cookie"),B();return}g(async()=>{b=await O("import_cue_token_or_cookies",{uuid:t,rawInput:V}),fi="",qn=!1})}),(qp=document.querySelector("#cue-toggle-paste-btn"))==null||qp.addEventListener("click",()=>{qn=!qn,Me="",B()}),(_p=document.querySelector("#cue-refresh-status-btn"))==null||_p.addEventListener("click",()=>{g(async()=>{i==="cue"?b=await O("refresh_cue_account_status",{uuid:t}):b=await O("reload_account",{providerId:i,uuid:t})})});const q=async()=>{a.kind==="cue-auth"&&await ue({kind:"none"}),await g(async()=>{b=await O("set_account_lightweight_chat",{providerId:i,uuid:t,enabled:!1})})};(Bp=document.querySelector("#direct-switch-webview-btn"))==null||Bp.addEventListener("click",()=>{q()}),document.querySelectorAll(".direct-switch-webview-btn").forEach(V=>{V.addEventListener("click",()=>{q()})});const W=V=>{V&&g(async()=>{b=await O("cancel_direct_message",{providerId:i,uuid:t,msgId:V})})};(Np=document.querySelector("#cue-direct-stop-btn"))==null||Np.addEventListener("click",V=>{const se=V.currentTarget.dataset.stopMsgId??"";W(se)}),document.querySelectorAll("[data-direct-cancel-msg-id]").forEach(V=>{V.addEventListener("click",()=>{W(V.dataset.directCancelMsgId??"")})}),document.querySelectorAll("[data-direct-retry-msg-id]").forEach(V=>{V.addEventListener("click",()=>{const se=V.dataset.directRetryMsgId??"";se&&g(async()=>{b=await O("retry_direct_message",{providerId:i,uuid:t,msgId:se})})})}),document.querySelectorAll("[data-approve-msg-id]").forEach(V=>{V.addEventListener("click",()=>{const se=V.dataset.approveMsgId??"",Ee=V.dataset.approveDecision??"";!se||!Ee||g(async()=>{b=await O("resolve_direct_approval",{providerId:i,uuid:t,msgId:se,decision:Ee})})})}),(Rp=document.querySelector("#cue-goto-group-btn"))==null||Rp.addEventListener("click",async()=>{a.kind==="cue-auth"&&await ue({kind:"none"}),le(e.platform)&&(lt="messages",jt=!0),qe="groups",B()}),(Up=document.querySelector("#cue-cancel-waiting-btn"))==null||Up.addEventListener("click",async()=>{try{b=await O("cancel_cue_browser_waiting",{uuid:t}),Me=""}catch(V){Me=String(V)}B()}),(Hp=document.querySelector("#cue-toggle-paste-btn-close"))==null||Hp.addEventListener("click",()=>{qn=!1,Me="",B()}),(Op=document.querySelector("#cue-logout-btn"))==null||Op.addEventListener("click",()=>{g(async()=>{b=await O("logout_cue_account",{uuid:t})})}),(Gp=document.querySelector("#cue-sync-agents-btn"))==null||Gp.addEventListener("click",()=>{g(async()=>{b=await O("sync_cue_agents",{uuid:t})})}),(Wp=document.querySelector("#cue-toggle-role-form-btn"))==null||Wp.addEventListener("click",()=>{Ao=!Ao,Me="",B()}),(Fp=document.querySelector("#cue-role-cancel-btn"))==null||Fp.addEventListener("click",()=>{Ao=!1,ci="",ui="",pi="",B()}),(jp=document.querySelector("#cue-role-name-input"))==null||jp.addEventListener("input",V=>{ci=V.currentTarget.value}),(Vp=document.querySelector("#cue-role-session-select"))==null||Vp.addEventListener("change",V=>{ui=V.currentTarget.value}),(Kp=document.querySelector("#cue-role-prompt-input"))==null||Kp.addEventListener("input",V=>{pi=V.currentTarget.value}),(zp=document.querySelector("#cue-role-save-btn"))==null||zp.addEventListener("click",()=>{const V=ci.trim();if(!V){Me=u("角色名称不能为空"),B();return}g(async()=>{b=await O("save_cue_custom_role",{uuid:t,roleId:null,name:V,sessionUid:ui.trim()||null,rolePrompt:pi.trim()||null}),Ao=!1,ci="",ui="",pi=""})}),document.querySelectorAll("[data-select-cue-agent]").forEach(V=>{V.addEventListener("click",()=>{const se=V.dataset.selectCueAgent;se&&g(async()=>{b=await O("select_cue_agent",{uuid:t,agentUid:se})})})}),document.querySelectorAll("[data-delete-cue-role]").forEach(V=>{V.addEventListener("click",se=>{se.stopPropagation();const Ee=V.dataset.deleteCueRole;Ee&&g(async()=>{b=await O("delete_cue_custom_role",{uuid:t,roleId:Ee})})})}),(Qp=document.querySelector("#xiaodou-logout-btn"))==null||Qp.addEventListener("click",()=>{g(async()=>{vs(),b=await O("logout_xiaodou_account",{uuid:t})})}),document.querySelectorAll("[data-xiaodou-tab]").forEach(V=>{V.addEventListener("click",()=>{const se=V.dataset.xiaodouTab;!se||ha===se||(ha=se,Me="",B())})}),(Zp=document.querySelector("#xiaodou-sso-login-btn"))==null||Zp.addEventListener("click",()=>{g(async()=>{b=await O("open_xiaodou_sso_login",{uuid:t}),qs=u("已打开小豆官方认证窗口，完成手机号验证码登录后将自动同步")})}),(Jp=document.querySelector("#xiaodou-check-login-btn"))==null||Jp.addEventListener("click",()=>{g(async()=>{b=await O("check_xiaodou_login_status",{uuid:t});const V=b.accounts.find(se=>se.providerId==="xiaodou"&&se.uuid===t);(V==null?void 0:V.authState)==="authenticated"&&vs()})}),(Yp=document.querySelector("#xiaodou-qr-refresh-btn"))==null||Yp.addEventListener("click",()=>{eh(t)});const K=document.querySelector("#xiaodou-cookie-input");K==null||K.addEventListener("input",()=>{Ts=K.value,Me=""}),(Xp=document.querySelector("#xiaodou-import-cookie-btn"))==null||Xp.addEventListener("click",()=>{const V=Ts.trim();if(!V){Me=u("请先粘贴包含 sessionid / sid_tt 的 Cookie"),B();return}g(async()=>{b=await O("import_account_cookies",{providerId:"xiaodou",uuid:t,rawCookies:V}),vs()})}),(em=document.querySelector("#dot-browser-login-btn"))==null||em.addEventListener("click",()=>{g(async()=>{b=await O("start_dot_browser_login",{uuid:t})})}),(tm=document.querySelector("#dot-cancel-waiting-btn"))==null||tm.addEventListener("click",()=>{g(async()=>{b=await O("cancel_dot_browser_login",{uuid:t})})}),(am=document.querySelector("#dot-copy-oauth-url-btn"))==null||am.addEventListener("click",async()=>{const V=b==null?void 0:b.dotOauthAuthorizeUrl;if(V)try{await navigator.clipboard.writeText(V),b&&(b={...b,notice:u("已复制 OpenAI 授权链接，可粘贴到无痕窗口登录")},B())}catch(se){Me=String(se),B()}}),(nm=document.querySelector("#dot-toggle-paste-btn"))==null||nm.addEventListener("click",()=>{_n=!_n,Me="",B()});const re=document.querySelector("#dot-callback-input");re==null||re.addEventListener("input",()=>{ni=re.value,Me=""}),(om=document.querySelector("#dot-complete-callback-btn"))==null||om.addEventListener("click",()=>{const V=ni.trim();if(!V){Me=u("请先粘贴回调 URL 或 OpenAI Access Token"),B();return}g(async()=>{b=await O("complete_dot_oauth_callback",{uuid:t,input:V}),ni="",_n=!1})}),(im=document.querySelector("#dot-logout-btn"))==null||im.addEventListener("click",()=>{g(async()=>{ni="",_n=!1,b=await O("logout_dot_account",{uuid:t})})}),(sm=document.querySelector("#gemini-start-browser-login-btn"))==null||sm.addEventListener("click",()=>{g(async()=>{b=await O("start_gemini_browser_login",{uuid:t})})}),(rm=document.querySelector("#gemini-cancel-browser-login-btn"))==null||rm.addEventListener("click",()=>{g(async()=>{b=await O("cancel_gemini_browser_login",{uuid:t})})}),(lm=document.querySelector("#gemini-open-browser-btn"))==null||lm.addEventListener("click",()=>{O("open_external_url",{url:"https://gemini.google.com/app"}).catch(V=>{Me=String(V),B()})}),(dm=document.querySelector("#gemini-toggle-paste-btn"))==null||dm.addEventListener("click",()=>{ln=!ln,Me="",B()});const te=document.querySelector("#gemini-cookie-input");te==null||te.addEventListener("input",()=>{wo=te.value,Me=""}),(cm=document.querySelector("#gemini-import-cookie-btn"))==null||cm.addEventListener("click",()=>{const V=wo.trim();if(!V){Me=u("请先粘贴包含 __Secure-1PSID 的 Gemini Cookie"),B();return}g(async()=>{b=await O("import_account_cookies",{providerId:"gemini",uuid:t,rawCookies:V}),wo="",ln=!1})}),(um=document.querySelector("#gemini-logout-btn"))==null||um.addEventListener("click",()=>{g(async()=>{wo="",ln=!1,b=await O("clear_account_data",{providerId:"gemini",uuid:t})})});const Z=document.querySelector("#cue-direct-input"),xe=async()=>{if(la||document.querySelector("#cue-direct-stop-btn"))return;const V=(Ra[d]??(Z==null?void 0:Z.value)??"").trim(),se=tn[d]??[];if(!V&&se.length===0)return;const Ee=i==="muse",Ce=Ee?[]:se.filter(Le=>!Le.isBinary&&Le.textContent!=null),je=Ee?se.filter(Le=>Le.dataBase64!=null||Le.textContent!=null||!!Le.localPath):se.filter(Le=>Le.isBinary&&(Le.dataBase64!=null||!!Le.localPath)),Oe=Ce.map(Le=>{var Wt;const et=Le.name.includes(".")?((Wt=Le.name.split(".").pop())==null?void 0:Wt.toLowerCase())??"text":"text";return`${u("[附件: {0}]",Le.name)}
\`\`\`${et}
${(Le.textContent??"").trimEnd()}
\`\`\``}).join(`

`),ce=[V,Oe].filter(Boolean).join(`

`),Ke=await Nb(je),Be=`direct:${i}:${t}`;la=!0,Me="",Rt.add(Be),B();try{b=await O("send_direct_message",{providerId:i,uuid:t,content:ce,attachments:Ke.length>0?Ke:void 0}),Rt.add(Be),Ra[d]="",tn[d]=[]}catch(Le){Me=String(Le)}finally{la=!1,B()}};lo(Z),Z==null||Z.addEventListener("input",()=>{Ra[d]=Z.value,lo(Z)});const _e=V=>{var Ce;const se=Kr(V.clipboardData);if(se.length>0){V.preventDefault(),A(se);return}!(((Ce=V.clipboardData)==null?void 0:Ce.getData("text/plain"))??"")&&!le(e.platform)&&L(tn,d,je=>{Me=je})},$e=(Z==null?void 0:Z.closest(".cue-direct-stage"))??null;Rb($e,V=>{A(V)}),Z==null||Z.addEventListener("paste",_e),Z&&(gi=_e);const Ae=X(Z,document.querySelector("#direct-slash-menu"),V=>{Ra[d]=V,lo(Z)});Z==null||Z.addEventListener("keydown",V=>{Ae.handleKeyDown(V)||V.key==="Enter"&&!V.shiftKey&&!an(V)&&(V.preventDefault(),xe())}),(pm=document.querySelector("#cue-direct-send-btn"))==null||pm.addEventListener("click",()=>{xe()}),(mm=document.querySelector("#direct-topics-toggle-btn"))==null||mm.addEventListener("click",V=>{V.stopPropagation(),$t=!$t,B()}),(vm=document.querySelector("#direct-topics-close-btn"))==null||vm.addEventListener("click",V=>{V.stopPropagation(),$t=!1,B()}),document.querySelectorAll("[data-switch-topic-id]").forEach(V=>{V.addEventListener("click",()=>{const se=V.dataset.switchTopicId;se&&($t=!1,g(async()=>{b=await O("switch_direct_chat_topic",{providerId:i,uuid:t,topicId:se})}))})}),document.querySelectorAll("[data-delete-topic-id]").forEach(V=>{V.addEventListener("click",se=>{se.stopPropagation();const Ee=V.dataset.deleteTopicId;Ee&&g(async()=>{b=await O("delete_direct_chat_topic",{providerId:i,uuid:t,topicId:Ee}),Ee==="__current__"&&($t=!1)})})}),(gm=document.querySelector("#cue-direct-new-topic-btn"))==null||gm.addEventListener("click",()=>{$t=!1,g(async()=>{b=await O("clear_direct_chat",{providerId:i,uuid:t})})})}E$(ve);const ie=n.id==="hark"&&((bm=e.activeAccount)==null?void 0:bm.providerId)==="hark"?e.activeAccount.uuid:null;if(ie){const t=async i=>{if(!yi){yi=!0,_s="",B();try{await i()}catch(d){_s=String(d)}finally{yi=!1,B()}}};(fm=document.querySelector("#hark-reopen-browser-btn"))==null||fm.addEventListener("click",()=>{t(async()=>{b=await O("reopen_hark_browser_login",{uuid:ie})})}),(hm=document.querySelector("#hark-cancel-waiting-btn"))==null||hm.addEventListener("click",()=>{t(async()=>{b=await O("cancel_hark_browser_waiting",{uuid:ie})})})}(ym=document.querySelector("#dismiss-notice-btn"))==null||ym.addEventListener("click",()=>{Zh()});const fe=document.querySelector("#wx-top-toast");fe&&(fe.addEventListener("mouseenter",()=>{Ho=!0,or()}),fe.addEventListener("mouseleave",()=>{var i;Ho=!1;const t=(i=b==null?void 0:b.notice)==null?void 0:i.trim();t&&Jh(t)}));const pe=document.querySelector("#download-toast");pe&&(pe.addEventListener("mouseenter",()=>{zs()}),pe.addEventListener("mouseleave",()=>{Yh()})),($m=document.querySelector("#download-reveal-btn"))==null||$m.addEventListener("click",async t=>{const i=t.currentTarget.dataset.downloadId,d=i?Number(i):NaN;if(Number.isFinite(d))try{await O("reveal_downloaded_file",{downloadId:d})}catch(g){b&&(b={...b,notice:String(g)},B())}}),(wm=document.querySelector("#download-close-btn"))==null||wm.addEventListener("click",()=>{zs(),Dt=null,B()}),(km=document.querySelector("#check-update-btn"))==null||km.addEventListener("click",async()=>{if(a.kind!=="none")return;await ue({kind:"update"}),(!he.result||!he.result.hasUpdate&&Date.now()-he.lastCheckedAt>300*1e3)&&!he.checking&&!he.installing&&await qo(!1)}),(xm=document.querySelector("#update-recheck-btn"))==null||xm.addEventListener("click",async()=>{await qo(!1)}),(Sm=document.querySelector("#update-install-btn"))==null||Sm.addEventListener("click",async()=>{await Dw()}),(Im=document.querySelector("#update-open-page-btn"))==null||Im.addEventListener("click",async()=>{var i;const t=(i=he.result)==null?void 0:i.releasePageUrl;if(t)try{await O("open_external_url",{url:t})}catch(d){he.error=String(d),B()}}),document.querySelectorAll("[data-resolve-uuid]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.resolveUuid,d=t.dataset.resolveProvider;i&&d&&await de("resolve_uuid_conflict",{keepProviderId:d,uuid:i})})}),document.querySelectorAll("[data-copy-cookie-uuid]").forEach(t=>{let i;t.addEventListener("click",async d=>{var K;d.stopPropagation();const g=t.dataset.copyCookieUuid;if(!g)return;const A=Yt(t,n.id),P=`${A}:${g}`;if(Lr.has(P))return;Lr.add(P),window.clearTimeout(i);const q=t.classList.contains("copy-cookie-btn"),W=t.dataset.origLabel??(((K=t.textContent)==null?void 0:K.trim())||u("复制 Cookie"));!q&&!t.dataset.origLabel&&(t.dataset.origLabel=W),t.classList.remove("copied"),t.dataset.copyLabel=u("复制中…"),q||(t.textContent=u("复制中…"));try{await O("copy_account_cookie",{providerId:A,uuid:g}),t.dataset.copyLabel=u("已复制 Cookie"),q||(t.textContent=u("已复制 Cookie")),t.classList.add("copied"),i=window.setTimeout(()=>{t.classList.remove("copied"),t.dataset.copyLabel=u("复制 Cookie"),q||(t.textContent=W)},1800)}catch(re){t.dataset.copyLabel=u("复制 Cookie"),q||(t.textContent=W),b&&(b={...b,notice:String(re)},B())}finally{Lr.delete(P)}})}),document.querySelectorAll("[data-reload-uuid]").forEach(t=>{t.addEventListener("click",async i=>{var q,W;i.stopPropagation();const d=t.dataset.reloadUuid;if(!d)return;const g=Yt(t,n.id),P=((q=b==null?void 0:b.activeAccount)==null?void 0:q.providerId)===g&&((W=b==null?void 0:b.activeAccount)==null?void 0:W.uuid)===d?{providerId:g,uuid:d}:null;await de("reload_account",{providerId:g,uuid:d},P)})}),document.querySelectorAll("[data-relogin-uuid]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.reloginUuid;if(!d)return;const g=Yt(t,n.id);await de("clear_account_data",{providerId:g,uuid:d},{providerId:g,uuid:d})})}),document.querySelectorAll("[data-rename-uuid]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.renameUuid,g=Yt(t,n.id),A=e.accounts.find(P=>P.providerId===g&&P.uuid===d);A&&await ue({kind:"rename",account:A,draft:A.autoAlias?"":A.alias,proxyDraft:A.proxyUrl??"",proxyViaRelayDraft:!!A.proxyViaRelay,proxyPoolIdDraft:A.proxyPoolId??"",proxyPoolNodeIdDraft:A.proxyPoolNodeId??"",timezoneDraft:A.timezone??"",cookieDraft:"",lightweightChat:!!A.lightweightChat})})}),document.querySelectorAll("[data-toggle-lightweight-uuid]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.toggleLightweightUuid;if(!d)return;const g=Yt(t,n.id),A=t.dataset.lightweightEnabled!=="1";Me="",await de("set_account_lightweight_chat",{providerId:g,uuid:d,enabled:A})})}),document.querySelectorAll("[data-remove-uuid]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.removeUuid,g=Yt(t,n.id),A=e.accounts.find(P=>P.providerId===g&&P.uuid===d);A&&await ue({kind:"remove",account:A})})}),document.querySelectorAll(".row-ops").forEach(t=>{t.addEventListener("click",i=>{i.stopPropagation()})}),document.querySelectorAll("[data-move-provider-id]").forEach(t=>{t.addEventListener("click",async i=>{if(i.stopPropagation(),a.kind!=="none"||e.conflicts.length>0)return;const d=t.dataset.moveProviderId,g=t.dataset.moveDir;if(!d||g!=="up"&&g!=="down")return;const A=e.providers.filter(K=>K.enabled).map(K=>K.id),P=e.providers.filter(K=>!K.enabled).map(K=>K.id),q=A.indexOf(d);if(q===-1)return;const W=g==="up"?q-1:q+1;W<0||W>=A.length||([A[q],A[W]]=[A[W],A[q]],await de("reorder_providers",{orderedProviderIds:[...A,...P]}))})}),document.querySelectorAll("[data-move-group-id]").forEach(t=>{t.addEventListener("click",async i=>{if(i.stopPropagation(),a.kind!=="none"||e.conflicts.length>0)return;const d=t.dataset.moveGroupId,g=t.dataset.moveDir;if(!d||g!=="up"&&g!=="down")return;const A=e.groupChats.map(W=>W.id),P=A.indexOf(d);if(P===-1)return;const q=g==="up"?P-1:P+1;q<0||q>=A.length||([A[P],A[q]]=[A[q],A[P]],await de("reorder_group_chats",{orderedGroupIds:A}))})}),document.querySelectorAll("[data-move-uuid]").forEach(t=>{t.addEventListener("click",async i=>{if(i.stopPropagation(),a.kind!=="none"||e.conflicts.length>0)return;const d=t.dataset.moveUuid,g=t.dataset.moveDir;if(!d||g!=="up"&&g!=="down")return;const A=Yt(t,n.id),P=e.accounts.filter(K=>K.providerId===A).map(K=>K.uuid),q=P.indexOf(d);if(q===-1)return;const W=g==="up"?q-1:q+1;W<0||W>=P.length||([P[q],P[W]]=[P[W],P[q]],await de("reorder_accounts",{providerId:A,orderedUuids:P}))})}),document.querySelectorAll("[data-switch-uuid]").forEach(t=>{t.addEventListener("dragstart",i=>{if(t.classList.contains("wx-chat-row"))return;if(t.getAttribute("draggable")!=="true"||le(e.platform)||a.kind!=="none"||e.conflicts.length>0||Sa){i.preventDefault();return}const d=t.dataset.switchUuid;if(!d){i.preventDefault();return}In=d,An=Yt(t,n.id),i.dataTransfer&&(i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",d)),requestAnimationFrame(()=>t.classList.add("dragging"))}),t.addEventListener("dragover",i=>{if(t.classList.contains("wx-chat-row")||!In||!An)return;const d=t.dataset.switchUuid,g=Yt(t,n.id);if(!d||d===In||g!==An)return;i.preventDefault(),i.dataTransfer&&(i.dataTransfer.dropEffect="move");const A=t.getBoundingClientRect(),P=i.clientY<A.top+A.height/2;t.classList.toggle("drag-over-top",P),t.classList.toggle("drag-over-bottom",!P)}),t.addEventListener("dragleave",i=>{t.contains(i.relatedTarget)||t.classList.remove("drag-over-top","drag-over-bottom")}),t.addEventListener("drop",async i=>{if(!In||!An)return;i.preventDefault(),i.stopPropagation();const d=In,g=An,A=t.dataset.switchUuid,P=Yt(t,n.id),q=t.classList.contains("drag-over-top");if(t.classList.remove("drag-over-top","drag-over-bottom"),!A||A===d||P!==g)return;const W=e.accounts.filter(te=>te.providerId===g).map(te=>te.uuid),K=W.indexOf(d);if(K===-1)return;W.splice(K,1);const re=W.indexOf(A);re!==-1&&(W.splice(q?re:re+1,0,d),In=null,An=null,await de("reorder_accounts",{providerId:g,orderedUuids:W}))}),t.addEventListener("dragend",()=>{In=null,An=null,document.querySelectorAll(".account-row.dragging, .account-row.drag-over-top, .account-row.drag-over-bottom").forEach(i=>{i.classList.remove("dragging","drag-over-top","drag-over-bottom")})}),t.addEventListener("mouseenter",()=>{var q,W;if(as(),le(e.platform)||a.kind!=="none"||Sa)return;const i=t.dataset.switchUuid;if(!i)return;const d=Yt(t,n.id);if(d==="cue"||d==="xiaodou"||d==="dot"||d==="api"||d==="cli")return;const g=e.accounts.find(K=>K.providerId===d&&K.uuid===i);if(!g||g.lightweightChat)return;const A=((q=e.activeAccount)==null?void 0:q.providerId)===d&&((W=e.activeAccount)==null?void 0:W.uuid)===i,P=e.warmAccounts.some(K=>K.providerId===d&&K.uuid===i);A||P||($i=window.setTimeout(()=>{$i=null,O("prewarm_account",{providerId:d,uuid:i}).catch(()=>{})},260))}),t.addEventListener("mouseleave",as),t.addEventListener("mousedown",as),t.addEventListener("click",async i=>{var A;if((A=i.target)!=null&&A.closest(".reorder-stack, .mob-drag-handle, [data-desktop-pin-id]")||Date.now()<cs)return;as();const d=t.dataset.switchUuid;if(!d)return;const g=Yt(t,n.id);await v(g,d)})}),le(e.platform)&&a.kind==="none"&&e.conflicts.length===0&&document.querySelectorAll(".mob-drag-handle").forEach(t=>{let i=null,d=0,g=0,A=!1,P=!1,q=null,W=null,K=null,re=null,te=!1,Z=[];const xe=()=>{i!==null&&(window.clearTimeout(i),i=null)},_e=async $e=>{if(xe(),!A||!q||!W||!K&&!re){A=!1;return}if(A=!1,q.classList.remove("mob-dragging"),W.classList.remove("mob-drag-active"),cs=Date.now()+350,re){const Ce=Array.from(W.children).filter(Oe=>Oe instanceof HTMLElement&&!!Oe.dataset.chatEntryId).map(Oe=>Oe.dataset.chatEntryId||"").filter(Boolean),je=Z;q=null,W=null,re=null,Z=[],$e&&Ce.length===je.length&&Ce.some((Oe,ce)=>Oe!==je[ce])&&Zb(je,Ce),B();return}const Ae=K,se=Array.from(W.children).filter(Ce=>Ce instanceof HTMLElement&&Ce.dataset.providerId===Ae&&!!Ce.dataset.switchUuid).map(Ce=>Ce.dataset.switchUuid||"").filter(Boolean),Ee=e.accounts.filter(Ce=>Ce.providerId===Ae).map(Ce=>Ce.uuid);q=null,W=null,K=null,$e&&se.length===Ee.length&&se.some((Ce,je)=>Ce!==Ee[je])&&await de("reorder_accounts",{providerId:Ae,orderedUuids:se})};t.addEventListener("click",$e=>{$e.stopPropagation(),$e.preventDefault()}),t.addEventListener("touchstart",$e=>{if($e.touches.length!==1||Sa)return;$e.stopPropagation();const Ae=t.dataset.mobChatDragId;if(Ae){const V=t.closest("[data-chat-entry-id]"),se=V==null?void 0:V.parentElement;if(!V||!se)return;q=V,W=se,K=null,re=Ae,te=t.dataset.mobChatPinned==="1",Z=Array.from(se.children).filter(Ee=>Ee instanceof HTMLElement&&!!Ee.dataset.chatEntryId).map(Ee=>Ee.dataset.chatEntryId||"").filter(Boolean)}else{const V=t.closest("[data-switch-uuid]"),se=V==null?void 0:V.parentElement,Ee=t.dataset.mobDragProvider;if(!V||!se||!Ee)return;q=V,W=se,K=Ee,re=null,Z=[]}A=!1,P=!1,d=$e.touches[0].clientX,g=$e.touches[0].clientY,xe(),i=window.setTimeout(()=>{var V;if(i=null,!(P||!q||!W)){A=!0,q.classList.add("mob-dragging"),W.classList.add("mob-drag-active");try{(V=navigator.vibrate)==null||V.call(navigator,15)}catch{}}},350)},{passive:!0}),t.addEventListener("touchmove",$e=>{if($e.touches.length!==1)return;const Ae=$e.touches[0];if(!A){Math.hypot(Ae.clientX-d,Ae.clientY-g)>8&&(P=!0,xe());return}if($e.preventDefault(),$e.stopPropagation(),!q||!W||!K&&!re)return;const V=re?Array.from(W.children).filter(Ce=>Ce instanceof HTMLElement&&!!Ce.dataset.chatEntryId&&Ce.dataset.chatPinned==="1"===te):Array.from(W.children).filter(Ce=>Ce instanceof HTMLElement&&Ce.dataset.providerId===K&&!!Ce.dataset.switchUuid),se=V.indexOf(q);if(se===-1)return;const Ee=Ae.clientY;for(let Ce=0;Ce<V.length;Ce++){const je=V[Ce];if(je===q)continue;const Oe=je.getBoundingClientRect(),ce=Oe.top+Oe.height/2;if(Ce<se&&Ee<ce){W.insertBefore(q,je);break}if(Ce>se&&Ee>ce){W.insertBefore(q,je.nextElementSibling);break}}},{passive:!1}),t.addEventListener("touchend",$e=>{A&&($e.stopPropagation(),$e.preventDefault()),_e(!0)}),t.addEventListener("touchcancel",()=>{P=!0,_e(!1)})}),document.querySelectorAll("[data-shortcut-preset]").forEach(t=>{t.addEventListener("click",()=>{a.kind!=="settings"||a.saving||(a.globalShortcut=t.dataset.shortcutPreset??"",a.error=void 0,M())})}),document.querySelectorAll("[data-timezone-preset]").forEach(t=>{t.addEventListener("click",()=>{a.kind!=="add"&&a.kind!=="rename"||a.saving||(a.timezoneDraft=t.dataset.timezonePreset??"",a.error=void 0,M())})}),(Am=document.querySelector("#modal-proxy-pool-select"))==null||Am.addEventListener("change",t=>{a.kind!=="add"&&a.kind!=="rename"||(a.proxyPoolIdDraft=t.currentTarget.value,a.proxyPoolNodeIdDraft="",a.proxyTestResult=null,a.error=void 0,M())}),(Cm=document.querySelector("#modal-proxy-pool-node-select"))==null||Cm.addEventListener("change",t=>{a.kind!=="add"&&a.kind!=="rename"||(a.proxyPoolNodeIdDraft=t.currentTarget.value,a.proxyTestResult=null,a.error=void 0,M())}),(Em=document.querySelector("#modal-proxy-via-relay-toggle"))==null||Em.addEventListener("change",t=>{a.kind!=="add"&&a.kind!=="rename"||(a.proxyViaRelayDraft=t.currentTarget.checked,a.proxyTestResult=null,a.error=void 0,M())}),(Pm=document.querySelector("#proxy-rotate-session-btn"))==null||Pm.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="rename"||t.saving||t.proxyTesting||t.proxyRotating)){t.proxyRotating=!0,t.proxyTestResult=null,t.error=void 0,M();try{b=await O("rotate_account_proxy_session",{providerId:t.account.providerId,uuid:t.account.uuid}),Xe(b),a===t&&(t.proxyTestResult={ok:!0,latencyMs:0,statusCode:null,targetHost:"",usedProxy:!0,message:u("已为当前账号分配新会话标识，可点击「测速查IP」验证新出口")})}catch(i){a===t&&(t.error=String(i))}finally{t.proxyRotating=!1,a===t&&M()}}}),(Dm=document.querySelector("#proxy-test-btn"))==null||Dm.addEventListener("click",async()=>{const t=a;if(t.kind!=="add"&&t.kind!=="rename"||t.saving||t.proxyTesting)return;const i=t.kind==="add"?t.providerId:t.account.providerId;t.proxyTesting=!0,t.proxyTestResult=null,t.error=void 0,M();try{const d=await O("test_account_proxy",{providerId:i,proxyUrl:t.proxyDraft.trim(),accountUuid:t.kind==="rename"?t.account.uuid:null,proxyPoolId:t.proxyPoolIdDraft.trim()||null,proxyPoolNodeId:t.proxyPoolNodeIdDraft.trim()||null,proxyViaRelay:!!t.proxyViaRelayDraft});a===t&&(t.proxyTestResult=d)}catch(d){a===t&&(t.error=String(d))}finally{t.proxyTesting=!1,a===t&&M()}}),(Lm=document.querySelector("#modal-clear-data-btn"))==null||Lm.addEventListener("click",async()=>{const t=a;if(t.kind!=="rename"||t.saving)return;if(!t.confirmClear){t.confirmClear=!0,M();return}t.error=void 0,t.saving=!0,M();let i=!1;try{i=await de("clear_account_data",{providerId:t.account.providerId,uuid:t.account.uuid})}finally{t.saving=!1,a===t&&!i&&(t.confirmClear=!1,M())}i&&a===t&&await ue({kind:"none"})}),(Mm=document.querySelector("#modal-tray-checkbox"))==null||Mm.addEventListener("change",t=>{a.kind==="settings"&&(a.minimizeToTray=t.currentTarget.checked)}),(Tm=document.querySelector("#modal-prevent-sleep-checkbox"))==null||Tm.addEventListener("change",t=>{a.kind==="settings"&&(a.preventSleep=t.currentTarget.checked)}),(qm=document.querySelector("#modal-telemetry-enabled-checkbox"))==null||qm.addEventListener("change",t=>{a.kind==="settings"&&(a.telemetryEnabled=t.currentTarget.checked)}),(_m=document.querySelector("#modal-diag-summary-input"))==null||_m.addEventListener("input",t=>{a.kind==="settings"&&(a.diagSummary=t.currentTarget.value)}),(Bm=document.querySelector("#modal-diag-preview-btn"))==null||Bm.addEventListener("click",async()=>{if(!(a.kind!=="settings"||a.saving||a.diagBusy)){a.diagBusy=!0,a.diagError=null,M();try{const t=await O("build_diagnostic_preview");a.kind==="settings"&&(a.diagPreview=t)}catch(t){a.kind==="settings"&&(a.diagError=String(t))}finally{a.kind==="settings"&&(a.diagBusy=!1,M())}}}),(Nm=document.querySelector("#modal-diag-submit-btn"))==null||Nm.addEventListener("click",async()=>{if(a.kind!=="settings"||a.saving||a.diagBusy)return;const t=a.diagSummary.trim();a.diagBusy=!0,a.diagError=null,M();try{const i=await O("submit_diagnostic_report",{summary:t||null});a.kind==="settings"&&(a.diagResult=i)}catch(i){a.kind==="settings"&&(a.diagError=String(i))}finally{a.kind==="settings"&&(a.diagBusy=!1,M())}}),(Rm=document.querySelector("#modal-diag-export-btn"))==null||Rm.addEventListener("click",async()=>{if(a.kind!=="settings"||a.saving||a.diagBusy)return;const t=a.diagSummary.trim();a.diagBusy=!0,a.diagError=null,M();try{const i=await O("export_diagnostic_bundle",{summary:t||null});a.kind==="settings"&&(a.diagResult=i)}catch(i){a.kind==="settings"&&(a.diagError=String(i))}finally{a.kind==="settings"&&(a.diagBusy=!1,M())}}),(Um=document.querySelector("#modal-diag-copy-id-btn"))==null||Um.addEventListener("click",async()=>{var t;if(!(a.kind!=="settings"||!((t=a.diagResult)!=null&&t.reportId)))try{await navigator.clipboard.writeText(a.diagResult.reportId),b&&(b.notice=`${u("已复制工单号")}: ${a.diagResult.reportId}`,M())}catch{}}),(Hm=document.querySelector("#modal-auto-approve-checkbox"))==null||Hm.addEventListener("change",t=>{a.kind==="settings"&&(a.autoApprove=t.currentTarget.checked)}),(Om=document.querySelector("#modal-translation-engine"))==null||Om.addEventListener("change",t=>{a.kind==="settings"&&(a.translationEngine=t.currentTarget.value,M())}),(Gm=document.querySelector("#modal-translation-lang"))==null||Gm.addEventListener("change",t=>{a.kind==="settings"&&(a.translationTargetLang=t.currentTarget.value)}),(Wm=document.querySelector("#modal-translation-secondary-lang"))==null||Wm.addEventListener("change",t=>{a.kind==="settings"&&(a.translationSecondaryLang=t.currentTarget.value)}),document.querySelectorAll("[data-translation-muse-uuid]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="settings")return;const i=(t.dataset.translationMuseUuid||"").trim().toLowerCase();if(!i)return;const d=new Set(a.translationMuseUuids.map(g=>g.trim().toLowerCase()).filter(Boolean));t.checked?d.add(i):d.delete(i),a.translationMuseUuids=[...d]})}),(Fm=document.querySelector("#modal-isolate-proxy-checkbox"))==null||Fm.addEventListener("change",t=>{a.kind==="settings"&&(a.isolateSameProxyKeepAlive=t.currentTarget.checked)}),(jm=document.querySelector("#modal-protocol-transport-checkbox"))==null||jm.addEventListener("change",t=>{a.kind==="settings"&&(a.enableProtocolTransport=t.currentTarget.checked)}),(Vm=document.querySelector("#modal-reply-notification-checkbox"))==null||Vm.addEventListener("change",t=>{a.kind==="settings"&&(a.replyNotificationEnabled=t.currentTarget.checked)}),(Km=document.querySelector("#modal-reply-sound-checkbox"))==null||Km.addEventListener("change",t=>{a.kind==="settings"&&(a.replySoundEnabled=t.currentTarget.checked,a.replySoundEnabled&&So())}),(zm=document.querySelector("#modal-reply-sound-volume"))==null||zm.addEventListener("input",t=>{if(a.kind!=="settings")return;const i=Math.max(10,Math.min(100,Number(t.currentTarget.value)||85));a.replySoundVolume=i;const d=document.querySelector("#modal-reply-sound-volume-pct");d&&(d.textContent=`${i}%`)}),document.querySelectorAll("[data-reply-sound-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="settings"||a.saving)return;const i=Rs(t.dataset.replySoundPreset).id;a.replySoundPreset=i,a.replySoundCustomName=null,a.replySoundCustomDataUrl=null,a.clearReplySoundCustom=!0,a.replySoundEnabled=!0,a.error=void 0,So(),M(),ii(!0,{volume:a.replySoundVolume,preset:i,customDataUrl:null})})}),(Qm=document.querySelector("#modal-preview-sound-btn"))==null||Qm.addEventListener("click",()=>{a.kind==="settings"&&(So(),ii(!0,{volume:a.replySoundVolume,preset:a.replySoundPreset,customDataUrl:a.replySoundCustomDataUrl}))}),(Zm=document.querySelector("#modal-pick-sound-btn"))==null||Zm.addEventListener("click",()=>{var t;a.kind!=="settings"||a.saving||(t=document.querySelector("#modal-reply-sound-file"))==null||t.click()}),(Jm=document.querySelector("#modal-reply-sound-file"))==null||Jm.addEventListener("change",t=>{var W;const i=t.currentTarget,d=(W=i.files)==null?void 0:W[0];i.value="";const g=a;if(!d||g.kind!=="settings")return;const A=d.type.toLowerCase().startsWith("audio/"),P=/\.(mp3|wav|ogg|m4a|aac|flac|webm|opus)$/i.test(d.name);if(!A&&!P){g.error=u("请选择 MP3 / WAV / OGG / M4A 等常见音频文件"),M();return}if(d.size>2*1024*1024){g.error=u("自定义通知音文件过大，请选择 2MB 以内的音频"),M();return}const q=new FileReader;q.onload=()=>{var Z;if(a!==g)return;const K=typeof q.result=="string"?q.result:"",re=K.indexOf(",");if(!K.startsWith("data:")||re===-1){g.error=u("读取音频文件失败，请重试"),M();return}let te=K;if(!K.startsWith("data:audio/")){const xe=(Z=d.name.split(".").pop())==null?void 0:Z.toLowerCase();te=`data:${xe==="wav"?"audio/wav":xe==="ogg"||xe==="opus"?"audio/ogg":xe==="m4a"?"audio/mp4":xe==="flac"?"audio/flac":xe==="webm"?"audio/webm":"audio/mpeg"};base64,${K.slice(re+1)}`}g.error=void 0,g.replySoundCustomName=d.name,g.replySoundCustomDataUrl=te,g.clearReplySoundCustom=!1,g.replySoundEnabled=!0,M(),ii(!0,{volume:g.replySoundVolume,customDataUrl:te})},q.onerror=()=>{a===g&&(g.error=u("读取音频文件失败，请重试"),M())},q.readAsDataURL(d)}),(Ym=document.querySelector("#modal-clear-sound-btn"))==null||Ym.addEventListener("click",()=>{a.kind!=="settings"||a.saving||(a.replySoundCustomName=null,a.replySoundCustomDataUrl=null,a.clearReplySoundCustom=!0,a.error=void 0,M())}),(Xm=document.querySelector("#modal-notify-background-only-checkbox"))==null||Xm.addEventListener("change",t=>{a.kind==="settings"&&(a.notifyOnlyWhenBackground=t.currentTarget.checked)}),(ev=document.querySelector("#modal-test-notify-btn"))==null||ev.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="settings"||t.saving)){t.error=void 0,t.replySoundEnabled&&(So(),ii(!0,{volume:t.replySoundVolume,preset:t.replySoundPreset,customDataUrl:t.replySoundCustomDataUrl}));try{await O("test_reply_notification",{enablePopup:t.replyNotificationEnabled,enableSound:!1})}catch(i){a===t&&(t.error=String(i),M())}}});const Te=async t=>{const i=a;if(!(i.kind!=="settings"||i.bridgeSaving)){i.bridgeSaving=!0,i.bridgeMessage=null,i.error=void 0,M();try{const d=await O("update_browser_bridge_config",{enabled:i.bridgeEnabled,port:Math.min(65535,Math.max(1024,Math.trunc(i.bridgePort||17865))),maxAgentSteps:Math.min(30,Math.max(1,Math.trunc(i.bridgeMaxSteps||12))),requireApprovalForSensitive:i.bridgeRequireApproval,regenerateToken:t});b=d.snapshot,Xe(b),a===i&&(i.bridgeStatus=d.status,i.bridgeMessage=u(t?"密钥已重置，请在扩展侧栏重新粘贴连接":"浏览器伴侣配置已更新"))}catch(d){a===i&&(i.error=String(d))}finally{a===i&&(i.bridgeSaving=!1,M())}}};(tv=document.querySelector("#modal-bridge-enabled-checkbox"))==null||tv.addEventListener("change",t=>{a.kind==="settings"&&(a.bridgeEnabled=t.currentTarget.checked)}),(av=document.querySelector("#modal-bridge-port-input"))==null||av.addEventListener("input",t=>{if(a.kind==="settings"){const i=Number.parseInt(t.currentTarget.value,10);Number.isFinite(i)&&(a.bridgePort=i)}}),(nv=document.querySelector("#modal-bridge-steps-input"))==null||nv.addEventListener("input",t=>{if(a.kind==="settings"){const i=Number.parseInt(t.currentTarget.value,10);Number.isFinite(i)&&(a.bridgeMaxSteps=i)}}),(ov=document.querySelector("#modal-bridge-approval-checkbox"))==null||ov.addEventListener("change",t=>{a.kind==="settings"&&(a.bridgeRequireApproval=t.currentTarget.checked)}),(iv=document.querySelector("#modal-bridge-copy-token-btn"))==null||iv.addEventListener("click",t=>{var d;const i=((d=b==null?void 0:b.settings.browserBridge)==null?void 0:d.token)??"";Et(i,t.currentTarget)}),(sv=document.querySelector("#modal-bridge-regen-token-btn"))==null||sv.addEventListener("click",()=>{Te(!0)}),(rv=document.querySelector("#modal-bridge-apply-btn"))==null||rv.addEventListener("click",()=>{Te(!1)}),(lv=document.querySelector("#modal-bridge-copy-chrome-url-btn"))==null||lv.addEventListener("click",t=>{Et("chrome://extensions",t.currentTarget)}),(dv=document.querySelector("#modal-bridge-open-ext-btn"))==null||dv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="settings"||t.bridgeSaving)){t.error=void 0;try{const i=await O("open_browser_extension_dir");let d=!1;try{await navigator.clipboard.writeText(i),d=!0}catch{}a===t&&(t.bridgeMessage=u(d?"已定 browser-extension 文件夹（路径已复制，可直接拖进 Chrome 扩展页）：{0}":"已定扩展文件夹：{0}",i),M())}catch(i){a===t&&(t.error=String(i),M())}}}),Yw(),(cv=document.querySelector("#modal-proto-capture-checkbox"))==null||cv.addEventListener("change",async t=>{const i=t.currentTarget.checked;await de("set_protocol_capture_enabled",{enabled:i})}),(uv=document.querySelector("#modal-export-proto-capture-btn"))==null||uv.addEventListener("click",async()=>{if(!(a.kind!=="settings"||a.saving)){es("diag.protocol_capture"),a.saving=!0,a.error=void 0,M();try{const t=await O("export_protocol_capture");b&&(b.notice=u("已导出抓包（{0} 条请求/帧，{1} 条脚本线索）：{2}",t.entryCount,t.scriptHintCount,t.savedPath||t.appDataPath)),await ue({kind:"none"})}catch(t){a.kind==="settings"&&(a.error=String(t))}finally{a.kind==="settings"&&(a.saving=!1,M())}}}),(pv=document.querySelector("#modal-max-warm-input"))==null||pv.addEventListener("input",t=>{if(a.kind==="settings"){const i=Number.parseInt(t.currentTarget.value,10);a.maxWarmDesktopViews=Number.isFinite(i)?Math.min(24,Math.max(2,i)):10}}),document.querySelectorAll("[data-max-warm-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="settings"||a.saving)return;const i=Number.parseInt(t.dataset.maxWarmPreset??"10",10);a.maxWarmDesktopViews=Number.isFinite(i)?Math.min(24,Math.max(2,i)):10;const d=document.querySelector("#modal-max-warm-input");d&&(d.value=String(a.maxWarmDesktopViews))})}),(mv=document.querySelector("#modal-idle-reclaim-input"))==null||mv.addEventListener("input",t=>{if(a.kind==="settings"){const i=Number.parseInt(t.currentTarget.value,10);a.idleReclaimMins=Number.isFinite(i)?Math.min(180,Math.max(0,i)):30}}),document.querySelectorAll("[data-idle-reclaim-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="settings"||a.saving)return;const i=Number.parseInt(t.dataset.idleReclaimPreset??"30",10);a.idleReclaimMins=Number.isFinite(i)?Math.min(180,Math.max(0,i)):30;const d=document.querySelector("#modal-idle-reclaim-input");d&&(d.value=String(a.idleReclaimMins))})}),(vv=document.querySelector("#modal-batch-lightweight-on-btn"))==null||vv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="settings"||t.saving)){t.saving=!0,M();try{await de("batch_set_lightweight_chat",{enabled:!0})}finally{a===t&&(t.saving=!1,M())}}}),(gv=document.querySelector("#modal-batch-lightweight-off-btn"))==null||gv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="settings"||t.saving)){t.saving=!0,M();try{await de("batch_set_lightweight_chat",{enabled:!1})}finally{a===t&&(t.saving=!1,M())}}}),(bv=document.querySelector("#modal-sync-interval-input"))==null||bv.addEventListener("input",t=>{if(a.kind==="settings"){const i=Number.parseInt(t.currentTarget.value,10);a.silentSyncIntervalMins=Number.isFinite(i)?Math.min(120,Math.max(0,i)):0}}),document.querySelectorAll("[data-sync-interval-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="settings"||a.saving)return;const i=Number.parseInt(t.dataset.syncIntervalPreset??"15",10);a.silentSyncIntervalMins=Number.isFinite(i)?Math.min(120,Math.max(0,i)):15;const d=document.querySelector("#modal-sync-interval-input");d&&(d.value=String(a.silentSyncIntervalMins))})}),document.querySelectorAll("[data-add-mode]").forEach(t=>{t.addEventListener("click",()=>{a.kind!=="add"||a.saving||(a.batchMode=t.dataset.addMode==="batch",a.error=void 0,M())})}),(fv=document.querySelector("#modal-batch-file-btn"))==null||fv.addEventListener("click",()=>{var t;a.kind!=="add"||a.saving||(t=document.querySelector("#modal-batch-cookie-files"))==null||t.click()}),(hv=document.querySelector("#modal-batch-cookie-files"))==null||hv.addEventListener("change",async t=>{const i=a;if(i.kind!=="add"||i.saving)return;const d=Array.from(t.currentTarget.files??[]);if(d.length===0)return;const g=[];for(const A of d){const P=await A.text();if(!P.trim())continue;const q=A.name.replace(/\.(json|txt)$/i,"").trim();g.push({alias:q,rawCookies:P.trim()})}a===i&&(i.batchFiles=[...i.batchFiles??[],...g],i.batchResult=null,i.error=void 0,M())}),(yv=document.querySelector("#modal-batch-file-clear"))==null||yv.addEventListener("click",()=>{a.kind!=="add"||a.saving||(a.batchFiles=[],a.batchResult=null,M())}),($v=document.querySelector("#modal-batch-cookie-input"))==null||$v.addEventListener("input",t=>{var A;if(a.kind!=="add")return;a.batchTextDraft=t.currentTarget.value,a.batchResult=null,a.error&&(a.error=void 0,(A=document.querySelector("#modal-error-box"))==null||A.remove());const i=Fr(a.batchTextDraft??"",a.batchFiles??[]),d=document.querySelector("#modal-batch-count-hint");d&&(d.textContent=u("已识别 {0} 个待导入账号（将统一应用上方代理与时区设置，备注留空自动提取登录邮箱）",String(i.length)));const g=document.querySelector("#modal-confirm-btn");g&&a.batchMode&&!a.saving&&(g.textContent=u("开始批量导入 ({0} 个)",String(i.length)))}),(wv=document.querySelector("#modal-cookie-import-input"))==null||wv.addEventListener("input",t=>{var i;(a.kind==="add"||a.kind==="rename")&&(a.cookieDraft=t.currentTarget.value,a.error&&(a.error=void 0,(i=document.querySelector("#modal-error-box"))==null||i.remove()))}),(kv=document.querySelector("#modal-import-cookie-btn"))==null||kv.addEventListener("click",async()=>{const t=a;if(t.kind!=="rename"||t.saving||t.cookieImporting)return;const i=(t.cookieDraft??"").trim();if(!i){t.error=u("请先粘贴要导入的 Cookie 内容"),M();return}t.error=void 0,t.saving=!0,t.cookieImporting=!0,M();let d=!1;try{d=await de("import_account_cookies",{providerId:t.account.providerId,uuid:t.account.uuid,rawCookies:i})}finally{t.saving=!1,t.cookieImporting=!1,a===t&&!d&&M()}d&&a===t&&await ue({kind:"none"})}),document.querySelectorAll("[data-toggle-group-member]").forEach(t=>{t.addEventListener("click",()=>{var re;if(a.kind!=="group"||a.saving)return;const i=t.dataset.memberProvider,d=t.dataset.memberUuid;if(!i||!d)return;const g=a.selectedMembers.findIndex(te=>te.providerId===i&&te.uuid===d);let A=!1;if(g>=0)a.selectedMembers.splice(g,1),A=!1;else{if(a.selectedMembers.length>=30){a.error=u("单个群聊最多支持 30 个成员"),B();return}a.selectedMembers.push({providerId:i,uuid:d}),A=!0}a.error=void 0,t.classList.toggle("selected",A);const P=t.querySelector(".group-check-box");P&&(P.textContent=A?"✓":"");const q=t.querySelector(".cue-subrole-check");q&&(q.textContent=A?"✓":"+");const W=document.querySelector("#modal-group-hint");if(W){const te=(e.externalAgents??[]).length,Z=e.accounts.filter(_e=>rl(e,_e)).length+te,xe=e.accounts.length+te-Z;W.textContent=vy(Z,xe,a.selectedMembers.length,!0)}const K=document.querySelector("#modal-confirm-btn");K&&(K.disabled=a.selectedMembers.length===0),(re=document.querySelector("#modal-error-box"))==null||re.remove()})});const we=t=>{const i=t.skillNameDraft.trim(),d=t.skillDescDraft.trim(),g=t.skillContentDraft.trim();if(!i||!g)return t.error=u(i?"请填写技能指令内容":"请填写技能名称"),!1;if(t.editingSkillId){const A=t.skillsDraft.findIndex(P=>P.id===t.editingSkillId);A>=0&&(t.skillsDraft[A]={...t.skillsDraft[A],name:i,description:d,content:g})}else{if(t.skillsDraft.length>=30)return t.error=u("单个群聊最多支持 30 个共享技能"),!1;t.skillsDraft.push({id:`skill_${Date.now()}_${t.skillsDraft.length}`,name:i,description:d,content:g,enabled:!0})}return t.skillNameDraft="",t.skillDescDraft="",t.skillContentDraft="",t.editingSkillId=null,t.error=void 0,!0};document.querySelectorAll("[data-knowledge-tab]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=t.dataset.knowledgeTab;if(i&&a.tab!==i&&(a.tab=i,a.error=void 0,M(),i==="adapters"&&!a.adaptersLoaded)){const d=a;try{const g=await O("get_site_adapters");a===d&&(d.adaptersSnap=g,d.adaptersJsonDraft=g.overrideJson??"",d.adaptersLoaded=!0,M())}catch(g){a===d&&(d.error=String(g),d.adaptersLoaded=!0,M())}}})});const Se=document.querySelector("#modal-group-context-input");Se==null||Se.addEventListener("input",()=>{var i;if(a.kind!=="group-knowledge")return;a.contextDraft=Se.value;const t=document.querySelector("#modal-group-context-count");t&&(t.textContent=String(Se.value.length)),a.error&&(a.error=void 0,(i=document.querySelector("#modal-error-box"))==null||i.remove())}),document.querySelectorAll("[data-add-skill-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=Number(t.dataset.addSkillPreset??"-1"),d=ah[i];if(d&&!a.skillsDraft.some(g=>g.name===d.name)){if(a.skillsDraft.length>=30){a.error=u("单个群聊最多支持 30 个共享技能"),M();return}a.skillsDraft.push({id:`skill_${Date.now()}_${i}`,name:d.name,description:d.description,content:d.content,enabled:!0}),a.error=void 0,M()}})}),document.querySelectorAll("[data-toggle-skill-id]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=t.dataset.toggleSkillId,d=a.skillsDraft.find(g=>g.id===i);d&&(d.enabled=t.checked,a.error=void 0,M())})}),document.querySelectorAll("[data-edit-skill-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=t.dataset.editSkillId,d=a.skillsDraft.find(g=>g.id===i);d&&(a.editingSkillId=d.id,a.skillNameDraft=d.name,a.skillDescDraft=d.description,a.skillContentDraft=d.content,a.error=void 0,M())})}),document.querySelectorAll("[data-delete-skill-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=t.dataset.deleteSkillId;a.skillsDraft=a.skillsDraft.filter(d=>d.id!==i),a.editingSkillId===i&&(a.editingSkillId=null,a.skillNameDraft="",a.skillDescDraft="",a.skillContentDraft=""),a.error=void 0,M()})}),document.querySelectorAll("#modal-skill-name-input, #modal-skill-desc-input, #modal-skill-content-input").forEach(t=>{t.addEventListener("input",()=>{var i;a.kind==="group-knowledge"&&(t.id==="modal-skill-name-input"?a.skillNameDraft=t.value:t.id==="modal-skill-desc-input"?a.skillDescDraft=t.value:a.skillContentDraft=t.value,a.error&&(a.error=void 0,(i=document.querySelector("#modal-error-box"))==null||i.remove()))})}),(xv=document.querySelector("#modal-skill-save-btn"))==null||xv.addEventListener("click",()=>{a.kind!=="group-knowledge"||a.saving||(we(a),M())}),(Sv=document.querySelector("#modal-skill-cancel-edit-btn"))==null||Sv.addEventListener("click",()=>{a.kind!=="group-knowledge"||a.saving||(a.editingSkillId=null,a.skillNameDraft="",a.skillDescDraft="",a.skillContentDraft="",a.error=void 0,M())}),document.querySelectorAll("[data-role-provider]").forEach(t=>{t.addEventListener("input",()=>{var P;if(a.kind!=="group-knowledge")return;const i=t.dataset.roleProvider,d=t.dataset.roleUuid;if(!i||!d)return;const g={providerId:i,uuid:d},A=a.rolesDraft.find(q=>Ye(q.member,g));A?A.role=t.value:a.rolesDraft.push({member:g,role:t.value,cueAgentUid:null}),a.error&&(a.error=void 0,(P=document.querySelector("#modal-error-box"))==null||P.remove())})}),document.querySelectorAll("[data-role-cue-agent-provider]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="group-knowledge")return;const i=t.dataset.roleCueAgentProvider,d=t.dataset.roleCueAgentUuid;if(!i||!d)return;const g={providerId:i,uuid:d},A=t.value.trim()||null,P=a.rolesDraft.find(q=>Ye(q.member,g));P?P.cueAgentUid=A:a.rolesDraft.push({member:g,role:"",cueAgentUid:A})})}),document.querySelectorAll("[data-worknote-provider]").forEach(t=>{t.addEventListener("input",()=>{var P;if(a.kind!=="group-knowledge")return;const i=t.dataset.worknoteProvider,d=t.dataset.worknoteUuid;if(!i||!d)return;const g={providerId:i,uuid:d},A=a.rolesDraft.find(q=>Ye(q.member,g));A?A.workNote=t.value:a.rolesDraft.push({member:g,role:"",cueAgentUid:null,workNote:t.value}),a.error&&(a.error=void 0,(P=document.querySelector("#modal-error-box"))==null||P.remove())})}),(Iv=document.querySelector("#modal-tpl-name-input"))==null||Iv.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.tplNameDraft=t.currentTarget.value)}),(Av=document.querySelector("#modal-tpl-desc-input"))==null||Av.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.tplDescDraft=t.currentTarget.value)}),document.querySelectorAll("[data-tpl-step-member-idx]").forEach(t=>{t.addEventListener("change",()=>{if(a.kind!=="group-knowledge")return;const i=Number(t.dataset.tplStepMemberIdx??"-1"),d=t.value,g=d.indexOf("::");i>=0&&i<a.tplStepsDraft.length&&g>0&&(a.tplStepsDraft[i].member={providerId:d.slice(0,g),uuid:d.slice(g+2)})})}),document.querySelectorAll("[data-tpl-step-prompt-idx]").forEach(t=>{t.addEventListener("input",()=>{if(a.kind!=="group-knowledge")return;const i=Number(t.dataset.tplStepPromptIdx??"-1");i>=0&&i<a.tplStepsDraft.length&&(a.tplStepsDraft[i].stagePrompt=t.value)})}),document.querySelectorAll("[data-tpl-step-deliv-idx]").forEach(t=>{t.addEventListener("input",()=>{if(a.kind!=="group-knowledge")return;const i=Number(t.dataset.tplStepDelivIdx??"-1");i>=0&&i<a.tplStepsDraft.length&&(a.tplStepsDraft[i].expectedDeliverable=t.value)})}),document.querySelectorAll("[data-tpl-step-del-idx]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=Number(t.dataset.tplStepDelIdx??"-1");i>=0&&a.tplStepsDraft.length>1&&(a.tplStepsDraft.splice(i,1),M())})}),(Cv=document.querySelector("#modal-tpl-add-step-btn"))==null||Cv.addEventListener("click",()=>{const t=a;if(t.kind!=="group-knowledge"||t.saving)return;const i=e.groupChats.find(g=>g.id===t.group.id)??t.group,d=i.members[t.tplStepsDraft.length%Math.max(1,i.members.length)];d&&(t.tplStepsDraft.push({member:{...d},stagePrompt:"",expectedDeliverable:""}),M())}),(Ev=document.querySelector("#modal-tpl-cancel-edit-btn"))==null||Ev.addEventListener("click",()=>{const t=a;if(t.kind!=="group-knowledge"||t.saving)return;const i=e.groupChats.find(d=>d.id===t.group.id)??t.group;t.editingTemplateId=null,t.tplNameDraft="",t.tplDescDraft="",t.tplStepsDraft=i.members[0]?[{member:{...i.members[0]},stagePrompt:"",expectedDeliverable:""}]:[],M()}),(Pv=document.querySelector("#modal-tpl-save-btn"))==null||Pv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="group-knowledge"||t.saving)){if(!t.tplNameDraft.trim()){t.error=u("请填写接力模板名称"),M();return}t.saving=!0,t.error=void 0,M();try{if(await de("plugin:pro|save_group_relay_template",{groupId:t.group.id,template:{id:t.editingTemplateId??"",name:t.tplNameDraft.trim(),description:t.tplDescDraft.trim(),steps:t.tplStepsDraft,createdAtMs:0,updatedAtMs:0}})&&a===t){const d=e.groupChats.find(g=>g.id===t.group.id)??t.group;t.editingTemplateId=null,t.tplNameDraft="",t.tplDescDraft="",t.tplStepsDraft=d.members[0]?[{member:{...d.members[0]},stagePrompt:"",expectedDeliverable:""}]:[]}}finally{t.saving=!1,a===t&&M()}}}),document.querySelectorAll("[data-edit-relay-tpl-id]").forEach(t=>{t.addEventListener("click",()=>{const i=a;if(i.kind!=="group-knowledge"||i.saving)return;const g=((e.groupChats.find(A=>A.id===i.group.id)??i.group).relayTemplates??[]).find(A=>A.id===t.dataset.editRelayTplId);g&&(i.editingTemplateId=g.id,i.tplNameDraft=g.name,i.tplDescDraft=g.description,i.tplStepsDraft=g.steps.map(A=>({member:{...A.member},stagePrompt:A.stagePrompt,expectedDeliverable:A.expectedDeliverable})),i.error=void 0,M())})}),document.querySelectorAll("[data-delete-relay-tpl-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=a;if(i.kind!=="group-knowledge"||i.saving)return;const d=t.dataset.deleteRelayTplId;if(d){i.saving=!0,M();try{await de("plugin:pro|delete_group_relay_template",{groupId:i.group.id,templateId:d})}finally{i.saving=!1,a===i&&M()}}})}),(Dv=document.querySelector("#modal-auto-stall-enabled"))==null||Dv.addEventListener("change",t=>{a.kind==="group-knowledge"&&(a.autoDraft.stallRemindEnabled=t.currentTarget.checked)}),(Lv=document.querySelector("#modal-auto-remind-mins"))==null||Lv.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.autoDraft.stallRemindMins=Math.max(1,Number(t.currentTarget.value)||30))}),(Mv=document.querySelector("#modal-auto-escalate-mins"))==null||Mv.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.autoDraft.stallEscalateMins=Math.max(1,Number(t.currentTarget.value)||30))}),(Tv=document.querySelector("#modal-auto-dnd-enabled"))==null||Tv.addEventListener("change",t=>{a.kind==="group-knowledge"&&(a.autoDraft.dndEnabled=t.currentTarget.checked)}),(qv=document.querySelector("#modal-auto-dnd-start"))==null||qv.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.autoDraft.dndStart=t.currentTarget.value)}),(_v=document.querySelector("#modal-auto-dnd-end"))==null||_v.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.autoDraft.dndEnd=t.currentTarget.value)}),(Bv=document.querySelector("#modal-auto-report-enabled"))==null||Bv.addEventListener("change",t=>{a.kind==="group-knowledge"&&(a.autoDraft.dailyReportEnabled=t.currentTarget.checked)}),(Nv=document.querySelector("#modal-auto-report-time"))==null||Nv.addEventListener("input",t=>{a.kind==="group-knowledge"&&(a.autoDraft.dailyReportTime=t.currentTarget.value)}),(Rv=document.querySelector("#modal-auto-report-brain"))==null||Rv.addEventListener("change",t=>{a.kind==="group-knowledge"&&(a.autoDraft.dailyReportUseBrain=t.currentTarget.checked)}),(Uv=document.querySelector("#modal-trigger-daily-report-btn"))==null||Uv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="group-knowledge"||t.saving)){t.saving=!0,M();try{await de("plugin:pro|trigger_group_daily_report",{groupId:t.group.id})&&b&&(b={...b,notice:u("已生成今日汇报并写入群聊")})}finally{t.saving=!1,a===t&&M()}}}),document.querySelectorAll("[data-reset-thread-provider]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="group-knowledge"||a.saving)return;const i=t.dataset.resetThreadProvider,d=t.dataset.resetThreadUuid;if(!i||!d)return;const g=a;g.saving=!0,g.error=void 0,M();try{await de("reset_group_thread_binding",{groupId:g.group.id,member:{providerId:i,uuid:d}})}finally{g.saving=!1,M()}})});const Ue=document.querySelector("#modal-adapters-json-input");Ue==null||Ue.addEventListener("input",()=>{var t;a.kind==="group-knowledge"&&(a.adaptersJsonDraft=Ue.value,a.error&&(a.error=void 0,(t=document.querySelector("#modal-error-box"))==null||t.remove()))}),(Hv=document.querySelector("#modal-adapters-reset-btn"))==null||Hv.addEventListener("click",async()=>{if(a.kind!=="group-knowledge"||a.saving)return;const t=a;t.saving=!0,t.error=void 0,M();try{const i=await O("reset_site_adapter_overrides");a===t&&(t.adaptersSnap=i,t.adaptersJsonDraft=i.overrideJson??"")}catch(i){a===t&&(t.error=String(i))}finally{t.saving=!1,M()}}),document.querySelectorAll("[data-ext-kind]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="external-agents"||a.saving)return;const i=t.dataset.extKind;i&&a.formKind!==i&&(a.formKind=i,a.error=void 0,M())})}),document.querySelectorAll("[data-brain-tab]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="brain"||a.saving)return;const i=t.dataset.brainTab;i&&a.tab!==i&&(a.tab=i,a.error=void 0,B())})}),document.querySelectorAll("[data-brain-preset-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="brain"||a.saving)return;const i=t.dataset.brainPresetId??"",d=nh.find(g=>g.presetId===i);d&&(a.nameDraft.trim()||(a.nameDraft=u(d.name)),a.baseUrlDraft=d.baseUrl,a.modelDraft=d.model,a.providerPresetDraft=d.presetId,a.supportsVisionDraft=d.supportsVision,a.fetchedModels=[],a.error=void 0,B())})}),document.querySelectorAll("[data-brain-account-key]").forEach(t=>{t.addEventListener("change",()=>{var d;if(a.kind!=="brain"||a.saving)return;const i=(d=t.dataset.brainAccountKey)==null?void 0:d.trim();i&&(t.checked?a.localBrainKeysDraft.includes(i)||(a.localBrainKeysDraft=[...a.localBrainKeysDraft,i]):a.localBrainKeysDraft=a.localBrainKeysDraft.filter(g=>g!==i),B())})}),(Ov=document.querySelector("#brain-keys-select-all-btn"))==null||Ov.addEventListener("click",()=>{if(a.kind!=="brain"||a.saving||!b)return;const t=!le(b.platform),i=new Set(a.localBrainKeysDraft);for(const d of sy(b,[]))i.add(Kn(d.providerId,d.uuid));for(const d of b.externalAgents??[])!t&&d.kind==="local_cli"||Ri(b,d)||i.add(Ki(d));a.localBrainKeysDraft=Array.from(i),B()}),(Gv=document.querySelector("#brain-keys-clear-btn"))==null||Gv.addEventListener("click",()=>{a.kind!=="brain"||a.saving||a.localBrainKeysDraft.length!==0&&(a.localBrainKeysDraft=[],B())}),(Wv=document.querySelector("#brain-local-pick-select"))==null||Wv.addEventListener("change",t=>{if(a.kind!=="brain")return;const i=t.currentTarget.value||Ka;a.localBrainIdDraft=i;const d=((b==null?void 0:b.externalAgents)??[]).find(g=>g.id===i);d?(a.nameDraft=d.name,a.baseUrlDraft=d.baseUrl,a.apiKeyDraft=d.apiKey,a.modelDraft=d.model,a.providerPresetDraft=d.providerPreset??"",a.supportsVisionDraft=!!d.supportsVision):(a.nameDraft=u("本机内置大脑"),a.baseUrlDraft="",a.apiKeyDraft="",a.modelDraft="",a.providerPresetDraft="",a.supportsVisionDraft=!0),a.fetchedModels=[],a.error=void 0,B()}),document.querySelectorAll("#brain-name-input, #brain-url-input, #brain-key-input, #brain-model-input").forEach(t=>{t.addEventListener("input",()=>{var i;a.kind==="brain"&&(t.id==="brain-name-input"?a.nameDraft=t.value:t.id==="brain-url-input"?a.baseUrlDraft=t.value:t.id==="brain-key-input"?a.apiKeyDraft=t.value:t.id==="brain-model-input"&&(a.modelDraft=t.value),a.error&&(a.error=void 0,(i=document.querySelector("#modal-error-box"))==null||i.remove()))})}),(Fv=document.querySelector("#brain-fetch-models-btn"))==null||Fv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="brain"||t.saving||t.fetchingModels)){t.fetchingModels=!0,t.error=void 0,B();try{const i=await O("fetch_openai_models",{baseUrl:t.baseUrlDraft.trim(),apiKey:t.apiKeyDraft.trim()});a===t&&(t.fetchedModels=i,!t.modelDraft.trim()&&i.length>0&&(t.modelDraft=i[0]))}catch(i){a===t&&(t.error=String(i))}finally{t.fetchingModels=!1,a===t&&B()}}}),(jv=document.querySelector("#brain-model-select"))==null||jv.addEventListener("change",t=>{if(a.kind!=="brain")return;const i=t.currentTarget.value.trim();if(i){a.modelDraft=i;const d=document.querySelector("#brain-model-input");d&&(d.value=i)}}),(Vv=document.querySelector("#brain-vision-checkbox"))==null||Vv.addEventListener("change",t=>{a.kind==="brain"&&(a.supportsVisionDraft=t.currentTarget.checked)}),(Kv=document.querySelector("#brain-open-direct-btn"))==null||Kv.addEventListener("click",async()=>{if(a.kind!=="brain"||a.saving)return;const t=To(e);Me="",qe="provider",await ue({kind:"none"}),await de("switch_account",{providerId:"api",uuid:t},null)&&le(e.platform)&&await ue({kind:"cue-auth",providerId:"api",uuid:t})}),(zv=document.querySelector("#brain-open-external-btn"))==null||zv.addEventListener("click",()=>{a.kind!=="brain"||a.saving||Ua()}),(Qv=document.querySelector("#brain-save-btn"))==null||Qv.addEventListener("click",async()=>{var d,g;const t=a;if(t.kind!=="brain"||t.saving)return;const i=!!(t.baseUrlDraft.trim()||t.modelDraft.trim());if(i&&(!t.baseUrlDraft.trim()||!t.modelDraft.trim())){t.tab="model",t.error=u("请填写完整的 Base URL 和模型名称"),B();return}t.saving=!0,t.error=void 0,B();try{const A=!le(e.platform),P=((d=t.localBrainIdDraft)==null?void 0:d.trim())||(A?Wi:Ka);if(i&&!await de("upsert_external_agent",{id:P,kind:"openai_api",name:t.nameDraft.trim()||u(A?"内置大脑":"本机内置大脑"),baseUrl:t.baseUrlDraft.trim(),apiKey:t.apiKeyDraft.trim(),model:t.modelDraft.trim(),command:"",args:[],workdir:null,providerPreset:t.providerPresetDraft||null,supportsVision:t.supportsVisionDraft,enableComputerUse:A?t.cuEnabledDraft:!1}))return;if(A){const q=t.cuBlocklistDraft.split(/\r?\n/).map(W=>W.trim()).filter(Boolean);b=await O("update_computer_use_settings",{settings:{enabled:t.cuEnabledDraft,approvalMode:t.cuApprovalModeDraft,maxSteps:t.cuMaxStepsDraft,appBlocklist:q,appAllowlist:((g=b==null?void 0:b.settings.computerUse)==null?void 0:g.appAllowlist)??[],allowRemoteControl:t.cuAllowRemoteControlDraft,serializeShellAndFile:t.cuSerializeShellFileDraft,localBrainAgentId:i?P:t.localBrainIdDraft||null,localBrainAgentKeys:t.localBrainKeysDraft}})}else{const q=b==null?void 0:b.settings.computerUse;b=await O("update_computer_use_settings",{settings:{enabled:(q==null?void 0:q.enabled)??!1,approvalMode:(q==null?void 0:q.approvalMode)??"auto_gui_ask_shell",maxSteps:(q==null?void 0:q.maxSteps)??0,appBlocklist:(q==null?void 0:q.appBlocklist)??[],appAllowlist:(q==null?void 0:q.appAllowlist)??[],allowRemoteControl:(q==null?void 0:q.allowRemoteControl)??!1,serializeShellAndFile:(q==null?void 0:q.serializeShellAndFile)??!1,localBrainAgentId:i?P:t.localBrainIdDraft||null,localBrainAgentKeys:t.localBrainKeysDraft}})}a===t&&(await ue({kind:"none"}),vt(u("内置大脑配置已保存")))}catch(A){a===t&&(t.error=String(A))}finally{t.saving=!1,a===t&&B()}}),document.querySelectorAll("[data-ext-preset-idx]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="external-agents"||a.saving)return;const i=Number(t.dataset.extPresetIdx??"-1"),d=oh[i];d&&(a.formKind=d.kind,a.nameDraft=d.name,a.baseUrlDraft=d.baseUrl??"",a.modelDraft=d.model??"",a.commandDraft=d.command??"",a.argsDraft=d.args??"",a.providerPresetDraft=d.presetId,a.supportsVisionDraft=d.supportsVision,a.fetchedModels=[],a.error=void 0,M())})}),(Zv=document.querySelector("#ext-agent-fetch-models-btn"))==null||Zv.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="external-agents"||t.saving||t.fetchingModels)){t.fetchingModels=!0,t.error=void 0,B();try{const i=await O("fetch_openai_models",{baseUrl:t.baseUrlDraft.trim(),apiKey:t.apiKeyDraft.trim()});a===t&&(t.fetchedModels=i,!t.modelDraft.trim()&&i.length>0&&(t.modelDraft=i[0]))}catch(i){a===t&&(t.error=String(i))}finally{t.fetchingModels=!1,a===t&&B()}}}),(Jv=document.querySelector("#ext-agent-model-select"))==null||Jv.addEventListener("change",t=>{if(a.kind!=="external-agents")return;const i=t.currentTarget.value.trim();if(i){a.modelDraft=i;const d=document.querySelector("#ext-agent-model-input");d&&(d.value=i)}}),(Yv=document.querySelector("#ext-agent-vision-checkbox"))==null||Yv.addEventListener("change",t=>{a.kind==="external-agents"&&(a.supportsVisionDraft=t.currentTarget.checked)}),(Xv=document.querySelector("#ext-agent-cu-checkbox"))==null||Xv.addEventListener("change",t=>{a.kind==="external-agents"&&(a.enableComputerUseDraft=t.currentTarget.checked)}),(eg=document.querySelector("#cu-enabled-checkbox"))==null||eg.addEventListener("change",t=>{a.kind==="brain"&&(a.cuEnabledDraft=t.currentTarget.checked)}),(tg=document.querySelector("#cu-remote-control-checkbox"))==null||tg.addEventListener("change",t=>{a.kind==="brain"&&(a.cuAllowRemoteControlDraft=t.currentTarget.checked)}),(ag=document.querySelector("#cu-serialize-shell-file-checkbox"))==null||ag.addEventListener("change",t=>{a.kind==="brain"&&(a.cuSerializeShellFileDraft=t.currentTarget.checked)}),(ng=document.querySelector("#cu-refresh-queue-btn"))==null||ng.addEventListener("click",async()=>{const t=a;if(t.kind==="brain")try{const i=await O("get_desktop_queue_status");a===t&&(t.cuQueueStatus=i,B())}catch{}}),(og=document.querySelector("#cu-approval-select"))==null||og.addEventListener("change",t=>{a.kind==="brain"&&(a.cuApprovalModeDraft=t.currentTarget.value)}),(ig=document.querySelector("#cu-max-steps-input"))==null||ig.addEventListener("input",t=>{if(a.kind!=="brain")return;const i=t.currentTarget.value.trim();if(!i){a.cuMaxStepsDraft=0;return}const d=Number(i);Number.isFinite(d)&&(a.cuMaxStepsDraft=Math.max(0,Math.min(100,Math.round(d))))}),(sg=document.querySelector("#cu-blocklist-input"))==null||sg.addEventListener("input",t=>{a.kind==="brain"&&(a.cuBlocklistDraft=t.currentTarget.value)}),(rg=document.querySelector("#cu-refresh-perms-btn"))==null||rg.addEventListener("click",async()=>{const t=a;if(t.kind==="brain")try{const i=await O("check_desktop_control_permissions");a===t&&(t.cuPerms=i,B())}catch(i){a===t&&(t.error=String(i),B())}}),(lg=document.querySelector("#cu-open-screen-perm-btn"))==null||lg.addEventListener("click",()=>{O("open_desktop_permission_settings",{kind:"screen_recording"}).catch(()=>{})}),(dg=document.querySelector("#cu-open-ax-perm-btn"))==null||dg.addEventListener("click",()=>{O("open_desktop_permission_settings",{kind:"accessibility"}).catch(()=>{})}),(cg=document.querySelector("#desktop-control-stop-btn"))==null||cg.addEventListener("click",()=>{O("stop_desktop_control").catch(()=>{})}),(ug=document.querySelector("#mcp-local-enabled"))==null||ug.addEventListener("change",t=>{a.kind==="brain"&&(a.localMcpEnabledDraft=t.currentTarget.checked)}),(pg=document.querySelector("#mcp-local-port"))==null||pg.addEventListener("input",t=>{if(a.kind!=="brain")return;const i=Number(t.currentTarget.value);Number.isFinite(i)&&(a.localMcpPortDraft=Math.round(i))});const J=async t=>{const i=a;if(!(i.kind!=="brain"||i.saving)){i.saving=!0,i.error=void 0,B();try{const d=await O("update_local_mcp_server",{enabled:i.localMcpEnabledDraft,port:Math.max(1024,Math.min(65535,i.localMcpPortDraft||19732)),regenerateToken:t});a===i&&(i.localMcpStatus=d,i.localMcpEnabledDraft=d.enabled,i.localMcpPortDraft=d.port,vt(u(t?"本地 MCP 密钥已重置":"本地 MCP 服务配置已保存")))}catch(d){a===i&&(i.error=String(d))}finally{i.saving=!1,a===i&&B()}}};(mg=document.querySelector("#mcp-local-save-btn"))==null||mg.addEventListener("click",()=>{J(!1)}),(vg=document.querySelector("#mcp-local-regen-btn"))==null||vg.addEventListener("click",()=>{J(!0)}),(gg=document.querySelector("#mcp-local-copy-cfg-btn"))==null||gg.addEventListener("click",t=>{if(a.kind!=="brain")return;const i=a.localMcpStatus,d=(i==null?void 0:i.endpoint)||`http://127.0.0.1:${a.localMcpPortDraft||19732}/mcp`,g=(i==null?void 0:i.token)||"",A=JSON.stringify({mcpServers:{"diehao-desktop":{type:"http",url:d,headers:g?{Authorization:`Bearer ${g}`}:{}}}},null,2);Et(A,t.currentTarget),vt(u("已复制 MCP 配置 JSON"))}),document.querySelectorAll("[data-mcp-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="brain"||a.saving)return;const i=t.dataset.mcpPreset;i==="playwright"?(a.mcpNameDraft="Playwright",a.mcpTransportDraft="stdio",a.mcpCommandDraft="npx",a.mcpArgsDraft="-y @playwright/mcp@latest"):i==="filesystem"?(a.mcpNameDraft="Filesystem",a.mcpTransportDraft="stdio",a.mcpCommandDraft="npx",a.mcpArgsDraft="-y @modelcontextprotocol/server-filesystem ~/Desktop"):i==="http"&&(a.mcpNameDraft="HTTP MCP",a.mcpTransportDraft="http",a.mcpUrlDraft="http://127.0.0.1:8931/mcp",a.mcpTokenDraft=""),a.error=void 0,B()})}),(bg=document.querySelector("#mcp-srv-transport"))==null||bg.addEventListener("change",t=>{a.kind==="brain"&&(a.mcpTransportDraft=t.currentTarget.value,B())}),document.querySelectorAll("#mcp-srv-name, #mcp-srv-cmd, #mcp-srv-args, #mcp-srv-url, #mcp-srv-token").forEach(t=>{t.addEventListener("input",()=>{a.kind==="brain"&&(t.id==="mcp-srv-name"?a.mcpNameDraft=t.value:t.id==="mcp-srv-cmd"?a.mcpCommandDraft=t.value:t.id==="mcp-srv-args"?a.mcpArgsDraft=t.value:t.id==="mcp-srv-url"?a.mcpUrlDraft=t.value:t.id==="mcp-srv-token"&&(a.mcpTokenDraft=t.value))})}),(fg=document.querySelector("#mcp-srv-add-btn"))==null||fg.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="brain"||t.saving)){t.saving=!0,t.error=void 0,B();try{const i={id:"",name:t.mcpNameDraft.trim(),enabled:!0,transport:t.mcpTransportDraft,command:t.mcpCommandDraft.trim(),args:t.mcpArgsDraft.trim()?t.mcpArgsDraft.trim().split(/\s+/):[],url:t.mcpUrlDraft.trim(),bearerToken:t.mcpTokenDraft.trim()};b=await O("upsert_mcp_server",{config:i}),a===t&&(t.mcpNameDraft="",t.mcpCommandDraft="",t.mcpArgsDraft="",t.mcpUrlDraft="",t.mcpTokenDraft="")}catch(i){a===t&&(t.error=String(i))}finally{t.saving=!1,a===t&&B()}}}),document.querySelectorAll("[data-mcp-toggle-id]").forEach(t=>{t.addEventListener("change",async()=>{var A;const i=a;if(i.kind!=="brain"||i.saving)return;const d=t.dataset.mcpToggleId,g=(A=e.settings.mcpServers)==null?void 0:A.find(P=>P.id===d);if(g)try{b=await O("upsert_mcp_server",{config:{...g,enabled:t.checked}}),a===i&&B()}catch(P){a===i&&(i.error=String(P),B())}})}),document.querySelectorAll("[data-mcp-test-id]").forEach(t=>{t.addEventListener("click",async()=>{var A;const i=a;if(i.kind!=="brain")return;const d=t.dataset.mcpTestId,g=(A=e.settings.mcpServers)==null?void 0:A.find(P=>P.id===d);if(!(!g||i.mcpTestingId)){i.mcpTestingId=g.id,i.error=void 0,B();try{const P=await O("test_mcp_server",{config:g});a===i&&(i.mcpTestResults[g.id]=P)}catch(P){a===i&&(i.mcpTestResults[g.id]={ok:!1,tools:[],error:String(P)})}finally{a===i&&(i.mcpTestingId=null,B())}}})}),document.querySelectorAll("[data-mcp-del-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=a;if(i.kind!=="brain"||i.saving)return;const d=t.dataset.mcpDelId;if(d)try{b=await O("delete_mcp_server",{id:d}),a===i&&B()}catch(g){a===i&&(i.error=String(g),B())}})});const Y=async(t,i=!1,d)=>{var A;const g=a;if(g.kind!=="brain"||g.saving)return!1;g.saving=!0,g.error=void 0,B();try{const P=b==null?void 0:b.settings.localGateway,q={enabled:g.gwEnabledDraft,port:Math.max(1024,Math.min(65535,g.gwPortDraft||19735)),allowLan:g.gwAllowLanDraft,apiKey:((A=g.gwStatus)==null?void 0:A.apiKey)||(P==null?void 0:P.apiKey)||"",pools:t??(P==null?void 0:P.pools)??[]},W=await O("plugin:pro|update_local_gateway_config",{config:q,regenerateKey:i});return b=await O("get_manager_state"),a===g&&(g.gwStatus=W,g.gwEnabledDraft=W.enabled,g.gwPortDraft=W.port,g.gwAllowLanDraft=W.allowLan,vt(d||u(i?"网关密钥已重置":"网关配置已保存"))),!0}catch(P){return a===g&&(g.error=String(P)),!1}finally{g.saving=!1,a===g&&B()}};(hg=document.querySelector("#gw-enabled-checkbox"))==null||hg.addEventListener("change",t=>{a.kind==="brain"&&(a.gwEnabledDraft=t.currentTarget.checked)}),(yg=document.querySelector("#gw-allow-lan-checkbox"))==null||yg.addEventListener("change",t=>{a.kind==="brain"&&(a.gwAllowLanDraft=t.currentTarget.checked)}),($g=document.querySelector("#gw-port-input"))==null||$g.addEventListener("input",t=>{if(a.kind!=="brain")return;const i=Number(t.currentTarget.value);Number.isFinite(i)&&(a.gwPortDraft=Math.round(i))}),(wg=document.querySelector("#gw-save-btn"))==null||wg.addEventListener("click",()=>{Y(void 0,!1)}),(kg=document.querySelector("#gw-regen-key-btn"))==null||kg.addEventListener("click",()=>{Y(void 0,!0)}),(xg=document.querySelector("#gw-toggle-key-btn"))==null||xg.addEventListener("click",()=>{a.kind==="brain"&&(a.gwShowKey=!a.gwShowKey,B())}),(Sg=document.querySelector("#gw-copy-url-btn"))==null||Sg.addEventListener("click",t=>{var d;if(a.kind!=="brain")return;const i=((d=a.gwStatus)==null?void 0:d.baseUrl)||`http://127.0.0.1:${a.gwPortDraft||19735}/v1`;Et(i,t.currentTarget),vt(u("已复制网关 Base URL"))}),(Ig=document.querySelector("#gw-copy-key-btn"))==null||Ig.addEventListener("click",t=>{var d,g;if(a.kind!=="brain")return;const i=((d=a.gwStatus)==null?void 0:d.apiKey)||((g=e.settings.localGateway)==null?void 0:g.apiKey)||"";if(!i){vt(u("请先点击「保存网关配置」生成密钥"));return}Et(i,t.currentTarget),vt(u("已复制网关 API Key"))}),(Ag=document.querySelector("#gw-copy-curl-btn"))==null||Ag.addEventListener("click",t=>{var P,q,W,K,re;if(a.kind!=="brain")return;const i=((P=a.gwStatus)==null?void 0:P.baseUrl)||`http://127.0.0.1:${a.gwPortDraft||19735}/v1`,d=((q=a.gwStatus)==null?void 0:q.apiKey)||((W=e.settings.localGateway)==null?void 0:W.apiKey)||"YOUR_API_KEY",g=((re=(K=e.settings.localGateway)==null?void 0:K.pools.find(te=>te.enabled))==null?void 0:re.modelAlias)||"muse-pool",A=`curl ${i}/chat/completions \\
  -H "Authorization: Bearer ${d}" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${g}","stream":true,"messages":[{"role":"user","content":"Hello, please introduce yourself briefly"}]}'`;Et(A,t.currentTarget),vt(u("已复制 curl 调用示例"))}),(Cg=document.querySelector("#gw-pool-name-input"))==null||Cg.addEventListener("input",t=>{a.kind==="brain"&&(a.gwPoolNameDraft=t.currentTarget.value)}),(Eg=document.querySelector("#gw-pool-alias-input"))==null||Eg.addEventListener("input",t=>{a.kind==="brain"&&(a.gwPoolAliasDraft=t.currentTarget.value)}),(Pg=document.querySelector("#gw-pool-strategy-select"))==null||Pg.addEventListener("change",t=>{a.kind==="brain"&&(a.gwPoolStrategyDraft=t.currentTarget.value)}),document.querySelectorAll("[data-gw-account-key]").forEach(t=>{t.addEventListener("change",()=>{var d;if(a.kind!=="brain"||a.saving)return;const i=(d=t.dataset.gwAccountKey)==null?void 0:d.trim();i&&(t.checked?a.gwPoolKeysDraft.includes(i)||(a.gwPoolKeysDraft=[...a.gwPoolKeysDraft,i]):a.gwPoolKeysDraft=a.gwPoolKeysDraft.filter(g=>g!==i),B())})}),(Dg=document.querySelector("#gw-pool-select-all-btn"))==null||Dg.addEventListener("click",()=>{a.kind!=="brain"||a.saving||(a.gwPoolKeysDraft=e.accounts.filter(t=>Zs.has(t.providerId)&&t.authState!=="logged_out").map(t=>Kn(t.providerId,t.uuid)),B())}),(Lg=document.querySelector("#gw-pool-clear-btn"))==null||Lg.addEventListener("click",()=>{a.kind!=="brain"||a.saving||a.gwPoolKeysDraft.length===0||(a.gwPoolKeysDraft=[],B())}),(Mg=document.querySelector("#gw-pool-cancel-edit-btn"))==null||Mg.addEventListener("click",()=>{a.kind!=="brain"||a.saving||(a.gwEditingPoolId=null,a.gwPoolNameDraft="",a.gwPoolAliasDraft="",a.gwPoolStrategyDraft="round_robin",a.gwPoolKeysDraft=[],a.error=void 0,B())}),(Tg=document.querySelector("#gw-pool-submit-btn"))==null||Tg.addEventListener("click",async()=>{var W;const t=a;if(t.kind!=="brain"||t.saving)return;const i=t.gwPoolAliasDraft.trim(),d=t.gwPoolNameDraft.trim()||i;if(!i){t.error=u("请填写对外 Model 别名（如 muse-pool）"),B();return}if(t.gwPoolKeysDraft.length===0){t.error=u("请至少勾选 1 个已登录协议账号"),B();return}const g=[...((W=b==null?void 0:b.settings.localGateway)==null?void 0:W.pools)??[]],A={id:t.gwEditingPoolId||`pool-${Date.now().toString(36)}`,name:d,modelAlias:i,enabled:!0,strategy:t.gwPoolStrategyDraft,accountKeys:[...t.gwPoolKeysDraft]},P=t.gwEditingPoolId?g.findIndex(K=>K.id===t.gwEditingPoolId):-1;P>=0?(A.enabled=g[P].enabled,g[P]=A):g.push(A),await Y(g,!1,P>=0?u("网关账号池已更新"):u("已添加网关账号池"))&&a===t&&(t.gwEditingPoolId=null,t.gwPoolNameDraft="",t.gwPoolAliasDraft="",t.gwPoolStrategyDraft="round_robin",t.gwPoolKeysDraft=[],B())}),document.querySelectorAll("[data-gw-pool-toggle-id]").forEach(t=>{t.addEventListener("change",async()=>{var A;if(a.kind!=="brain"||a.saving)return;const i=t.dataset.gwPoolToggleId,g=(((A=b==null?void 0:b.settings.localGateway)==null?void 0:A.pools)??[]).map(P=>P.id===i?{...P,enabled:t.checked}:P);await Y(g,!1,u("网关账号池状态已更新"))})}),document.querySelectorAll("[data-gw-pool-edit-id]").forEach(t=>{t.addEventListener("click",()=>{var g;if(a.kind!=="brain"||a.saving)return;const i=t.dataset.gwPoolEditId,d=(g=b==null?void 0:b.settings.localGateway)==null?void 0:g.pools.find(A=>A.id===i);d&&(a.gwEditingPoolId=d.id,a.gwPoolNameDraft=d.name,a.gwPoolAliasDraft=d.modelAlias,a.gwPoolStrategyDraft=d.strategy,a.gwPoolKeysDraft=[...d.accountKeys],a.error=void 0,B())})}),document.querySelectorAll("[data-gw-pool-del-id]").forEach(t=>{t.addEventListener("click",async()=>{var g;if(a.kind!=="brain"||a.saving)return;const i=t.dataset.gwPoolDelId,d=(((g=b==null?void 0:b.settings.localGateway)==null?void 0:g.pools)??[]).filter(A=>A.id!==i);a.gwEditingPoolId===i&&(a.gwEditingPoolId=null),await Y(d,!1,u("已删除网关账号池"))})}),document.querySelectorAll("[data-gw-pool-test-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=a;if(i.kind!=="brain"||i.gwPoolTestingId)return;const d=t.dataset.gwPoolTestId;if(d){i.gwPoolTestingId=d,i.error=void 0,B();try{const g=await O("plugin:pro|test_local_gateway_pool",{poolId:d});a===i&&(i.gwPoolTestResults[d]=g)}catch(g){a===i&&(i.gwPoolTestResults[d]={ok:!1,latencyMs:0,error:String(g)})}finally{a===i&&(i.gwPoolTestingId=null,B())}}})}),document.querySelectorAll("[data-ext-direct-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="external-agents"||a.saving)return;const i=t.dataset.extDirectId,d=(e.externalAgents??[]).find(P=>P.id===i);if(!d)return;const g=d.kind==="openai_api"?"api":"cli";Me="",qe="provider",await ue({kind:"none"}),await de("switch_account",{providerId:g,uuid:d.id},null)&&le(e.platform)&&await ue({kind:"cue-auth",providerId:g,uuid:d.id})})}),document.querySelectorAll("[data-edit-ext-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="external-agents"||a.saving)return;const i=t.dataset.editExtId,d=(e.externalAgents??[]).find(g=>g.id===i);d&&(a.editingId=d.id,a.formKind=d.kind,a.nameDraft=d.name,a.baseUrlDraft=d.baseUrl,a.apiKeyDraft=d.apiKey,a.modelDraft=d.model,a.commandDraft=d.command,a.argsDraft=d.args.join(" "),a.workdirDraft=d.workdir??"",a.providerPresetDraft=d.providerPreset??"",a.supportsVisionDraft=!!d.supportsVision,a.enableComputerUseDraft=!!d.enableComputerUse,a.fetchedModels=[],a.error=void 0,M())})}),document.querySelectorAll("[data-delete-ext-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="external-agents"||a.saving)return;const i=t.dataset.deleteExtId;if(!i)return;const d=a;d.saving=!0,d.error=void 0,M();try{await de("delete_external_agent",{id:i})&&a===d&&d.editingId===i&&(d.editingId=null,d.nameDraft="",d.baseUrlDraft="",d.apiKeyDraft="",d.modelDraft="",d.commandDraft="",d.argsDraft="",d.workdirDraft="")}finally{d.saving=!1,M()}})}),(qg=document.querySelector("#ext-agent-cancel-edit-btn"))==null||qg.addEventListener("click",()=>{a.kind!=="external-agents"||a.saving||(a.editingId=null,a.nameDraft="",a.baseUrlDraft="",a.apiKeyDraft="",a.modelDraft="",a.commandDraft="",a.argsDraft="",a.workdirDraft="",a.error=void 0,M())}),(_g=document.querySelector("#modal-lightweight-toggle"))==null||_g.addEventListener("change",t=>{a.kind==="rename"&&(a.lightweightChat=t.target.checked)}),document.querySelectorAll("#ext-agent-name-input, #ext-agent-url-input, #ext-agent-key-input, #ext-agent-model-input, #ext-agent-cmd-input, #ext-agent-args-input, #ext-agent-workdir-input").forEach(t=>{t.addEventListener("input",()=>{var i;a.kind==="external-agents"&&(t.id==="ext-agent-name-input"?a.nameDraft=t.value:t.id==="ext-agent-url-input"?a.baseUrlDraft=t.value:t.id==="ext-agent-key-input"?a.apiKeyDraft=t.value:t.id==="ext-agent-model-input"?a.modelDraft=t.value:t.id==="ext-agent-cmd-input"?a.commandDraft=t.value:t.id==="ext-agent-args-input"?a.argsDraft=t.value:t.id==="ext-agent-workdir-input"&&(a.workdirDraft=t.value),a.error&&(a.error=void 0,(i=document.querySelector("#modal-error-box"))==null||i.remove()))})}),(Bg=document.querySelector("#ext-agent-save-btn"))==null||Bg.addEventListener("click",async()=>{if(a.kind!=="external-agents"||a.saving)return;const t=a;t.saving=!0,t.error=void 0,M();try{const i=t.argsDraft.trim()?t.argsDraft.trim().split(/\s+/):[];await de("upsert_external_agent",{id:t.editingId,kind:t.formKind,name:t.nameDraft.trim(),baseUrl:t.baseUrlDraft.trim(),apiKey:t.apiKeyDraft.trim(),model:t.modelDraft.trim(),command:t.commandDraft.trim(),args:i,workdir:t.workdirDraft.trim()||null,providerPreset:t.providerPresetDraft||null,supportsVision:t.supportsVisionDraft,enableComputerUse:t.enableComputerUseDraft})&&a===t&&(t.editingId=null,t.nameDraft="",t.baseUrlDraft="",t.apiKeyDraft="",t.modelDraft="",t.commandDraft="",t.argsDraft="",t.workdirDraft="",t.providerPresetDraft="",t.supportsVisionDraft=!1,t.enableComputerUseDraft=!1,t.fetchedModels=[])}finally{t.saving=!1,M()}}),(Ng=document.querySelector("#modal-advanced-details"))==null||Ng.addEventListener("toggle",t=>{(a.kind==="add"||a.kind==="rename")&&(a.advancedExpanded=t.currentTarget.open)}),document.querySelectorAll("#modal-alias-input, #modal-proxy-input, #modal-timezone-input, #modal-shortcut-input, #modal-group-name-input").forEach(t=>{t.addEventListener("input",()=>{var i,d,g,A;a.kind==="add"||a.kind==="rename"?(t.id==="modal-proxy-input"?(a.proxyDraft=t.value,a.proxyTestResult=null,(i=document.querySelector("#proxy-test-result"))==null||i.remove()):t.id==="modal-timezone-input"?a.timezoneDraft=t.value:a.draft=t.value,a.error&&(a.error=void 0,(d=document.querySelector("#modal-error-box"))==null||d.remove())):a.kind==="group"?(a.nameDraft=t.value,a.error&&(a.error=void 0,(g=document.querySelector("#modal-error-box"))==null||g.remove())):a.kind==="settings"&&(a.globalShortcut=t.value,a.error&&(a.error=void 0,(A=document.querySelector("#modal-error-box"))==null||A.remove()))}),t.addEventListener("keydown",async i=>{var d;if(i.key==="Enter"&&!an(i))i.preventDefault(),(d=document.querySelector("#modal-confirm-btn"))==null||d.click();else if(i.key==="Escape"){if((a.kind==="add"||a.kind==="rename"||a.kind==="group"||a.kind==="settings")&&a.saving)return;i.preventDefault(),i.stopPropagation(),await ue({kind:"none"})}})});const j=async()=>{zl(a)||await Zl()};(Rg=document.querySelector("#modal-cancel-btn"))==null||Rg.addEventListener("click",j),(Ug=document.querySelector("#settings-close-x-btn"))==null||Ug.addEventListener("click",j),(Hg=document.querySelector("#sync-close-x-btn"))==null||Hg.addEventListener("click",j),(Og=document.querySelector("#modal-confirm-btn"))==null||Og.addEventListener("click",async()=>{var i,d,g,A,P,q;const t=a;if(t.kind==="add"||t.kind==="rename"){if(t.saving)return;const W=Oo(e.platform),K=t.draft.trim(),re=W?t.proxyPoolIdDraft.trim():void 0,te=W&&re?t.proxyPoolNodeIdDraft.trim():void 0,Z=W&&!re?t.proxyDraft.trim():void 0,xe=t.timezoneDraft.trim();if(t.kind==="add"&&t.batchMode){const $e=Fr(t.batchTextDraft??"",t.batchFiles??[]);if($e.length===0){t.error=u("请先粘贴批量 Cookie 或选择 Cookie 文件"),M();return}if($e.length>100){t.error=u("单次批量导入最多支持 100 个账号"),M();return}t.error=void 0,t.batchResult=null,t.saving=!0,M();const Ae=W&&!re?!!t.proxyViaRelayDraft:void 0;let V=!1;try{const se=await O("plugin:pro|batch_import_accounts",{providerId:t.providerId,items:$e,proxyUrl:Z??"",timezone:xe,proxyPoolId:re||void 0,proxyPoolNodeId:te||void 0,proxyViaRelay:Ae});b=se.snapshot,Xe(b),t.batchResult={total:se.total,succeeded:se.succeeded,failed:se.failed,results:se.results},V=se.failed===0}catch(se){t.error=String(se)}finally{t.saving=!1,a===t&&(M(),V||(i=document.querySelector("#modal-error-box"))==null||i.scrollIntoView({block:"nearest"}))}V&&a===t&&await ue({kind:"none"});return}t.error=void 0,t.saving=!0,M();let _e=!1;try{const $e=(t.cookieDraft??"").trim(),Ae=W&&!re?!!t.proxyViaRelayDraft:void 0;_e=t.kind==="add"?await de("add_account",{providerId:t.providerId,alias:K,proxyUrl:Z??"",timezone:xe,rawCookies:$e||void 0,proxyPoolId:re||void 0,proxyPoolNodeId:te||void 0,proxyViaRelay:Ae}):await de("rename_account",{providerId:t.account.providerId,uuid:t.account.uuid,alias:K,proxyUrl:Z??"",timezone:xe,proxyPoolId:W?re??"":void 0,proxyPoolNodeId:W?te??"":void 0,proxyViaRelay:Ae}),_e&&t.kind==="rename"&&(t.account.providerId==="hark"||t.account.providerId==="muse"||t.account.providerId==="dot")&&!!t.lightweightChat!=!!t.account.lightweightChat&&(_e=await de("set_account_lightweight_chat",{providerId:t.account.providerId,uuid:t.account.uuid,enabled:!!t.lightweightChat})),_e&&t.kind==="rename"&&$e&&(_e=await de("import_account_cookies",{providerId:t.account.providerId,uuid:t.account.uuid,rawCookies:$e}))}finally{t.saving=!1,a===t&&!_e&&(M(),(d=document.querySelector("#modal-error-box"))==null||d.scrollIntoView({block:"nearest"}))}_e&&a===t&&await ue({kind:"none"})}else if(t.kind==="settings"){if(t.saving||t.pickingDownloadDirectory)return;t.error=void 0,t.saving=!0,M();let W=!1;try{const K=b==null?void 0:b.settings.browserBridge,re=!!b&&!le(b.platform)&&(!!(K!=null&&K.enabled)!==t.bridgeEnabled||((K==null?void 0:K.port)??17865)!==t.bridgePort||((K==null?void 0:K.maxAgentSteps)??12)!==t.bridgeMaxSteps||((K==null?void 0:K.requireApprovalForSensitive)??!0)!==t.bridgeRequireApproval);if(W=await de("update_app_settings",{minimizeToTray:t.minimizeToTray,preventSleep:t.preventSleep,telemetryEnabled:t.telemetryEnabled,globalShortcut:t.globalShortcut.trim(),autoApprove:t.autoApprove,isolateSameProxyKeepAlive:t.isolateSameProxyKeepAlive,maxWarmDesktopViews:t.maxWarmDesktopViews,idleReclaimMins:t.idleReclaimMins,silentSyncIntervalMins:t.silentSyncIntervalMins,enableProtocolTransport:t.enableProtocolTransport,uiZoomPercent:t.uiZoomPercent,replyNotificationEnabled:t.replyNotificationEnabled,replySoundEnabled:t.replySoundEnabled,replySoundPreset:t.replySoundPreset,replySoundVolume:t.replySoundVolume,replySoundCustomName:t.clearReplySoundCustom?null:t.replySoundCustomName,replySoundCustomDataUrl:t.clearReplySoundCustom?null:t.replySoundCustomDataUrl,clearReplySoundCustom:t.clearReplySoundCustom,notifyOnlyWhenBackground:t.notifyOnlyWhenBackground,downloadDirectory:!le(e.platform)&&t.downloadDirectory!==((b==null?void 0:b.settings.downloadDirectory)??"")?t.downloadDirectory:void 0,translationEngine:t.translationEngine,translationTargetLang:t.translationTargetLang,translationSecondaryLang:t.translationSecondaryLang,translationMuseUuids:t.translationMuseUuids}),W&&re)try{const te=await O("update_browser_bridge_config",{enabled:t.bridgeEnabled,port:t.bridgePort,maxAgentSteps:t.bridgeMaxSteps,requireApprovalForSensitive:t.bridgeRequireApproval,regenerateToken:!1});b=te.snapshot,t.bridgeStatus=te.status}catch(te){t.error=String(te),W=!1}}finally{t.saving=!1,a===t&&!W&&(M(),(g=document.querySelector("#modal-error-box"))==null||g.scrollIntoView({block:"nearest"}))}W&&a===t&&await ue({kind:"none"})}else if(t.kind==="group"){if(t.saving)return;t.error=void 0,t.saving=!0,M();let W=!1;try{t.group?W=await de("update_group_chat",{groupId:t.group.id,name:t.nameDraft.trim(),members:t.selectedMembers}):(qe="groups",W=await de("create_group_chat",{name:t.nameDraft.trim(),members:t.selectedMembers}))}finally{t.saving=!1,a===t&&!W&&(M(),(A=document.querySelector("#modal-error-box"))==null||A.scrollIntoView({block:"nearest"}))}W&&a===t&&await ue({kind:"none"})}else if(t.kind==="group-knowledge"){if(t.saving)return;if(t.tab==="adapters"){t.saving=!0,t.error=void 0,M();let re=!1;try{const te=await O("save_site_adapter_overrides",{rawJson:t.adaptersJsonDraft});a===t&&(t.adaptersSnap=te,t.adaptersJsonDraft=te.overrideJson??"",re=!0)}catch(te){a===t&&(t.error=String(te))}finally{t.saving=!1,a===t&&!re&&M()}re&&a===t&&await ue({kind:"none"});return}const W=t.tplNameDraft.trim().length>0||!!t.editingTemplateId;if(W&&!t.tplNameDraft.trim()){t.tab="templates",t.error=u("请填写接力模板名称"),M();return}if((t.skillNameDraft.trim()||t.skillContentDraft.trim())&&!we(t)){M();return}t.saving=!0,t.error=void 0,M();let K=!1;try{if(Mt()&&W){if(!await de("plugin:pro|save_group_relay_template",{groupId:t.group.id,template:{id:t.editingTemplateId??"",name:t.tplNameDraft.trim(),description:t.tplDescDraft.trim(),steps:t.tplStepsDraft,createdAtMs:0,updatedAtMs:0}}))return;if(a===t){const Z=e.groupChats.find(xe=>xe.id===t.group.id)??t.group;t.editingTemplateId=null,t.tplNameDraft="",t.tplDescDraft="",t.tplStepsDraft=Z.members[0]?[{member:{...Z.members[0]},stagePrompt:"",expectedDeliverable:""}]:[]}}if(!await de("update_group_knowledge",{groupId:t.group.id,sharedContext:t.contextDraft.trim(),sharedSkills:t.skillsDraft,memberRoles:t.rolesDraft.map(te=>({member:te.member,role:te.role.trim(),cueAgentUid:te.cueAgentUid||null,workNote:(te.workNote??"").trim(),workNoteUpdatedAtMs:te.workNoteUpdatedAtMs??0})).filter(te=>te.role.length>0||!!te.cueAgentUid||te.workNote.length>0)}))return;if(Mt()){const Z=(e.groupChats.find($e=>$e.id===t.group.id)??t.group).automation,xe=t.autoDraft,_e=xe.stallRemindEnabled!==!!(Z!=null&&Z.stallRemindEnabled)||xe.stallRemindMins!==((Z==null?void 0:Z.stallRemindMins)??30)||xe.stallEscalateMins!==((Z==null?void 0:Z.stallEscalateMins)??30)||xe.dndEnabled!==!!(Z!=null&&Z.dndEnabled)||xe.dndStart!==((Z==null?void 0:Z.dndStart)??"23:00")||xe.dndEnd!==((Z==null?void 0:Z.dndEnd)??"08:00")||xe.dailyReportEnabled!==!!(Z!=null&&Z.dailyReportEnabled)||xe.dailyReportTime!==((Z==null?void 0:Z.dailyReportTime)??"20:00")||xe.dailyReportUseBrain!==!!(Z!=null&&Z.dailyReportUseBrain)||xe.dailyReportPushIm!==!!(Z!=null&&Z.dailyReportPushIm);t.tab==="automation"||_e?K=await de("plugin:pro|update_group_automation",{groupId:t.group.id,automation:t.autoDraft}):K=!0}else K=!0}finally{t.saving=!1,a===t&&!K&&(M(),(P=document.querySelector("#modal-error-box"))==null||P.scrollIntoView({block:"nearest"}))}K&&a===t&&await ue({kind:"none"})}else if(t.kind==="delete-group")await ue({kind:"none"}),await de("delete_group_chat",{groupId:t.group.id});else if(t.kind==="proxy-pool"){if(t.saving)return;const W=t.proxiesDraft.split(/\r?\n/).map(re=>re.trim()).filter(Boolean);t.error=void 0,t.saving=!0,M();let K=!1;try{K=await de("save_proxy_pool",{id:t.poolId,name:t.nameDraft.trim(),rawProxies:W,timezone:t.timezoneDraft.trim()||null,accountKeys:t.selectedAccounts,subscriptionUrl:t.subUrlDraft.trim()||null,nodeFilter:t.subFilterDraft.trim()||null,subscriptionNodes:t.subNodes.length>0?t.subNodes:null,bypassTun:t.bypassTunDraft,dynamicRotating:t.dynamicRotatingDraft,enableIpv6:t.relayEnableIpv6Draft})}finally{t.saving=!1,a===t&&!K&&(M(),(q=document.querySelector("#modal-error-box"))==null||q.scrollIntoView({block:"nearest"}))}K&&a===t&&(await ue({kind:"none"}),Ff(n.id))}else t.kind==="remove"&&(await ue({kind:"none"}),await de("remove_account",{providerId:t.account.providerId,uuid:t.account.uuid}))});const H=async()=>{a.kind==="none"&&await ue({kind:"dashboard",providerFilter:Ub,statusFilter:Hb,refreshingAll:ps})},ge=async()=>{a.kind==="none"&&await ue({kind:"custom-provider",nameDraft:"",shortNameDraft:"",entryUrlDraft:"",allowedHostsDraft:""})},ke=async()=>{a.kind==="none"&&await ue({kind:"prompt-templates",editingId:null,shortcutDraft:"",titleDraft:"",contentDraft:""})};if((Gg=document.querySelector("#open-dashboard-btn"))==null||Gg.addEventListener("click",()=>{H()}),(Wg=document.querySelector("#open-custom-provider-btn"))==null||Wg.addEventListener("click",()=>{ge()}),(Fg=document.querySelector("#open-prompt-templates-btn"))==null||Fg.addEventListener("click",()=>{ke()}),(jg=document.querySelector("#direct-template-btn"))==null||jg.addEventListener("click",()=>{ke()}),(Vg=document.querySelector("#group-template-btn"))==null||Vg.addEventListener("click",()=>{ke()}),(Kg=document.querySelector("#direct-note-btn"))==null||Kg.addEventListener("click",()=>{a.kind==="none"&&ue({kind:"note-picker",target:"direct",query:""})}),(zg=document.querySelector("#group-note-btn"))==null||zg.addEventListener("click",()=>{a.kind==="none"&&ue({kind:"note-picker",target:"group",query:""})}),(Qg=document.querySelector("#open-notes-mobile-btn"))==null||Qg.addEventListener("click",()=>{a.kind==="none"&&ue({kind:"notes-mobile",query:""})}),(Zg=document.querySelector("#notes-new-btn"))==null||Zg.addEventListener("click",()=>{ue({kind:"note-editor",noteId:null,titleDraft:"",contentDraft:"",tagsDraft:"",pinnedDraft:!1,sourceLabelDraft:null,previewMode:!1})}),document.querySelectorAll("[data-open-note-id]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.openNoteId,d=(e.notes??[]).find(g=>g.id===i);d&&ue({kind:"note-editor",noteId:d.id,titleDraft:d.title,contentDraft:d.content,tagsDraft:(d.tags??[]).join(", "),pinnedDraft:d.pinned,sourceLabelDraft:d.sourceLabel??null,previewMode:!0})})}),(Jg=document.querySelector("#notes-mobile-search-input"))==null||Jg.addEventListener("input",t=>{a.kind==="notes-mobile"&&(a.query=t.currentTarget.value,M())}),(Yg=document.querySelector("#note-picker-search-input"))==null||Yg.addEventListener("input",t=>{a.kind==="note-picker"&&(a.query=t.currentTarget.value,M())}),document.querySelectorAll("[data-pick-note-id]").forEach(t=>{t.addEventListener("click",async()=>{if(a.kind!=="note-picker")return;const i=(e.notes??[]).find(g=>g.id===t.dataset.pickNoteId);if(!i)return;const d=`[${u("笔记")}: ${i.title}]
${i.content}`;if(a.target==="group"&&e.activeGroupId){const g=Ft[e.activeGroupId]??"";Ft[e.activeGroupId]=g.trim()?`${g}

${d}`:d}else if(e.activeAccount){const g=`${e.activeAccount.providerId}:${e.activeAccount.uuid}`,A=Ra[g]??"";Ra[g]=A.trim()?`${A}

${d}`:d}await ue({kind:"none"})})}),(Xg=document.querySelector("#note-title-input"))==null||Xg.addEventListener("input",t=>{a.kind==="note-editor"&&(a.titleDraft=t.currentTarget.value)}),(eb=document.querySelector("#note-tags-input"))==null||eb.addEventListener("input",t=>{a.kind==="note-editor"&&(a.tagsDraft=t.currentTarget.value)}),(tb=document.querySelector("#note-content-input"))==null||tb.addEventListener("input",t=>{if(a.kind==="note-editor"){const i=t.currentTarget.value;a.contentDraft=i;const d=!i.trim(),g=document.querySelector("#note-copy-btn");g&&(g.disabled=d);const A=document.querySelector("#note-insert-chat-btn");A&&(A.disabled=d);const P=document.querySelector("#note-push-group-ctx-btn");P&&(P.disabled=!!a.saving||d)}}),(ab=document.querySelector("#note-pin-toggle-btn"))==null||ab.addEventListener("click",()=>{a.kind!=="note-editor"||a.saving||(a.pinnedDraft=!a.pinnedDraft,M())}),(nb=document.querySelector("#note-preview-toggle-btn"))==null||nb.addEventListener("click",()=>{a.kind==="note-editor"&&(a.previewMode=!a.previewMode,M())}),(ob=document.querySelector("#note-copy-btn"))==null||ob.addEventListener("click",t=>{a.kind==="note-editor"&&Et(a.contentDraft,t.currentTarget)}),(ib=document.querySelector("#note-export-md-btn"))==null||ib.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="note-editor"||t.saving||!t.noteId)){t.saving=!0,t.error=void 0,M();try{const i=await O("export_note_markdown",{noteId:t.noteId});i.savedPath&&vt(u("已导出至：{0}",i.savedPath))}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.saving=!1,M())}}}),document.querySelectorAll("[data-ai-note-access-toggle]").forEach(t=>{t.addEventListener("change",async()=>{const i=t.checked;try{b=await O("set_ai_note_access",{enabled:i}),b.notice=u(i?"已开启 AI 读写全局笔记本":"已关闭 AI 读写全局笔记本"),B()}catch(d){t.checked=!i,b&&(b.notice=String(d),B())}})}),document.querySelectorAll("[data-ai-note-open]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.aiNoteOpen;if(!i)return;const d=(e.notes??[]).find(g=>g.id===i);if(!d){b&&(b.notice=u("该笔记已被移除"),B());return}ue({kind:"note-editor",noteId:d.id,titleDraft:d.title,contentDraft:d.content,tagsDraft:(d.tags??[]).join(", "),pinnedDraft:d.pinned,sourceLabelDraft:d.sourceLabel??null,previewMode:!0})})}),document.querySelectorAll("[data-ai-note-approve], [data-ai-note-reject]").forEach(t=>{t.addEventListener("click",async()=>{const i=!!t.dataset.aiNoteApprove,d=t.dataset.aiNoteApprove||t.dataset.aiNoteReject,g=t.dataset.aiNoteScope,A=t.dataset.aiNoteTarget,P=t.dataset.aiNoteMsg;if(!(!d||!g||!A||!P))try{b=await O("resolve_ai_note_action",{scope:g,targetId:A,msgId:P,actionId:d,approve:i}),B()}catch(q){b&&(b.notice=String(q),B())}})}),document.querySelectorAll("[data-ai-note-undo]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.aiNoteUndo,d=t.dataset.aiNoteScope,g=t.dataset.aiNoteTarget,A=t.dataset.aiNoteMsg;if(!(!i||!d||!g||!A))try{b=await O("undo_ai_note_action",{scope:d,targetId:g,msgId:A,actionId:i}),b.notice=u("已撤销 AI 笔记修改"),B()}catch(P){b&&(b.notice=String(P),B())}})}),(sb=document.querySelector("#note-insert-chat-btn"))==null||sb.addEventListener("click",async()=>{if(a.kind!=="note-editor")return;const i=`[${a.titleDraft.trim()||u("笔记")}]
${a.contentDraft.trim()}`;if(qe==="groups"&&e.activeGroupId){const d=Ft[e.activeGroupId]??"";Ft[e.activeGroupId]=d.trim()?`${d}

${i}`:i}else if(e.activeAccount){const d=`${e.activeAccount.providerId}:${e.activeAccount.uuid}`,g=Ra[d]??"";Ra[d]=g.trim()?`${g}

${i}`:i}await ue({kind:"none"})}),(rb=document.querySelector("#note-push-group-ctx-btn"))==null||rb.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="note-editor"||t.saving||!e.activeGroupId)){t.saving=!0,t.error=void 0,M();try{const d=`【${t.titleDraft.trim()||u("笔记")}】
${t.contentDraft.trim()}`.slice(0,1800);b=await O("append_group_shared_context",{groupId:e.activeGroupId,snippet:d}),b.notice=u("已写入当前群共享上下文"),await ue({kind:"none"})}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.saving=!1,M())}}}),(lb=document.querySelector("#note-delete-btn"))==null||lb.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="note-editor"||t.saving||!t.noteId)){t.saving=!0,t.error=void 0,M();try{b=await O("delete_note",{noteId:t.noteId}),await ue({kind:"none"})}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.saving=!1,M())}}}),(db=document.querySelector("#note-save-btn"))==null||db.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="note-editor"||t.saving)){t.saving=!0,t.error=void 0,M();try{const i=t.tagsDraft.split(/[,，、\n]+/).map(d=>d.trim()).filter(Boolean);b=await O("upsert_note",{id:t.noteId,title:t.titleDraft,content:t.contentDraft,tags:i,pinned:t.pinnedDraft,sourceLabel:t.sourceLabelDraft}),await ue({kind:"none"})}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.saving=!1,M())}}}),document.querySelectorAll("[data-delete-custom-provider]").forEach(t=>{t.addEventListener("click",async i=>{i.stopPropagation();const d=t.dataset.deleteCustomProvider;if(d)if(a.kind==="custom-provider"){if(a.saving)return;a.saving=!0,a.error=void 0,M();try{b=await O("delete_custom_provider",{providerId:d}),Xe(b)}catch(g){a.kind==="custom-provider"&&(a.error=String(g))}finally{a.kind==="custom-provider"&&(a.saving=!1,M())}}else await de("delete_custom_provider",{providerId:d})})}),document.querySelectorAll("[data-custom-site-preset]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="custom-provider"||a.saving)return;const i=Number(t.dataset.customSitePreset??"-1"),d=ph[i];d&&(a.nameDraft=d.name,a.shortNameDraft=d.shortName,a.entryUrlDraft=d.entryUrl,a.allowedHostsDraft=d.allowedHosts,a.error=void 0,M())})}),(cb=document.querySelector("#custom-site-name"))==null||cb.addEventListener("input",t=>{a.kind==="custom-provider"&&(a.nameDraft=t.currentTarget.value)}),(ub=document.querySelector("#custom-site-short"))==null||ub.addEventListener("input",t=>{a.kind==="custom-provider"&&(a.shortNameDraft=t.currentTarget.value)}),(pb=document.querySelector("#custom-site-url"))==null||pb.addEventListener("input",t=>{a.kind==="custom-provider"&&(a.entryUrlDraft=t.currentTarget.value)}),(mb=document.querySelector("#custom-site-hosts"))==null||mb.addEventListener("input",t=>{a.kind==="custom-provider"&&(a.allowedHostsDraft=t.currentTarget.value)}),(vb=document.querySelector("#custom-site-save-btn"))==null||vb.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="custom-provider"||t.saving)){t.saving=!0,t.error=void 0,M();try{const i=t.allowedHostsDraft.split(/[\s,，]+/).map(d=>d.trim()).filter(Boolean);b=await O("add_custom_provider",{name:t.nameDraft.trim(),shortName:t.shortNameDraft.trim(),entryUrl:t.entryUrlDraft.trim(),allowedHosts:i}),Xe(b),a===t&&(t.nameDraft="",t.shortNameDraft="",t.entryUrlDraft="",t.allowedHostsDraft="")}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.saving=!1,M())}}}),(gb=document.querySelector("#tpl-shortcut-input"))==null||gb.addEventListener("input",t=>{a.kind==="prompt-templates"&&(a.shortcutDraft=t.currentTarget.value)}),(bb=document.querySelector("#tpl-title-input"))==null||bb.addEventListener("input",t=>{a.kind==="prompt-templates"&&(a.titleDraft=t.currentTarget.value)}),(fb=document.querySelector("#tpl-content-input"))==null||fb.addEventListener("input",t=>{a.kind==="prompt-templates"&&(a.contentDraft=t.currentTarget.value)}),(hb=document.querySelector("#tpl-cancel-edit-btn"))==null||hb.addEventListener("click",()=>{a.kind!=="prompt-templates"||a.saving||(a.editingId=null,a.shortcutDraft="",a.titleDraft="",a.contentDraft="",a.error=void 0,M())}),document.querySelectorAll("[data-edit-tpl-id]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="prompt-templates"||a.saving)return;const i=(e.promptTemplates??[]).find(d=>d.id===t.dataset.editTplId);i&&(a.editingId=i.id,a.shortcutDraft=i.shortcut,a.titleDraft=i.title,a.contentDraft=i.content,a.error=void 0,M())})}),document.querySelectorAll("[data-delete-tpl-id]").forEach(t=>{t.addEventListener("click",async()=>{const i=a;if(i.kind!=="prompt-templates"||i.saving)return;const d=t.dataset.deleteTplId;if(d){i.saving=!0,i.error=void 0,M();try{b=await O("delete_prompt_template",{id:d}),i.editingId===d&&(i.editingId=null,i.shortcutDraft="",i.titleDraft="",i.contentDraft="")}catch(g){a===i&&(i.error=String(g))}finally{a===i&&(i.saving=!1,M())}}})}),(yb=document.querySelector("#tpl-save-btn"))==null||yb.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="prompt-templates"||t.saving)){t.saving=!0,t.error=void 0,M();try{b=await O("save_prompt_template",{id:t.editingId,shortcut:t.shortcutDraft.trim(),title:t.titleDraft.trim(),content:t.contentDraft.trim()}),a===t&&(t.editingId=null,t.shortcutDraft="",t.titleDraft="",t.contentDraft="")}catch(i){a===t&&(t.error=String(i))}finally{a===t&&(t.saving=!1,M())}}}),document.querySelectorAll("[data-dash-status]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="dashboard")return;const i=t.dataset.dashStatus;i&&(Hb=i,a.statusFilter=i,M())})}),document.querySelectorAll("[data-dash-provider]").forEach(t=>{t.addEventListener("click",()=>{if(a.kind!=="dashboard")return;const i=t.dataset.dashProvider??"all";Ub=i,a.providerFilter=i,M()})}),($b=document.querySelector("#dash-refresh-all-btn"))==null||$b.addEventListener("click",async()=>{const t=a;if(!(t.kind!=="dashboard"||t.refreshingAll)){ps=!0,t.refreshingAll=!0,M();try{b=await O("trigger_quota_sync")}catch{}finally{ps=!1,a===t&&(t.refreshingAll=!1,M())}}}),document.querySelectorAll("[data-dash-switch-provider]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.dashSwitchProvider,d=t.dataset.dashSwitchUuid;if(!i||!d)return;if(await ue({kind:"none"}),qe="provider",At(dt(i,d)),await de("switch_account",{providerId:i,uuid:d})&&le(e.platform)){const A=b==null?void 0:b.accounts.find(P=>P.providerId===i&&P.uuid===d);ot(A)&&await ue({kind:"cue-auth",providerId:i,uuid:d})}})}),document.querySelectorAll("[data-jump-hit-group]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.jumpHitGroup,d=t.dataset.jumpMsgId;!i||!d||(bi=d,da="",Aa="",At(La(i)),le(e.platform)&&(qe="groups",jt=!1),await de("select_group_chat",{groupId:i}))})}),document.querySelectorAll("[data-jump-hit-provider]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.jumpHitProvider,d=t.dataset.jumpHitUuid,g=t.dataset.jumpHitTopic,A=t.dataset.jumpMsgId;if(!(!i||!d||!A)){if(bi=A,da="",Aa="",At(dt(i,d)),$t=!1,g)try{b=await O("switch_direct_chat_topic",{providerId:i,uuid:d,topicId:g})}catch{}if(await de("switch_account",{providerId:i,uuid:d}),le(e.platform)){const P=b==null?void 0:b.accounts.find(W=>W.providerId===i&&W.uuid===d),q=((b==null?void 0:b.externalAgents)??[]).find(W=>W.id===d);(ot(P)||q)&&await ue({kind:"cue-auth",providerId:i,uuid:d})}}})}),document.querySelectorAll("[data-appearance-theme]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.appearanceTheme;if(!(!i||xt===i)){xt=i;try{localStorage.setItem(Tl,xt)}catch{}Fi(),B()}})}),document.querySelectorAll("[data-appearance-accent]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.appearanceAccent;i&&co({accent:i})})}),(wb=document.querySelector("#appearance-custom-accent"))==null||wb.addEventListener("input",t=>{const i=t.currentTarget.value;/^#[0-9a-fA-F]{6}$/.test(i)&&(co({accent:i},!1),document.querySelectorAll("[data-appearance-accent]").forEach(d=>{d.classList.remove("active"),d.textContent=""}))}),document.querySelectorAll("[data-appearance-density]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.appearanceDensity;i&&co({density:i})})}),(kb=document.querySelector("#appearance-social-enabled"))==null||kb.addEventListener("change",t=>{nw(!!t.currentTarget.checked)}),document.querySelectorAll("[data-appearance-social-switch]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.appearanceSocialSwitch;(i==="split"||i==="rail")&&zb(i)})}),(xb=document.querySelector("#appearance-blur-slider"))==null||xb.addEventListener("input",t=>{const i=Number(t.currentTarget.value),d=document.querySelector("#appearance-blur-val");d&&(d.textContent=`${i}px`),co({glassBlurPx:i},!1)}),(Sb=document.querySelector("#appearance-reduce-motion"))==null||Sb.addEventListener("change",t=>{co({reduceMotion:!!t.currentTarget.checked},!1)}),(Ib=document.querySelector("#appearance-perf-mode"))==null||Ib.addEventListener("change",t=>{co({performanceMode:!!t.currentTarget.checked},!1)}),document.querySelectorAll("[data-open-external]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.openExternal;i&&await O("open_external_url",{url:i}).catch(()=>{})})}),(Ab=document.querySelector("#cmd-palette-input"))==null||Ab.addEventListener("input",t=>{a.kind==="command-palette"&&(a.query=t.currentTarget.value,M())}),document.querySelectorAll("[data-cmd-action]").forEach(t=>{t.addEventListener("click",async()=>{var g;const i=t.dataset.cmdAction,d=t.dataset.cmdPayload||"";if(await ue({kind:"none"}),i==="open-account")await s();else if(i==="switch-account"){const[A,P]=d.split("::");A&&P&&(wt("chats"),qe="provider",nt(),await de("switch_account",{providerId:A,uuid:P}))}else if(i==="select-group"&&d)wt("chats"),qe="groups",nt(),await de("select_group_chat",{groupId:d});else if(i==="open-appearance")await S("appearance");else if(i==="cycle-theme")Fb();else if(i==="open-community")await Yo(!1);else if(i==="open-sponsor")await ue({kind:"sponsor"});else if(i&&b&&!le(b.platform)){const A=it(b);for(const P of $a())if(await((g=P.handleCommandAction)==null?void 0:g.call(P,i,d,A)))break}})}),!le(e.platform)){const t=it(e);for(const i of $a())(Cb=i.bindEvents)==null||Cb.call(i,t)}py()}function bf(e){return JSON.stringify({selectedProviderId:e.selectedProviderId,activeGroupId:e.activeGroupId,notice:e.notice,conflicts:e.conflicts,providers:e.providers.map(n=>[n.id,n.enabled,n.shortName]),accounts:e.accounts.map(n=>[n.providerId,n.uuid,n.alias,n.authState,n.avatarUrl,n.cookieExpiresAtMs,n.cookieSessionOnly]),accountErrors:e.accountErrors,externalAgents:(e.externalAgents??[]).map(n=>[n.id,n.kind,n.name,n.model,n.command]),groupChats:e.groupChats.map(n=>[n.id,n.name,n.members.length,n.messages.length,n.messages.slice(-5).map(s=>{var l;return[s.id,s.status,s.content.length,((l=s.media)==null?void 0:l.length)??0]})])})}function ff(e){const n=e.cloudAccount;return JSON.stringify({officialServerUrl:e.officialServerUrl??"",cloudAccount:n?[n.loggedIn,n.username,n.isOfficial,n.serverUrl,n.planExpiresAtMs,n.maxDevices]:null})}function hf(e){return JSON.stringify({accounts:e.accounts.map(n=>[n.providerId,n.uuid,n.alias,n.authState]),externalAgents:(e.externalAgents??[]).map(n=>[n.id,n.name,n.kind,n.model,n.hostDeviceId??""]),mcpServers:(e.settings.mcpServers??[]).map(n=>[n.id,n.name,n.enabled,n.transport]),remoteControlSyncAllowed:!!e.remoteControlSyncAllowed})}function yf(e){const n=e.settings.webdav,s=e.cloudAccount,l=e.selfHostedSyncStatus;return JSON.stringify({accountsCount:e.accounts.length,cloudAccount:s?[s.loggedIn,s.username,s.isOfficial,s.serverUrl,s.planExpiresAtMs]:null,webdav:n?[n.provider,n.url,n.username,n.autoSyncEnabled,n.lastSyncAtMs,n.lastSyncStatus]:null,selfHosted:l?[l.connected,l.connecting,l.latestSeq,l.lastError]:null})}function $f(e){return JSON.stringify((e.externalAgents??[]).map(n=>[n.id,n.kind,n.name,n.baseUrl,n.model,n.command,n.hostDeviceId??""]))}const Vw=new Set(["add","rename","settings","custom-provider","prompt-templates","proxy-pool","group-knowledge","note-editor"]);function Kw(e,n){if(il)return!0;if(a.kind==="none")return!1;if(a.kind==="group"&&!a.saving&&e&&bf(e)===bf(n)||a.kind==="account"&&!a.busy&&!a.proBusy&&!a.devicesBusy&&e&&ff(e)===ff(n)||a.kind==="brain"&&!a.saving&&e&&hf(e)===hf(n))return!0;if(a.kind==="sync"){const s=document.activeElement;return!!(!!(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT")&&s.closest(".inline-modal"))||e&&yf(e)===yf(n))}if(a.kind==="external-agents"){const s=document.activeElement;return!!(!!(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT")&&s.closest(".inline-modal"))||e&&$f(e)===$f(n))}if(Vw.has(a.kind)){const s=document.activeElement,l=!!(s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT")&&s.closest(".inline-modal")),c=le(n.platform)&&!zl(a);if(l||c)return!0}return!1}function Na(e,n,s){return new Promise((l,c)=>{const v=window.setTimeout(()=>{c(new Error(`${s} timed out after ${n}ms`))},n);e.then(m=>{window.clearTimeout(v),l(m)},m=>{window.clearTimeout(v),c(m)})})}function wf(e){var l,c;window.__maamAppMounted=!0;const n=document.getElementById("app"),s=String(e);Wr("ERROR","bootstrap",s),n&&(n.innerHTML=`
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;">
      <div style="max-width:520px;width:100%;background:var(--wx-panel-bg,#fff);border:1px solid var(--wx-border,rgba(0,0,0,0.12));border-radius:14px;padding:22px 24px;box-shadow:0 12px 32px rgba(0,0,0,0.08);">
        <div style="font-size:16px;font-weight:700;margin-bottom:8px;">${o("本地账号数据加载失败")}</div>
        <div style="font-size:12.5px;color:var(--wx-text-sub,#666);line-height:1.55;margin-bottom:12px;">
          ${o("为防止数据被覆盖，应用已停止写入并保留原有 accounts.db / accounts.json.bak 文件。请确认没有其他进程占用或检查磁盘权限后重试。")}
        </div>
        <pre style="margin:0 0 14px;padding:10px 12px;border-radius:8px;background:rgba(220,38,38,0.08);color:#b91c1c;font-size:12px;white-space:pre-wrap;word-break:break-word;">${r(s)}</pre>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button id="boot-copy-err-btn" class="btn" type="button">${o("复制错误信息")}</button>
          <button id="boot-retry-btn" class="btn primary" type="button">${o("重试加载")}</button>
        </div>
      </div>
    </div>
  `,(l=document.getElementById("boot-retry-btn"))==null||l.addEventListener("click",()=>{window.location.reload()}),(c=document.getElementById("boot-copy-err-btn"))==null||c.addEventListener("click",()=>{var v;(v=navigator.clipboard)==null||v.writeText(s)}))}async function zw(){var e,n,s,l,c;try{document.addEventListener("compositionstart",()=>{Oa=!0},!0);const v=()=>{Oa&&(Oa=!1,zh=Date.now(),Jo&&(Jo=!1,queueMicrotask(()=>M())))};document.addEventListener("compositionend",v,!0),document.addEventListener("focusout",v,!0),window.addEventListener("dragover",y=>{vi(y.dataTransfer)&&y.preventDefault()}),window.addEventListener("drop",y=>{vi(y.dataTransfer)&&y.preventDefault()}),document.addEventListener("paste",y=>{if(!gi||a.kind!=="none"||Ls())return;const h=y.target;h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA"||h.isContentEditable)||gi(y)}),await Promise.allSettled([Na(Xa("manager-stream-text",({payload:[y,h,w]})=>{var Q,X,p,S;if(!b)return;const D=b.groupChats.find(N=>`group:${N.id}`===y),C=D||(Q=b.cueDirectChats)==null?void 0:Q.find(N=>`direct:${N.providerId??"cue"}:${N.accountUuid}`===y),x=((X=D??C)==null?void 0:X.messages.find(N=>N.id===h))??((p=C==null?void 0:C.archivedTopics)==null?void 0:p.flatMap(N=>N.messages).find(N=>N.id===h));if(!x||!["streaming","queued","sending"].includes(x.status))return;x.status!=="streaming"&&(x.status="streaming"),x.content=w;const L=document.querySelector(`.group-messages[data-chat-scroll-key="${CSS.escape(y)}"]`);if(!L)return;const T=L.querySelector(`.group-msg[data-msg-id="${CSS.escape(h)}"] .group-msg-text`);if(!T||(D?Va:vn)){Oa?Jo=!0:B();return}const G=((S=yn[y])==null?void 0:S.atBottom)??!0;T.innerHTML=eo(w,D?gf(b,D):[]),G&&zn(L,L.scrollHeight,!0)},{target:"manager"}),3e3,"listen:manager-stream-text"),Na(Xa("manager-state-changed",y=>{var D;Bi+=1;const h=b,w=y.payload;if(hh(w)){if(Oa){const C=document.activeElement;(!C||C.tagName!=="INPUT"&&C.tagName!=="TEXTAREA")&&(Oa=!1,Jo=!1)}if(Kw(h,w)){ka(w)&&(Xe(b),(b.activeAccount||!b.switchingAccount)&&(xa=null));return}if(Oa){ka(w)&&(Xe(b),(b.activeAccount||!b.switchingAccount)&&(xa=null)),Jo=!0;return}if(a.kind==="none"&&((D=document.activeElement)==null?void 0:D.id)==="group-chat-input"&&qe==="groups"&&h&&h.activeGroupId&&h.activeGroupId===w.activeGroupId){const C=h.groupChats.find(G=>G.id===h.activeGroupId),x=w.groupChats.find(G=>G.id===w.activeGroupId),L=C&&x&&C.name===x.name&&C.members.length===x.members.length&&(C.workflowMode??"parallel")===(x.workflowMode??"parallel")&&(C.maxRelayHops??2)===(x.maxRelayHops??2)&&C.crossMemberContext!==!1==(x.crossMemberContext!==!1),T=x?document.querySelector(`.group-messages[data-chat-scroll-key="group:${CSS.escape(x.id)}"]`):null;if(L&&x&&T){Qn(),ka(w),Xe(b),(b.activeAccount||!b.switchingAccount)&&(xa=null);const G=gf(b,x);T.innerHTML=Iy(b,x,G),Fw(b,T);const Q=document.querySelector("#group-live-status-slot");Q&&(Q.innerHTML=Oi(b,x));const X=document.querySelector(".wx-toolbar-stop-wrap");X&&(X.innerHTML=Hi(x)),Xs(),py(),Tt(),sl=!0;return}}if(a.kind==="none"&&!Ls()&&h){const C=it(w);if($a().some(x=>{var L;return(L=x.patchOnSnapshot)==null?void 0:L.call(x,h,C)})){ka(w),fs(ma(b.settings.uiZoomPercent)),Xe(b),(b.activeAccount||!b.switchingAccount)&&(xa=null),hs(b);return}}Qn(),ka(w),fs(ma(b.settings.uiZoomPercent)),Xe(b),(b.activeAccount||!b.switchingAccount)&&(xa=null),M(),Tt()}}),3e3,"listen:manager-state-changed"),Na(Xa("download-event",y=>{Dt=y.payload,zs(),B(),Yh()}),3e3,"listen:download-event")]);const m=async y=>{if(y){if(a.kind!=="none"&&await ue({kind:"none"}),y.kind==="group"&&y.groupId){At(La(y.groupId)),qe="groups",b&&le(b.platform)?(lt="messages",jt=!1):wt("chats"),Rt.add(`group:${y.groupId}`),await de("select_group_chat",{groupId:y.groupId});return}if((y.kind==="direct"||y.kind==="alert")&&y.providerId&&y.accountUuid){const h=y.providerId;if(At(dt(h,y.accountUuid)),qe="provider",$t=!1,b&&!le(b.platform)&&(wt("chats"),nt()),await de("switch_account",{providerId:h,uuid:y.accountUuid})&&b&&le(b.platform)){const D=b.accounts.find(x=>x.providerId===h&&x.uuid===y.accountUuid),C=Rn(b,y.accountUuid);(ot(D)||C)&&await ue({kind:"cue-auth",providerId:h,uuid:y.accountUuid})}}}};await Promise.allSettled([Na(Xa("notification-open-target",y=>{m(y.payload)}),3e3,"listen:notification-open-target"),Na(Xa("ai-reply-notify",y=>{var T,G,Q;const h=y.payload,w=!!h.windowFocused||document.hasFocus(),D=!!(b&&h.kind==="group"&&h.groupId&&qe==="groups"&&b.activeGroupId===h.groupId&&(!le(b.platform)||!jt)),C=!!(b&&h.kind==="direct"&&h.providerId&&h.accountUuid&&qe==="provider"&&((T=b.activeAccount)==null?void 0:T.providerId)===h.providerId&&((G=b.activeAccount)==null?void 0:G.uuid)===h.accountUuid&&(!le(b.platform)||a.kind==="cue-auth")),x=h.kind==="group"&&h.groupId?{kind:"group",groupId:h.groupId}:h.kind==="direct"&&h.providerId&&h.accountUuid?{kind:"account",providerId:h.providerId,uuid:h.accountUuid}:null,L=!!(b&&!le(b.platform)&&x&&$a().some(X=>{var p;return(p=X.isSourceFocused)==null?void 0:p.call(X,x)}));if(h.kind!=="test"&&(w&&L?!1:h.kind==="group"?!(w&&D):h.kind==="direct"?!(w&&C):!1)){const p=!!(b&&!le(b.platform)&&((Q=ta(De))!=null&&Q.fullWidthStage));if(h.kind==="group"&&h.groupId)if(Ob(La(h.groupId)),p&&b){hs(b);const S=it(b);$a().forEach(N=>{var _;return(_=N.refreshUnreadIndicators)==null?void 0:_.call(N,S)})}else B();else if(h.kind==="direct"&&h.providerId&&h.accountUuid)if(Ob(dt(h.providerId,h.accountUuid)),p&&b){hs(b);const S=it(b);$a().forEach(N=>{var _;return(_=N.refreshUnreadIndicators)==null?void 0:_.call(N,S)})}else B()}h.kind!=="test"&&h.onlyWhenBackground&&w&&(D||C||L)||h.playSound&&ii(h.kind==="test")}),3e3,"listen:ai-reply-notify"),Na(Xa("desktop-control-progress",y=>{const h=y.payload;Qh=h.active?h:null;const w=document.querySelector("#desktop-control-bar");if(h.active)if(w){const D=w.querySelector(".desktop-control-text");if(D){const C=by(h);D.textContent=C,D.title=C}}else B();else w&&w.remove()}),3e3,"listen:desktop-control-progress"),Na(Xa("update-progress",y=>{const h=y.payload;if(he.progress=h,h.stage==="error"&&(he.error=h.message),a.kind!=="update")return;const w=document.querySelector("#update-progress-bar"),D=document.querySelector("#update-progress-text"),C=document.querySelector("#update-progress-pct");if(w&&D&&C&&Ks===h.stage&&h.stage!=="error"){D.textContent=oe(h.message),C.textContent=my(h),h.percent===null?(w.classList.add("indeterminate"),w.style.width=""):(w.classList.remove("indeterminate"),w.style.width=`${Math.max(0,Math.min(100,h.percent))}%`);return}Ks=h.stage,B()}),3e3,"listen:update-progress")]),document.addEventListener("click",y=>{const h=y.target;if(h!=null&&h.closest(".group-round-toggle")){xo=!xo;const x=document.querySelector("#group-live-status-slot"),L=b==null?void 0:b.groupChats.find(T=>T.id===(b==null?void 0:b.activeGroupId));x&&b&&L&&(x.innerHTML=Oi(b,L));return}const w=h==null?void 0:h.closest("button[data-history-owner]");if(w){Uw(w);return}const D=h==null?void 0:h.closest("a.md-link[href], a.group-media-file[href], a.group-media-img-link[href], .group-media-doc-ops a[href], .modal-footer a.btn[href]");if(!D)return;const C=D.getAttribute("href")??"";/^https?:\/\//i.test(C)&&(y.preventDefault(),O("open_external_url",{url:C}))}),window.addEventListener("keydown",async y=>{var w;if(b&&!le(b.platform)&&(y.metaKey||y.ctrlKey)&&!y.altKey){if(!y.shiftKey&&y.key.toLowerCase()==="k"){y.preventDefault(),a.kind==="command-palette"?await ue({kind:"none"}):(await ue({kind:"command-palette",query:""}),(w=document.querySelector("#cmd-palette-input"))==null||w.focus());return}const D=y.key==="="||y.key==="+"||y.code==="Equal"||y.code==="NumpadAdd",C=y.key==="-"||y.key==="_"||y.code==="Minus"||y.code==="NumpadSubtract",x=y.key==="0"||y.code==="Digit0"||y.code==="Numpad0";if((D||C||x)&&(!y.shiftKey||D)){y.preventDefault();const L=a.kind==="settings"?a.uiZoomPercent:ma(b.settings.uiZoomPercent),T=x?100:ma(L+(D?tl:-tl));if(a.kind==="settings"){a.uiZoomPercent=T;const G=document.querySelector("#modal-ui-zoom-slider");G&&(G.value=String(T));const Q=document.querySelector("#modal-ui-zoom-pct");Q&&(Q.textContent=`${T}%`),document.querySelectorAll("[data-ui-zoom-preset]").forEach(X=>{X.classList.toggle("active",Number(X.dataset.uiZoomPreset)===T)})}wi(T,!0);return}}if(a.kind!=="none"){y.key==="Escape"&&!(a.kind==="add"&&a.saving)&&!(a.kind==="rename"&&a.saving)&&!(a.kind==="group"&&a.saving)&&!(a.kind==="group-knowledge"&&a.saving)&&!(a.kind==="brain"&&a.saving)&&!(a.kind==="external-agents"&&a.saving)&&!(a.kind==="custom-provider"&&a.saving)&&!(a.kind==="prompt-templates"&&a.saving)&&!(a.kind==="note-editor"&&a.saving)&&!(a.kind==="settings"&&(a.saving||a.bridgeSaving||a.imSaving))&&!(a.kind==="sync"&&(a.lanShareBusy||a.lanPullBusy||a.lanScanBusy||a.webdavAutoSaving||a.fileExportBusy||a.fileImportBusy))&&!(a.kind==="update"&&he.installing)&&(y.preventDefault(),await Zl());return}if(y.key==="Escape"&&m$()){y.preventDefault(),nt(),B();return}const h=y.target;if(!(h&&(h.tagName==="INPUT"||h.tagName==="TEXTAREA"||h.isContentEditable))&&(y.metaKey||y.ctrlKey)&&!y.shiftKey&&!y.altKey){const D=parseInt(y.key,10);if(!isNaN(D)&&D>=1&&D<=9){if(y.preventDefault(),!b)return;const x=b.accounts.filter(L=>L.providerId===b.selectedProviderId)[D-1];if(x&&!Jt(b.activeAccount,x)){const L=b.warmAccounts.some(T=>T.providerId===x.providerId&&T.uuid===x.uuid);await de("switch_account",{providerId:x.providerId,uuid:x.uuid},L?null:{providerId:x.providerId,uuid:x.uuid})}return}if(y.key==="ArrowUp"||y.key==="ArrowDown"||y.key==="["||y.key==="]"){if(y.preventDefault(),!b)return;const C=b.accounts.filter(Q=>Q.providerId===b.selectedProviderId);if(C.length<=1)return;const x=C.findIndex(Q=>Jt(b.activeAccount,Q)),L=y.key==="ArrowUp"||y.key==="["?-1:1,T=(x+L+C.length)%C.length,G=C[T];if(G&&!Jt(b.activeAccount,G)){const Q=b.warmAccounts.some(X=>X.providerId===G.providerId&&X.uuid===G.uuid);await de("switch_account",{providerId:G.providerId,uuid:G.uuid},Q?null:{providerId:G.providerId,uuid:G.uuid})}}}}),Xa("pro-license-updated",y=>{const h=JSON.stringify(We??null),w=JSON.stringify(y.payload??null);if(Eo=!0,We=y.payload,b&&h!==w){if(a.kind!=="none"&&a.kind!=="account")return;B()}});try{b=await Na(O("get_manager_state"),12e3,"get_manager_state")}catch(y){wf(y);return}if(document.documentElement.dataset.platform=b.platform,fs(ma(b.settings.uiZoomPercent)),Fi(),ql(),await Na(bh(),2e3,"syncNativeLanguage").catch(()=>{}),Xe(b),le(b.platform)){const y=()=>{const w=window.visualViewport;if(!w)return;const D=document.activeElement;!!(D&&(D.tagName==="INPUT"||D.tagName==="TEXTAREA"||D.isContentEditable))&&w.height<window.innerHeight-150?(document.documentElement.classList.add("ios-kb-open"),document.documentElement.style.setProperty("--ios-vv-height",`${Math.round(w.height)}px`),document.documentElement.style.setProperty("--ios-vv-top",`${Math.max(0,Math.round(w.offsetTop))}px`)):(document.documentElement.classList.remove("ios-kb-open"),document.documentElement.style.removeProperty("--ios-vv-height"),document.documentElement.style.removeProperty("--ios-vv-top"))},h=()=>{window.scrollTo(0,0),y()};y(),(e=window.visualViewport)==null||e.addEventListener("resize",y),(n=window.visualViewport)==null||n.addEventListener("scroll",y),window.addEventListener("resize",h),window.addEventListener("pageshow",h),window.addEventListener("orientationchange",()=>{h(),window.setTimeout(h,120),window.setTimeout(h,350)}),document.addEventListener("focusin",()=>{window.setTimeout(y,80)}),document.addEventListener("focusout",()=>{window.setTimeout(h,60)})}if(wr(b),!le(b.platform)){document.addEventListener("contextmenu",y=>{var D;if(y.defaultPrevented)return;const h=y.target,w=h==null?void 0:h.closest("textarea, input, [contenteditable='true']");w&&(w instanceof HTMLTextAreaElement||w.getAttribute("contenteditable")==="true"||w instanceof HTMLInputElement&&["text","search","url","email","password","tel","number"].includes(w.type||"text"))||(((D=window.getSelection())==null?void 0:D.toString())||"").trim().length>0||y.preventDefault()});for(const y of $a())(s=y.init)==null||s.call(y,{rerender:B,syncOverlay:nt})}if(M(),window.__maamAppMounted=!0,st(!0),Oh(),(async()=>{var y,h;if(await Dn(!!((y=b==null?void 0:b.cloudAccount)!=null&&y.loggedIn)),(h=b==null?void 0:b.cloudAccount)!=null&&h.loggedIn)try{b=await O("account_refresh_profile"),await Dn(!0)}catch{}b&&B()})(),!le(b.platform)&&xi()){const y=Za();(l=y==null?void 0:y.onSplitActivate)==null||l.call(y,it(b))}let f=Gs(),$=xi(),I=Xn().effectiveListVisible,k=Math.floor((Os()+6)/48);const E=()=>{var x,L;if(!b||le(b.platform))return;const y=Gs(),h=xi(),w=Xn().effectiveListVisible,D=$,C=Math.floor((Os()+6)/48);y!==f||h!==$||w!==I||C!==k?(f=y,$=h,I=w,k=C,h!==D&&nt(),B(),h&&!D&&((L=(x=Za())==null?void 0:x.onSplitActivate)==null||L.call(x,it(b)))):Io(!1),st(!1)};window.addEventListener("resize",E),(c=window.visualViewport)==null||c.addEventListener("resize",E),requestAnimationFrame(E),Ff(b.selectedProviderId),setTimeout(()=>{qo(!0)},3e3),window.setInterval(()=>{ss()},1800*1e3),window.addEventListener("focus",()=>{wr(b)&&B(),ss()}),window.addEventListener("blur",()=>{Ca()}),document.addEventListener("mousedown",()=>{Ca()}),document.addEventListener("error",y=>{const h=y.target;if(!(h instanceof HTMLImageElement)||!h.classList.contains("wx-avatar-img")&&!h.classList.contains("avatar-photo")||(h.getAttribute("src")||"").startsWith("/logos/"))return;const D=(h.dataset.avatarFallback||"#").trim()||"#",C=h.parentElement;if(C)if(C.classList.contains("avatar"))C.classList.remove("has-photo"),C.textContent=D;else{const x=document.createElement("span");x.textContent=D,h.replaceWith(x)}},!0),document.addEventListener("scroll",y=>{var w;if(!Ia||Date.now()<Xh)return;const h=y.target;h&&((w=h.closest)!=null&&w.call(h,".wx-list-scroll, .account-list"))&&Ca()},!0),document.addEventListener("mouseover",y=>{var w;if(!b||le(b.platform))return;const h=(w=y.target)==null?void 0:w.closest("[data-quota-hover-provider][data-quota-hover-uuid]");h&&ey(h)}),document.addEventListener("mouseout",y=>{var D;if(!Ia)return;const h=(D=y.target)==null?void 0:D.closest("[data-quota-hover-provider][data-quota-hover-uuid]");if(!h||!h.isConnected)return;const w=y.relatedTarget;w&&h.contains(w)||Ca()}),window.addEventListener("online",()=>{ss()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(wr(b)&&B(),ss())})}catch(v){wf(v)}}let ia=0,Cs=null;function ul(){Cs!==null&&(window.clearInterval(Cs),Cs=null)}function Qw(e){ul(),Cs=window.setInterval(()=>{if(a!==e||a.kind!=="settings"||le((b==null?void 0:b.platform)??"")){ul();return}a.tab==="integrations"&&O("get_im_channel_statuses").then(n=>{a!==e||a.kind!=="settings"||a.tab!=="integrations"||JSON.stringify(n)!==JSON.stringify(e.imStatuses??[])&&(e.imStatuses=n,M())}).catch(()=>{})},2e3)}function kf(e){return Array.from(new Set(e.split(/[\n,，]+/).map(n=>n.trim()).filter(Boolean)))}function Zw(e,n){const s=n.groupChats[0],l=n.accounts.find(m=>m.authState==="authenticated")??n.accounts[0],c=n.externalAgents[0],v=l?{providerId:l.providerId,uuid:l.uuid}:c?{providerId:c.kind==="openai_api"?"api":"cli",uuid:c.id}:null;return{id:"",name:u(e==="wechat_ilink"?"微信 iLink 助手":"QQ 机器人"),kind:e,enabled:!1,targetKind:s?"group":"direct",targetGroupId:(s==null?void 0:s.id)??null,targetAccount:v,replyMode:"summary",allowAllSenders:!1,allowedSenders:[],wechatBaseUrl:"https://ilinkai.weixin.qq.com",wechatBotToken:"",wechatBotId:"",wechatUserId:"",wechatUpdatesBuf:"",qqAppId:"",qqClientSecret:"",qqSandbox:!1}}function Jw(e,n){const s=n.settings.imChannels??[],l=new Map;for(const I of e.imStatuses??[])l.set(I.id,I);const c=!!e.saving||!!e.imSaving,v=[];for(const I of n.accounts){const k=n.providers.find(y=>y.id===I.providerId),E=k?Fe(k):I.providerId;v.push({val:`${I.providerId}::${I.uuid}`,label:`${E} · ${at(I.alias)}`})}for(const I of n.externalAgents){const k=I.kind==="openai_api"?"api":"cli";v.push({val:`${k}::${I.id}`,label:`${I.kind==="openai_api"?"API":"CLI"} · ${I.name}`})}const m=s.length?`<div class="im-channel-list">
        ${s.map(I=>{const k=l.get(I.id),E=k!=null&&k.connected?"ok":k!=null&&k.lastError?"err":"",y=(k==null?void 0:k.stateLabel)||(I.enabled?u("正在运行"):u("已停用")),h=I.kind==="wechat_ilink"?u("微信 iLink"):u("QQ 机器人");let w=u("绑定：未选择目标");if(I.targetKind==="group"&&I.targetGroupId){const x=n.groupChats.find(L=>L.id===I.targetGroupId);w=x?u("绑定：群聊「{0}」",x.name):u("绑定：未选择目标")}else if(I.targetKind==="direct"&&I.targetAccount){const x=`${I.targetAccount.providerId}::${I.targetAccount.uuid}`,L=v.find(T=>T.val===x);w=u("绑定：单聊「{0}」",L?L.label:x)}const D=(k==null?void 0:k.lastSenderId)??"",C=!!D&&!I.allowAllSenders&&!I.allowedSenders.includes(D);return`
              <div class="im-channel-item">
                <div class="im-channel-item-head">
                  <div class="im-channel-item-meta">
                    <strong>${r(I.name)}</strong>
                    <span class="shortcut-status-pill">${r(h)}</span>
                    <span class="shortcut-status-pill ${E}" title="${r((k==null?void 0:k.lastError)??"")}">${r(y)}</span>
                  </div>
                  <div class="bridge-actions-row">
                    <button class="btn mini-test-btn" data-im-toggle-id="${r(I.id)}" type="button" ${c?"disabled":""}>${I.enabled?u("停用"):u("启用")}</button>
                    <button class="btn mini-test-btn" data-im-edit-id="${r(I.id)}" type="button" ${c?"disabled":""}>${o("编辑")}</button>
                    <button class="btn mini-test-btn danger" data-im-del-id="${r(I.id)}" type="button" ${c?"disabled":""}>${o("删除")}</button>
                  </div>
                </div>
                <div class="im-channel-item-meta">
                  <span>${r(w)}</span>
                  <span>·</span>
                  <span>${o("已处理 {0} 条",(k==null?void 0:k.handledCount)??0)}</span>
                  ${D?`<span>·</span><span>${o("最近访客：{0}",r(D))}</span>`:""}
                  ${C?`<button class="btn mini-test-btn" data-im-allow-id="${r(I.id)}" data-im-allow-sender="${r(D)}" type="button" ${c?"disabled":""}>${o("加入白名单")}</button>`:""}
                </div>
                ${k!=null&&k.lastError?`<div class="modal-hint error-hint">${r(k.lastError)}</div>`:""}
              </div>
            `}).join("")}
      </div>`:`<div class="modal-hint">${o("暂未配置外部消息通道。接入后可在微信或 QQ 里直接给Zenari群聊或单聊账号发指令并接收回复。")}</div>`,f=e.imEditing,$=f?(()=>{const I=f.kind==="wechat_ilink",k=f.id?u("编辑通道：{0}",f.name):u("新建通道：{0}",u(I?"微信 iLink":"QQ 机器人")),E=f.targetKind==="group"?`<select id="modal-im-target-select" class="modal-input" ${c?"disabled":""}>
                ${n.groupChats.length?n.groupChats.map(w=>`<option value="${r(w.id)}" ${f.targetGroupId===w.id?"selected":""}>${r(w.name)}</option>`).join(""):`<option value="">${o("未发现可用群聊")}</option>`}
              </select>`:`<select id="modal-im-target-select" class="modal-input" ${c?"disabled":""}>
                ${v.length?v.map(w=>{const D=f.targetAccount?`${f.targetAccount.providerId}::${f.targetAccount.uuid}`:"";return`<option value="${r(w.val)}" ${D===w.val?"selected":""}>${r(w.label)}</option>`}).join(""):`<option value="">${o("未发现可用账号")}</option>`}
              </select>`,y=`
          <div class="bridge-actions-row">
            <button id="modal-im-wx-qr-btn" class="btn mini-test-btn" type="button" ${c||e.imWechatQrPolling?"disabled":""}>${e.imWechatQrPolling?u("正在获取二维码..."):f.wechatBotToken?u("重新扫码"):u("微信扫码绑定")}</button>
            <span class="shortcut-status-pill ${f.wechatBotToken?"ok":""}">${f.wechatBotToken?o("微信已登录"):o("尚未扫码绑定")}</span>
            ${f.wechatUserId?`<span class="modal-hint">${r(f.wechatUserId)}</span>`:""}
          </div>
          ${e.imWechatQr?`<div class="im-qr-box">
                  <img src="${r(e.imWechatQr.qrSvgDataUrl)}" alt="WeChat QR" />
                  <div>
                    <div class="modal-hint">${r(e.imWechatQrStatus||u("请使用微信扫描上方二维码"))}</div>
                  </div>
                </div>`:e.imWechatQrStatus?`<div class="modal-hint ok-hint">${r(e.imWechatQrStatus)}</div>`:""}
          <div>
            <label class="bridge-sub-label" for="modal-im-wx-url-input">${o("iLink 服务地址（默认官方）")}</label>
            <input id="modal-im-wx-url-input" class="modal-input" type="text" value="${r(f.wechatBaseUrl)}" ${c?"disabled":""} />
          </div>
        `,h=`
          <div class="bridge-grid">
            <div>
              <label class="bridge-sub-label" for="modal-im-qq-appid-input">${o("AppID")}</label>
              <input id="modal-im-qq-appid-input" class="modal-input" type="text" value="${r(f.qqAppId)}" ${c?"disabled":""} />
            </div>
            <div>
              <label class="bridge-sub-label" for="modal-im-qq-secret-input">${o("AppSecret")}</label>
              <input id="modal-im-qq-secret-input" class="modal-input" type="password" value="${r(f.qqClientSecret)}" ${c?"disabled":""} />
            </div>
          </div>
          <label class="setting-row" for="modal-im-qq-sandbox-checkbox">
            <span class="setting-label">${o("使用 QQ 沙箱环境")}</span>
            <input id="modal-im-qq-sandbox-checkbox" class="setting-checkbox" type="checkbox" ${f.qqSandbox?"checked":""} ${c?"disabled":""} />
          </label>
        `;return`
          <div class="im-channel-editor">
            <div class="setting-field-head">
              <strong>${r(k)}</strong>
              <button id="modal-im-cancel-edit-btn" class="btn mini-test-btn" type="button" ${c?"disabled":""}>${o("收起")}</button>
            </div>
            <div class="bridge-grid">
              <div>
                <label class="bridge-sub-label" for="modal-im-name-input">${o("通道名称")}</label>
                <input id="modal-im-name-input" class="modal-input" type="text" value="${r(f.name)}" ${c?"disabled":""} />
              </div>
              <div>
                <label class="bridge-sub-label" for="modal-im-reply-mode-select">${o("回复回推模式")}</label>
                <select id="modal-im-reply-mode-select" class="modal-input" ${c?"disabled":""}>
                  <option value="summary" ${f.replyMode==="summary"?"selected":""}>${o("智能汇总（推荐）")}</option>
                  <option value="all" ${f.replyMode==="all"?"selected":""}>${o("全部成员回复")}</option>
                </select>
              </div>
            </div>
            <div class="bridge-grid">
              <div>
                <label class="bridge-sub-label" for="modal-im-target-kind-select">${o("转发目标类型")}</label>
                <select id="modal-im-target-kind-select" class="modal-input" ${c?"disabled":""}>
                  <option value="group" ${f.targetKind==="group"?"selected":""}>${o("群聊")}</option>
                  <option value="direct" ${f.targetKind==="direct"?"selected":""}>${o("单聊账号")}</option>
                </select>
              </div>
              <div>
                <label class="bridge-sub-label" for="modal-im-target-select">${f.targetKind==="group"?o("目标群聊"):o("目标账号")}</label>
                ${E}
              </div>
            </div>
            <label class="setting-row" for="modal-im-enabled-checkbox">
              <span class="setting-label">${o("启用该外部消息通道")}</span>
              <input id="modal-im-enabled-checkbox" class="setting-checkbox" type="checkbox" ${f.enabled?"checked":""} ${c?"disabled":""} />
            </label>
            ${I?y:h}
            <label class="setting-row" for="modal-im-allow-all-checkbox">
              <span class="setting-label">${o("放行所有发送者（关闭则仅限白名单，建议仅测试开启）")}</span>
              <input id="modal-im-allow-all-checkbox" class="setting-checkbox" type="checkbox" ${f.allowAllSenders?"checked":""} ${c?"disabled":""} />
            </label>
            <div>
              <label class="bridge-sub-label" for="modal-im-whitelist-input">${o("发送者白名单（每行一个或逗号分隔 openid / wxid）")}</label>
              <textarea id="modal-im-whitelist-input" class="modal-input" rows="2" ${c?"disabled":""}>${r(f.allowedSenders.join(`
`))}</textarea>
            </div>
            <div class="bridge-actions-row">
              <button id="modal-im-save-btn" class="btn mini-test-btn primary" type="button" ${c?"disabled":""}>${e.imSaving?u("保存中..."):u("保存通道")}</button>
            </div>
          </div>
        `})():"";return`
    <div class="setting-field bridge-settings-card">
      <div class="setting-field-head">
        <span class="modal-desc">${o("外部消息通道（微信 iLink / QQ 机器人）")}</span>
        <div class="bridge-actions-row">
          <button id="modal-im-add-wx-btn" class="btn mini-test-btn" type="button" ${c?"disabled":""}>${o("+ 添加微信 iLink")}</button>
          <button id="modal-im-add-qq-btn" class="btn mini-test-btn" type="button" ${c?"disabled":""}>${o("+ 添加 QQ 机器人")}</button>
        </div>
      </div>
      ${m}
      ${$}
      ${e.imMessage?`<div class="modal-hint ok-hint">${r(e.imMessage)}</div>`:""}
    </div>
  `}async function Ur(e,n,s,l){e.imSaving=!0,e.error=void 0,e.imMessage=null,M();try{const c=await O("save_im_channel",{channel:n});b=c.snapshot,a===e&&(e.imStatuses=c.statuses,e.imMessage=s,l&&(ia+=1,e.imEditing=null,e.imWechatQr=null,e.imWechatQrStatus=null,e.imWechatQrPolling=!1),window.setTimeout(()=>{a!==e||a.kind!=="settings"||O("get_im_channel_statuses").then(v=>{a===e&&a.kind==="settings"&&JSON.stringify(v)!==JSON.stringify(e.imStatuses??[])&&(e.imStatuses=v,M())}).catch(()=>{})},500))}catch(c){a===e&&(e.error=String(c))}finally{a===e&&(e.imSaving=!1,M())}}function Yw(){var n,s,l,c,v,m,f,$,I,k,E,y,h,w,D,C;const e=x=>{a.kind!=="settings"||!b||(ia+=1,a.imEditing=Zw(x,b),a.imWechatQr=null,a.imWechatQrStatus=null,a.imWechatQrPolling=!1,a.error=void 0,M())};(n=document.querySelector("#modal-im-add-wx-btn"))==null||n.addEventListener("click",()=>{e("wechat_ilink")}),(s=document.querySelector("#modal-im-add-qq-btn"))==null||s.addEventListener("click",()=>{e("qq_bot")}),document.querySelectorAll("[data-im-edit-id]").forEach(x=>{x.addEventListener("click",()=>{if(a.kind!=="settings"||!b)return;const L=(b.settings.imChannels??[]).find(T=>T.id===x.dataset.imEditId);L&&(ia+=1,a.imEditing={...L,allowedSenders:[...L.allowedSenders]},a.imWechatQr=null,a.imWechatQrStatus=null,a.imWechatQrPolling=!1,a.error=void 0,M())})}),document.querySelectorAll("[data-im-toggle-id]").forEach(x=>{x.addEventListener("click",()=>{if(a.kind!=="settings"||!b||a.imSaving)return;const L=(b.settings.imChannels??[]).find(G=>G.id===x.dataset.imToggleId);if(!L)return;const T={...L,enabled:!L.enabled,allowedSenders:[...L.allowedSenders]};Ur(a,T,u("已保存通道「{0}」",T.name),!1)})}),document.querySelectorAll("[data-im-allow-id]").forEach(x=>{x.addEventListener("click",()=>{if(a.kind!=="settings"||!b||a.imSaving)return;const L=(b.settings.imChannels??[]).find(X=>X.id===x.dataset.imAllowId),T=x.dataset.imAllowSender??"";if(!L||!T)return;const G=Array.from(new Set([...L.allowedSenders,T])),Q={...L,allowedSenders:G};Ur(a,Q,u("已将 {0} 加入白名单并保存",T),!1)})}),document.querySelectorAll("[data-im-del-id]").forEach(x=>{x.addEventListener("click",async()=>{var G;const L=a;if(L.kind!=="settings"||L.imSaving)return;const T=x.dataset.imDelId??"";if(T){L.imSaving=!0,L.error=void 0,M();try{const Q=await O("delete_im_channel",{channelId:T});b=Q.snapshot,a===L&&(L.imStatuses=Q.statuses,((G=L.imEditing)==null?void 0:G.id)===T&&(L.imEditing=null),L.imMessage=u("已删除通道"))}catch(Q){a===L&&(L.error=String(Q))}finally{a===L&&(L.imSaving=!1,M())}}})}),(l=document.querySelector("#modal-im-cancel-edit-btn"))==null||l.addEventListener("click",()=>{a.kind==="settings"&&(ia+=1,a.imEditing=null,a.imWechatQr=null,a.imWechatQrStatus=null,a.imWechatQrPolling=!1,M())}),(c=document.querySelector("#modal-im-name-input"))==null||c.addEventListener("input",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.name=x.currentTarget.value)}),(v=document.querySelector("#modal-im-reply-mode-select"))==null||v.addEventListener("change",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.replyMode=x.currentTarget.value)}),(m=document.querySelector("#modal-im-target-kind-select"))==null||m.addEventListener("change",x=>{if(a.kind!=="settings"||!a.imEditing||!b)return;const L=x.currentTarget.value;if(a.imEditing.targetKind=L,L==="group"&&!a.imEditing.targetGroupId&&b.groupChats[0]&&(a.imEditing.targetGroupId=b.groupChats[0].id),L==="direct"&&!a.imEditing.targetAccount){const T=b.accounts[0],G=b.externalAgents[0];T?a.imEditing.targetAccount={providerId:T.providerId,uuid:T.uuid}:G&&(a.imEditing.targetAccount={providerId:G.kind==="openai_api"?"api":"cli",uuid:G.id})}M()}),(f=document.querySelector("#modal-im-target-select"))==null||f.addEventListener("change",x=>{if(a.kind!=="settings"||!a.imEditing)return;const L=x.currentTarget.value;if(a.imEditing.targetKind==="group")a.imEditing.targetGroupId=L||null;else if(L.includes("::")){const T=L.indexOf("::");a.imEditing.targetAccount={providerId:L.slice(0,T),uuid:L.slice(T+2)}}}),($=document.querySelector("#modal-im-enabled-checkbox"))==null||$.addEventListener("change",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.enabled=x.currentTarget.checked)}),(I=document.querySelector("#modal-im-allow-all-checkbox"))==null||I.addEventListener("change",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.allowAllSenders=x.currentTarget.checked)}),(k=document.querySelector("#modal-im-whitelist-input"))==null||k.addEventListener("input",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.allowedSenders=kf(x.currentTarget.value))}),(E=document.querySelector("#modal-im-wx-url-input"))==null||E.addEventListener("input",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.wechatBaseUrl=x.currentTarget.value)}),(y=document.querySelector("#modal-im-qq-appid-input"))==null||y.addEventListener("input",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.qqAppId=x.currentTarget.value)}),(h=document.querySelector("#modal-im-qq-secret-input"))==null||h.addEventListener("input",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.qqClientSecret=x.currentTarget.value)}),(w=document.querySelector("#modal-im-qq-sandbox-checkbox"))==null||w.addEventListener("change",x=>{a.kind==="settings"&&a.imEditing&&(a.imEditing.qqSandbox=x.currentTarget.checked)}),(D=document.querySelector("#modal-im-wx-qr-btn"))==null||D.addEventListener("click",async()=>{const x=a;if(x.kind!=="settings"||!x.imEditing||x.imWechatQrPolling)return;const L=++ia;x.imWechatQrPolling=!0,x.error=void 0,x.imWechatQrStatus=u("正在获取二维码..."),M();try{const T=await O("start_wechat_ilink_qr_login",{baseUrl:x.imEditing.wechatBaseUrl||"https://ilinkai.weixin.qq.com"});if(a!==x||ia!==L||!x.imEditing)return;x.imWechatQr=T,x.imWechatQrPolling=!1,x.imWechatQrStatus=u("请使用微信扫描上方二维码"),M();for(let G=0;G<45;G++){if(a!==x||ia!==L||!x.imEditing)return;const Q=await O("poll_wechat_ilink_qr_login",{baseUrl:T.baseUrl,qrcode:T.qrcode});if(a!==x||ia!==L||!x.imEditing)return;const X=x.imWechatQrStatus;if(Q.message&&(x.imWechatQrStatus=Q.message),Q.status==="confirmed"&&Q.botToken){x.imEditing.wechatBotToken=Q.botToken,Q.botId&&(x.imEditing.wechatBotId=Q.botId),Q.userId&&(x.imEditing.wechatUserId=Q.userId,x.imEditing.allowedSenders.includes(Q.userId)||x.imEditing.allowedSenders.push(Q.userId)),Q.baseUrl&&(x.imEditing.wechatBaseUrl=Q.baseUrl),x.imEditing.enabled=!0,x.imWechatQr=null,M();return}if(Q.status==="expired"){x.imWechatQr=null,M();return}x.imWechatQrStatus!==X&&M(),await new Promise(p=>setTimeout(p,800))}a===x&&ia===L&&(x.imWechatQr=null,x.imWechatQrStatus=u("二维码已过期，请重新生成"),M())}catch(T){a===x&&ia===L&&(x.imWechatQrPolling=!1,x.error=String(T),M())}}),(C=document.querySelector("#modal-im-save-btn"))==null||C.addEventListener("click",()=>{if(a.kind!=="settings"||!a.imEditing||a.imSaving)return;const x=document.querySelector("#modal-im-whitelist-input");x&&(a.imEditing.allowedSenders=kf(x.value));const L={...a.imEditing,allowedSenders:[...a.imEditing.allowedSenders]};if(L.enabled&&L.kind==="wechat_ilink"&&!L.wechatBotToken.trim()){a.error=u("请先扫描微信二维码完成绑定"),M();return}Ur(a,L,u("已保存通道「{0}」",L.name),!0)})}window.__maamHandleAndroidBack=()=>{if(sa)return sa=!1,M(),!0;if(a.kind==="cue-auth"){if($t)return $t=!1,B(),!0;if(wa)return wa=!1,vn="",B(),!0}if(a.kind!=="none")return zl(a)||Zl(),!0;if(b&&le(b.platform)){if(qe==="groups"&&!jt&&!!(b.activeGroupId&&b.groupChats.some(n=>n.id===b.activeGroupId)))return ja?(ja=!1,B(),!0):pa?(pa=!1,Va="",B(),!0):(ja=!1,pa=!1,jt=!0,M(),!0);if(lt!=="messages")return lt==="contacts"&&Wn.trim().length>0?(Wn="",M(),!0):(lt="messages",sa=!1,M(),!0);if(Aa.trim().length>0)return Aa="",M(),!0}return!1};zw();
