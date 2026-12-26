mod commands;
mod storage;

use tauri::webview::WebviewBuilder;
use tauri::window::WindowBuilder;
use tauri::{Manager, PhysicalPosition, PhysicalSize, WebviewUrl, WindowEvent};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![commands::get_runtime_info])
        .setup(|app| {
            let handle = app.handle();
            storage::ensure_storage_paths(handle).map_err(std::io::Error::other)?;

            let window = WindowBuilder::new(app, "main")
                .title("OFOG Browser")
                .inner_size(1280.0, 820.0)
                .min_inner_size(900.0, 600.0)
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
                }
            });

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running OFOG Browser");
}