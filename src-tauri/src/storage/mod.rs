use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

pub struct StoragePaths {
    pub profiles_dir: PathBuf,
    pub downloads_dir: PathBuf,
    pub vault_dir: PathBuf,
    pub data_file: PathBuf,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
#[serde(rename_all = "camelCase", default)]
pub struct PersistentAppData {
    pub bookmarks: Vec<serde_json::Value>,
    pub history: Vec<serde_json::Value>,
    pub quick_dials: Vec<serde_json::Value>,
    pub settings: serde_json::Value,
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
    let data_file = local_data.join("ofog-browser-data.json");

    std::fs::create_dir_all(&profiles_dir).map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&vault_dir).map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&downloads_dir).map_err(|e| e.to_string())?;

    Ok(StoragePaths {
        profiles_dir,
        downloads_dir,
        vault_dir,
        data_file,
    })
}

pub fn read_app_data(app: &AppHandle) -> Result<PersistentAppData, String> {
    let paths = ensure_storage_paths(app)?;
    if !paths.data_file.exists() {
        return Ok(PersistentAppData::default());
    }
    let raw = std::fs::read_to_string(&paths.data_file).map_err(|e| e.to_string())?;
    Ok(serde_json::from_str(&raw).unwrap_or_default())
}

pub fn write_app_data(app: &AppHandle, data: &PersistentAppData) -> Result<(), String> {
    let paths = ensure_storage_paths(app)?;
    let json = serde_json::to_string_pretty(data).map_err(|e| e.to_string())?;
    std::fs::write(&paths.data_file, json).map_err(|e| e.to_string())
}