//! Per-account password vault.
//!
//! Slice 1 of the in-app account creation + password manager feature: the
//! data layer. Entries live in `password-vault.json` inside the app data
//! dir (the same private dir Zenari already uses for accounts.json), saved
//! atomically. The UI wiring lands in a later slice; commands are
//! registered now so the frontend can call them.

use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PasswordVaultEntry {
  pub id: String,
  /// Optional link to an account in the manager (per-account passwords).
  #[serde(default)]
  pub account_uuid: Option<String>,
  #[serde(default)]
  pub provider_id: Option<String>,
  pub label: String,
  #[serde(default)]
  pub username: Option<String>,
  #[serde(default)]
  pub password: Option<String>,
  #[serde(default)]
  pub note: Option<String>,
  pub updated_at_ms: u64,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PasswordVaultFile {
  pub version: u32,
  pub entries: Vec<PasswordVaultEntry>,
}

fn vault_path(app: &AppHandle) -> Result<PathBuf, String> {
  let dir = app
    .path()
    .app_data_dir()
    .map_err(|e| format!("password vault: app data dir unavailable: {e}"))?;
  std::fs::create_dir_all(&dir)
    .map_err(|e| format!("password vault: cannot create data dir: {e}"))?;
  Ok(dir.join("password-vault.json"))
}

fn load_vault(path: &PathBuf) -> PasswordVaultFile {
  match std::fs::read_to_string(path) {
    Ok(raw) => serde_json::from_str::<PasswordVaultFile>(&raw).unwrap_or_default(),
    Err(_) => PasswordVaultFile::default(),
  }
}

fn save_vault_atomic(path: &PathBuf, vault: &PasswordVaultFile) -> Result<(), String> {
  let raw = serde_json::to_string_pretty(vault)
    .map_err(|e| format!("password vault: serialize failed: {e}"))?;
  let tmp = path.with_extension(format!(
    "json.tmp.{}",
    std::time::SystemTime::now()
      .duration_since(std::time::UNIX_EPOCH)
      .map(|d| d.subsec_nanos())
      .unwrap_or(0)
  ));
  std::fs::write(&tmp, raw).map_err(|e| format!("password vault: write failed: {e}"))?;
  std::fs::rename(&tmp, path).map_err(|e| format!("password vault: replace failed: {e}"))
}

fn now_ms() -> u64 {
  std::time::SystemTime::now()
    .duration_since(std::time::UNIX_EPOCH)
    .map(|d| d.as_millis() as u64)
    .unwrap_or(0)
}

#[tauri::command]
pub async fn password_vault_list(app: AppHandle) -> Result<Vec<PasswordVaultEntry>, String> {
  let path = vault_path(&app)?;
  let vault = load_vault(&path);
  let mut entries = vault.entries;
  entries.sort_by(|a, b| b.updated_at_ms.cmp(&a.updated_at_ms));
  Ok(entries)
}

#[tauri::command]
pub async fn password_vault_save(
  app: AppHandle,
  mut entry: PasswordVaultEntry,
) -> Result<PasswordVaultEntry, String> {
  if entry.label.trim().is_empty() {
    return Err("password vault: label is required".to_string());
  }
  let path = vault_path(&app)?;
  let mut vault = load_vault(&path);
  if entry.id.trim().is_empty() {
    entry.id = format!(
      "pv-{}-{}",
      now_ms(),
      std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.subsec_nanos())
        .unwrap_or(0)
    );
  }
  entry.label = entry.label.trim().to_string();
  entry.updated_at_ms = now_ms();
  if let Some(existing) = vault.entries.iter_mut().find(|e| e.id == entry.id) {
    *existing = entry.clone();
  } else {
    vault.entries.push(entry.clone());
  }
  save_vault_atomic(&path, &vault)?;
  Ok(entry)
}

#[tauri::command]
pub async fn password_vault_delete(app: AppHandle, id: String) -> Result<(), String> {
  let path = vault_path(&app)?;
  let mut vault = load_vault(&path);
  let before = vault.entries.len();
  vault.entries.retain(|e| e.id != id);
  if vault.entries.len() == before {
    return Err(format!("password vault: no entry with id {id}"));
  }
  save_vault_atomic(&path, &vault)
}
