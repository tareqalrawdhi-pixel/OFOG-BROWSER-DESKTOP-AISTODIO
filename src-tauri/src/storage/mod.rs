use std::path::PathBuf;
use tauri::{AppHandle, Manager};

pub struct StoragePaths {
    pub profiles_dir: PathBuf,
    pub downloads_dir: PathBuf,
    pub vault_dir: PathBuf,
}

pub fn ensure_storage_paths(app: &AppHandle) -> Result<StoragePaths, String> {
    let local_data = app.path().app_local_data_dir().map_err(|e| e.to_string())?;
    let profiles_dir = local_data.join("profiles");
    let vault_dir = local_data.join("vault");
    let downloads_dir = app
        .path()
        .download_dir()
        .unwrap_or_else(|_| local_data.clone())
        .join("OFOG_Browser");

    std::fs::create_dir_all(&profiles_dir).map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&vault_dir).map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&downloads_dir).map_err(|e| e.to_string())?;

    Ok(StoragePaths {
        profiles_dir,
        downloads_dir,
        vault_dir,
    })
}