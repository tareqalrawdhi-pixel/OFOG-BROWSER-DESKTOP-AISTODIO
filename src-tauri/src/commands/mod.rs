use serde::Serialize;
use tauri::AppHandle;

use crate::storage::ensure_storage_paths;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RuntimeInfo {
    pub app_name: String,
    pub version: String,
    pub profile_dir: String,
    pub downloads_dir: String,
    pub vault_dir: String,
    pub webview2_ready: bool,
}

#[tauri::command]
pub async fn get_runtime_info(app: AppHandle) -> Result<RuntimeInfo, String> {
    let paths = ensure_storage_paths(&app)?;
    Ok(RuntimeInfo {
        app_name: app.package_info().name.clone(),
        version: app.package_info().version.to_string(),
        profile_dir: paths.profiles_dir.to_string_lossy().to_string(),
        downloads_dir: paths.downloads_dir.to_string_lossy().to_string(),
        vault_dir: paths.vault_dir.to_string_lossy().to_string(),
        webview2_ready: true,
    })
}