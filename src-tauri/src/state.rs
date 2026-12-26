use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::Mutex;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ViewportRect {
    pub top: f64,
    pub left: f64,
    pub right: f64,
    pub bottom: f64,
    pub overlay_open: bool,
}

impl Default for ViewportRect {
    fn default() -> Self {
        Self {
            top: 82.0,
            left: 0.0,
            right: 0.0,
            bottom: 0.0,
            overlay_open: true,
        }
    }
}

pub struct BrowserState {
    pub active_tab_id: Mutex<Option<String>>,
    pub active_is_home: Mutex<bool>,
    pub tab_webviews: Mutex<HashMap<String, String>>,
    pub viewport: Mutex<ViewportRect>,
}

impl Default for BrowserState {
    fn default() -> Self {
        Self {
            active_tab_id: Mutex::new(None),
            active_is_home: Mutex::new(true),
            tab_webviews: Mutex::new(HashMap::new()),
            viewport: Mutex::new(ViewportRect::default()),
        }
    }
}