mod browser;
mod commands;
mod state;
mod storage;

use state::BrowserState;
use tauri::webview::WebviewBuilder;
use tauri::window::WindowBuilder;
use tauri::{Manager, PhysicalPosition, PhysicalSize, WebviewUrl, WindowEvent};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(BrowserState::default())
        .invoke_handler(tauri::generate_handler![
            commands::get_runtime_info,
            commands::load_app_data,
            commands::save_app_data,
            commands::tab_navigate,
            commands::tab_activate,
            commands::tab_close,
            commands::tab_go_back,
            commands::tab_go_forward,
            commands::tab_reload,
            commands::update_viewport,
            commands::open_in_system_browser
        ])
        .setup(|app| {
            let handle = app.handle();
            storage::ensure_storage_paths(handle).map_err(std::io::Error::other)?;

            let window = WindowBuilder::new(app, "main")
                .title("OFOG Browser")
                .inner_size(1320.0, 840.0)
                .min_inner_size(940.0, 620.0)
                .build()?;

            let size = window.inner_size()?;
            let shell_builder = WebviewBuilder::new("shell", WebviewUrl::App("index.html".into()));
            window.add_child(
                shell_builder,
                PhysicalPosition::new(0, 0),
                PhysicalSize::new(size.width, size.height),
            )?;

            let app_handle = handle.clone();
            window.on_window_event(move |event| {
                if let WindowEvent::Resized(new_size) = event {
                    if let Some(shell) = app_handle.get_webview("shell") {
                        let _ = shell.set_position(PhysicalPosition::new(0, 0));
                        let _ = shell.set_size(PhysicalSize::new(new_size.width, new_size.height));
                    }
                    browser::sync_layout(&app_handle);
                }
            });

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running OFOG Browser");
}