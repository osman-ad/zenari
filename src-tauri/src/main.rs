#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
  #[cfg(target_os = "linux")]
  {
    // Fix Fedora / Wayland / NVIDIA / Mesa WebKitGTK blank/stuck gray screen on multi-webview & AppImage builds.
    // Must be set before GTK / WebKitGTK initializes; respects any explicit user override.
    if std::env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none() {
      std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
    }
    if std::env::var_os("WEBKIT_DISABLE_COMPOSITING_MODE").is_none()
      && std::env::var_os("APPIMAGE").is_some()
    {
      std::env::set_var("WEBKIT_DISABLE_COMPOSITING_MODE", "1");
    }
    if std::env::var_os("GDK_BACKEND").is_none()
      && std::env::var_os("WAYLAND_DISPLAY").is_some()
      && std::env::var_os("DISPLAY").is_some()
    {
      std::env::set_var("GDK_BACKEND", "x11");
    }
  }
  museprime_lib::run();
}
