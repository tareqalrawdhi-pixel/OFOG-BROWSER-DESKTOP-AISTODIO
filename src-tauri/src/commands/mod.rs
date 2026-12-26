use serde::Serialize;
use tauri::{AppHandle, Manager};

use crate::browser;
use crate::state::{BrowserState, ViewportRect};
use crate::storage::{ensure_storage_paths, read_app_data, write_app_data, PersistentAppData};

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

#[tauri::command]
pub async fn load_app_data(app: AppHandle) -> Result<PersistentAppData, String> {
    read_app_data(&app)
}

#[tauri::command]
pub async fn save_app_data(app: AppHandle, data: PersistentAppData) -> Result<(), String> {
    write_app_data(&app, &data)
}

#[tauri::command]
pub async fn tab_navigate(
    app: AppHandle,
    tab_id: String,
    url: String,
    profile_id: String,
    is_incognito: bool,
) -> Result<(), String> {
    browser::open_or_navigate_tab(&app, &tab_id, &url, &profile_id, is_incognito)
}

#[tauri::command]
pub async fn tab_activate(app: AppHandle, tab_id: String, is_home: bool) -> Result<(), String> {
    browser::activate_tab(&app, &tab_id, is_home);
    Ok(())
}

#[tauri::command]
pub async fn tab_close(app: AppHandle, tab_id: String) -> Result<(), String> {
    browser::close_tab_webview(&app, &tab_id);
    Ok(())
}

#[tauri::command]
pub async fn tab_go_back(app: AppHandle, tab_id: String) -> Result<(), String> {
    browser::eval_in_tab(&app, &tab_id, "window.history.back()")
}

#[tauri::command]
pub async fn tab_go_forward(app: AppHandle, tab_id: String) -> Result<(), String> {
    browser::eval_in_tab(&app, &tab_id, "window.history.forward()")
}

#[tauri::command]
pub async fn tab_reload(app: AppHandle, tab_id: String) -> Result<(), String> {
    browser::eval_in_tab(&app, &tab_id, "window.location.reload()")
}

#[tauri::command]
pub async fn update_viewport(app: AppHandle, viewport: ViewportRect) -> Result<(), String> {
    let state = app.state::<BrowserState>();
    *state.viewport.lock().unwrap() = viewport;
    browser::sync_layout(&app);
    Ok(())
}

#[tauri::command]
pub async fn open_in_system_browser(url: String) -> Result<(), String> {
    let parsed = url::Url::parse(url.trim()).map_err(|e| e.to_string())?;
    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("rundll32")
            .args(["url.dll,FileProtocolHandler", parsed.as_str()])
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}