use std::path::PathBuf;
use tauri::webview::{DownloadEvent, NewWindowResponse, PageLoadEvent, WebviewBuilder};
use tauri::{AppHandle, Emitter, Manager, PhysicalPosition, PhysicalSize, WebviewUrl};

use crate::state::BrowserState;
use crate::storage::ensure_storage_paths;

fn profile_dir(app: &AppHandle, profile_id: &str) -> Result<PathBuf, String> {
    let paths = ensure_storage_paths(app)?;
    let safe = if profile_id == "profile2" { "profile2" } else { "default" };
    let dir = paths.profiles_dir.join(safe);
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

pub fn sync_layout(app: &AppHandle) {
    let state = app.state::<BrowserState>();
    let vp = state.viewport.lock().unwrap().clone();
    let active_tab = state.active_tab_id.lock().unwrap().clone();
    let is_home = *state.active_is_home.lock().unwrap();
    let map = state.tab_webviews.lock().unwrap().clone();

    let Some(win) = app.get_window("main") else { return };
    let scale = win.scale_factor().unwrap_or(1.0);
    let win_size = match win.inner_size() {
        Ok(s) => s,
        Err(_) => return,
    };

    let hide_all = is_home || vp.overlay_open;
    let x = (vp.left * scale).round() as i32;
    let y = (vp.top * scale).round() as i32;
    let w = ((win_size.width as f64) - (vp.left + vp.right) * scale)
        .max(120.0)
        .round() as u32;
    let h = ((win_size.height as f64) - (vp.top + vp.bottom) * scale)
        .max(120.0)
        .round() as u32;

    for (tid, label) in map.iter() {
        if let Some(wv) = app.get_webview(label) {
            if hide_all || active_tab.as_deref() != Some(tid.as_str()) {
                let _ = wv.hide();
            } else {
                let _ = wv.set_position(PhysicalPosition::new(x, y));
                let _ = wv.set_size(PhysicalSize::new(w, h));
                let _ = wv.show();
            }
        }
    }
}

pub fn open_or_navigate_tab(
    app: &AppHandle,
    tab_id: &str,
    raw_url: &str,
    profile_id: &str,
    is_incognito: bool,
) -> Result<(), String> {
    let parsed = url::Url::parse(raw_url).map_err(|e| e.to_string())?;
    let state = app.state::<BrowserState>();
    let existing_label = state.tab_webviews.lock().unwrap().get(tab_id).cloned();

    if let Some(label) = existing_label {
        if let Some(wv) = app.get_webview(&label) {
            *state.active_tab_id.lock().unwrap() = Some(tab_id.to_string());
            *state.active_is_home.lock().unwrap() = false;
            wv.navigate(parsed).map_err(|e| e.to_string())?;
            sync_layout(app);
            return Ok(());
        }
    }

    let label = format!("tab-{}", tab_id.replace('-', ""));
    let win = app
        .get_window("main")
        .ok_or_else(|| "Main window unavailable".to_string())?;
    let paths = ensure_storage_paths(app)?;
    let downloads_dir = paths.downloads_dir;

    let app_load = app.clone();
    let tid_load = tab_id.to_string();
    let app_title = app.clone();
    let tid_title = tab_id.to_string();
    let app_dl = app.clone();
    let app_popup = app.clone();
    let tid_popup = tab_id.to_string();

    let mut builder = WebviewBuilder::new(&label, WebviewUrl::External(parsed))
        .on_page_load(move |_wv, payload| {
            let kind = match payload.event() {
                PageLoadEvent::Started => "started",
                PageLoadEvent::Finished => "finished",
            };
            let _ = app_load.emit(
                "ofog://page-load",
                serde_json::json!({
                    "tabId": tid_load,
                    "event": kind,
                    "url": payload.url().as_str()
                }),
            );
        })
        .on_document_title_changed(move |_wv, title| {
            let _ = app_title.emit(
                "ofog://title-changed",
                serde_json::json!({
                    "tabId": tid_title,
                    "title": title
                }),
            );
        })
        .on_new_window(move |url, _features| {
            let s = url.as_str();
            let host = url.host_str().unwrap_or("").to_lowercase();
            let allow_popup = s == "about:blank"
                || host.contains("accounts.google.")
                || host.contains("accounts.youtube.")
                || host.contains("drive.usercontent.google.")
                || host.contains("login.microsoftonline.")
                || host.contains("login.live.")
                || host.contains("appleid.apple.")
                || s.contains("oauth");
            if allow_popup {
                NewWindowResponse::Allow
            } else {
                if url.scheme() == "http" || url.scheme() == "https" {
                    let _ = app_popup.emit(
                        "ofog://open-new-tab",
                        serde_json::json!({
                            "url": s,
                            "openerTabId": tid_popup
                        }),
                    );
                }
                NewWindowResponse::Deny
            }
        })
        .on_download(move |_wv, event| {
            match event {
                DownloadEvent::Requested { url: _, destination } => {
                    let fname = destination
                        .file_name()
                        .map(|f| f.to_os_string())
                        .unwrap_or_else(|| std::ffi::OsString::from("ofog_download"));
                    let target = downloads_dir.join(&fname);
                    *destination = target.clone();
                    let _ = app_dl.emit(
                        "ofog://status",
                        format!("بدأ التنزيل: {}", fname.to_string_lossy()),
                    );
                }
                DownloadEvent::Finished { path, success, .. } => {
                    let msg = if success {
                        format!("اكتمل التنزيل: {:?}", path)
                    } else {
                        "فشل التنزيل".to_string()
                    };
                    let _ = app_dl.emit("ofog://status", msg);
                }
                _ => {}
            }
            true
        });

    if is_incognito {
        builder = builder.incognito(true);
    } else {
        builder = builder.data_directory(profile_dir(app, profile_id)?);
    }

    let vp = state.viewport.lock().unwrap().clone();
    let scale = win.scale_factor().unwrap_or(1.0);
    let win_size = win.inner_size().map_err(|e| e.to_string())?;
    let x = (vp.left * scale).round() as i32;
    let y = (vp.top * scale).round() as i32;
    let w = ((win_size.width as f64) - (vp.left + vp.right) * scale)
        .max(120.0)
        .round() as u32;
    let h = ((win_size.height as f64) - (vp.top + vp.bottom) * scale)
        .max(120.0)
        .round() as u32;

    win.add_child(builder, PhysicalPosition::new(x, y), PhysicalSize::new(w, h))
        .map_err(|e| e.to_string())?;

    state
        .tab_webviews
        .lock()
        .unwrap()
        .insert(tab_id.to_string(), label);
    *state.active_tab_id.lock().unwrap() = Some(tab_id.to_string());
    *state.active_is_home.lock().unwrap() = false;
    sync_layout(app);
    Ok(())
}

pub fn activate_tab(app: &AppHandle, tab_id: &str, is_home: bool) {
    let state = app.state::<BrowserState>();
    *state.active_tab_id.lock().unwrap() = Some(tab_id.to_string());
    *state.active_is_home.lock().unwrap() = is_home;
    sync_layout(app);
}

pub fn close_tab_webview(app: &AppHandle, tab_id: &str) {
    let state = app.state::<BrowserState>();
    let label = state.tab_webviews.lock().unwrap().remove(tab_id);
    if let Some(l) = label {
        if let Some(wv) = app.get_webview(&l) {
            let _ = wv.close();
        }
    }
    sync_layout(app);
}

pub fn eval_in_tab(app: &AppHandle, tab_id: &str, js: &str) -> Result<(), String> {
    let state = app.state::<BrowserState>();
    let label = state.tab_webviews.lock().unwrap().get(tab_id).cloned();
    if let Some(l) = label {
        if let Some(wv) = app.get_webview(&l) {
            wv.eval(js).map_err(|e| e.to_string())?;
        }
    }
    Ok(())
}
