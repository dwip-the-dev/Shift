use serde::{Deserialize, Serialize};
use std::sync::Arc;
use tauri::Manager;
use shift_core::{Device, DeviceKind, SyncEngine};

#[cfg(any(target_os = "linux", target_os = "macos", target_os = "windows"))]
use tauri::{
    image::Image,
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    WindowEvent,
};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DeviceDto {
    pub id: String,
    pub name: String,
    pub kind: String,
    pub trusted: bool,
}

impl From<Device> for DeviceDto {
    fn from(d: Device) -> Self {
        Self {
            id: d.id,
            name: d.name,
            kind: format!("{:?}", d.kind),
            trusted: d.trusted,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SyncStatus {
    pub connected: usize,
    pub pending: usize,
    pub last_sync: u64,
}

pub struct AppState {
    pub engine: Arc<SyncEngine>,
}

// Commands
#[tauri::command]
async fn list_devices(state: tauri::State<'_, AppState>) -> Result<Vec<DeviceDto>, String> {
    Ok(state.engine.devices().await.into_iter().map(DeviceDto::from).collect())
}

#[tauri::command]
async fn pair_device(name: String, state: tauri::State<'_, AppState>) -> Result<DeviceDto, String> {
    let mut dev = Device::new(name, DeviceKind::Phone);
    dev.trusted = true;
    state.engine.register(dev.clone()).await;
    Ok(DeviceDto::from(dev))
}

#[tauri::command]
async fn unpair_device(id: String, _state: tauri::State<'_, AppState>) -> Result<(), String> {
    let _ = id;
    Ok(())
}

#[tauri::command]
async fn send_notification(app: String, title: String, body: String) -> Result<(), String> {
    tracing::info!("notif: {app} - {title}: {body}");
    Ok(())
}

#[tauri::command]
async fn media_control(action: String) -> Result<(), String> {
    tracing::info!("media: {action}");
    Ok(())
}

#[tauri::command]
async fn clipboard_push(text: String, state: tauri::State<'_, AppState>) -> Result<(), String> {
    use shift_core::protocol::{Message, MessageType};
    state.engine.enqueue(Message::new(MessageType::Clipboard { text })).await;
    Ok(())
}

#[tauri::command]
async fn pull_clipboard(state: tauri::State<'_, AppState>) -> Result<Option<String>, String> {
    let msgs = state.engine.drain().await;
    for m in msgs.into_iter().rev() {
        if let shift_core::protocol::MessageType::Clipboard { text } = m.payload {
            return Ok(Some(text));
        }
    }
    Ok(None)
}

#[tauri::command]
async fn sync_status(state: tauri::State<'_, AppState>) -> Result<SyncStatus, String> {
    let devs = state.engine.devices().await;
    let pending = state.engine.pending_count().await;
    Ok(SyncStatus {
        connected: devs.len(),
        pending,
        last_sync: std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0),
    })
}

#[tauri::command]
async fn get_battery() -> Result<(u8, bool), String> {
    Ok((73, true))
}

#[tauri::command]
async fn offer_file(name: String, size: u64, mime: String, state: tauri::State<'_, AppState>) -> Result<String, String> {
    use shift_core::protocol::{Message, MessageType};
    state
        .engine
        .enqueue(Message::new(MessageType::FileOffer { name, size, mime }))
        .await;
    Ok(uuid::Uuid::new_v4().to_string())
}

#[tauri::command]
async fn mpris_players() -> Result<Vec<String>, String> {
    #[cfg(target_os = "linux")]
    {
        let out = std::process::Command::new("playerctl")
            .arg("-l")
            .output()
            .map_err(|e| e.to_string())?;
        let s = String::from_utf8_lossy(&out.stdout);
        Ok(s.lines().map(|l| l.to_string()).filter(|l| !l.is_empty()).collect())
    }
    #[cfg(not(target_os = "linux"))]
    {
        Ok(vec![])
    }
}

#[tauri::command]
async fn mpris_control(player: String, action: String) -> Result<(), String> {
    #[cfg(target_os = "linux")]
    {
        let mut cmd = std::process::Command::new("playerctl");
        if !player.is_empty() {
            cmd.arg("-p").arg(&player);
        }
        cmd.arg(&action);
        cmd.output().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn mpris_now_playing(player: String) -> Result<(String, String, bool), String> {
    #[cfg(target_os = "linux")]
    {
        let mut cmd = std::process::Command::new("playerctl");
        if !player.is_empty() {
            cmd.arg("-p").arg(&player);
        }
        cmd.args(["metadata", "--format", "{{title}}\n{{artist}}\n{{status}}"]);
        let out = cmd.output().map_err(|e| e.to_string())?;
        let s = String::from_utf8_lossy(&out.stdout);
        let mut lines = s.lines();
        let title = lines.next().unwrap_or("").to_string();
        let artist = lines.next().unwrap_or("").to_string();
        let status = lines.next().unwrap_or("").to_string();
        return Ok((title, artist, status == "Playing"));
    }
    #[cfg(not(target_os = "linux"))]
    {
        let _ = player;
        Ok(("".into(), "".into(), false))
    }
}

#[tauri::command]
async fn ring_device(name: String) -> Result<(), String> {
    tracing::info!("ringing device: {name}");
    Ok(())
}

#[tauri::command]
fn app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

#[tauri::command]
async fn save_setting(app: tauri::AppHandle, key: String, value: serde_json::Value) -> Result<(), String> {
    use tauri_plugin_store::StoreExt;
    let store = app.store("settings.json").map_err(|e| e.to_string())?;
    store.set(key, value);
    store.save().map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
async fn load_setting(app: tauri::AppHandle, key: String) -> Result<Option<serde_json::Value>, String> {
    use tauri_plugin_store::StoreExt;
    let store = app.store("settings.json").map_err(|e| e.to_string())?;
    Ok(store.get(&key))
}

pub fn run() {
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_fs::init());

    #[cfg(any(target_os = "linux", target_os = "macos", target_os = "windows"))]
    let builder = builder
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            Some(vec![]),
        ))
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build());

    let builder = builder
        .manage(AppState {
            engine: Arc::new(SyncEngine::new()),
        })
        .invoke_handler(tauri::generate_handler![
            list_devices,
            pair_device,
            unpair_device,
            send_notification,
            media_control,
            clipboard_push,
            pull_clipboard,
            sync_status,
            get_battery,
            offer_file,
            mpris_players,
            mpris_control,
            mpris_now_playing,
            ring_device,
            save_setting,
            load_setting,
            app_version
        ]);

    #[cfg(any(target_os = "linux", target_os = "macos", target_os = "windows"))]
    let builder = builder.setup(|app| {
        use tauri::menu::{Menu, MenuItem};
        let show = MenuItem::with_id(app, "show", "Show Shift", true, None::<&str>)?;
        let hide = MenuItem::with_id(app, "hide", "Hide to tray", true, None::<&str>)?;
        let quit = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
        let menu = Menu::with_items(app, &[&show, &hide, &quit])?;

        let _tray = tauri::tray::TrayIconBuilder::new()
            .icon(app.default_window_icon().cloned().unwrap_or_else(|| {
                tauri::image::Image::from_bytes(include_bytes!("../icons/32x32.png")).unwrap()
            }))
            .menu(&menu)
            .show_menu_on_left_click(true)
            .on_menu_event(|app, event| match event.id.as_ref() {
                "show" => {
                    if let Some(w) = app.get_webview_window("main") {
                        let _ = w.show();
                        let _ = w.set_focus();
                    }
                }
                "hide" => {
                    if let Some(w) = app.get_webview_window("main") {
                        let _ = w.hide();
                    }
                }
                "quit" => {
                    app.exit(0);
                }
                _ => {}
            })
            .on_tray_icon_event(|tray, event| {
                if let tauri::tray::TrayIconEvent::Click {
                    button: tauri::tray::MouseButton::Left,
                    button_state: tauri::tray::MouseButtonState::Up,
                    ..
                } = event
                {
                    let app = tray.app_handle();
                    if let Some(w) = app.get_webview_window("main") {
                        let _ = w.show();
                        let _ = w.set_focus();
                    }
                }
            })
            .build(app)?;

        // Global shortcut
        use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut};
        let shortcut = Shortcut::new(Some(Modifiers::CONTROL | Modifiers::SHIFT), Code::KeyS);
        let app_handle = app.handle().clone();
        app.global_shortcut().on_shortcut(shortcut, move |_app, _shortcut, event| {
            if event.state == tauri_plugin_global_shortcut::ShortcutState::Pressed {
                if let Some(w) = app_handle.get_webview_window("main") {
                    if w.is_visible().unwrap_or(false) {
                        let _ = w.hide();
                    } else {
                        let _ = w.show();
                        let _ = w.set_focus();
                    }
                }
            }
        })?;

        // Clipboard watcher
        #[cfg(any(target_os = "linux", target_os = "macos", target_os = "windows"))]
        {
            let state = app.state::<AppState>();
            let engine_for_clip = state.engine.clone();
            std::thread::spawn(move || {
                if let Ok(mut cb) = arboard::Clipboard::new() {
                    let mut last = String::new();
                    loop {
                        if let Ok(text) = cb.get_text() {
                            if text != last && !text.is_empty() {
                                last = text.clone();
                                let eng = engine_for_clip.clone();
                                tauri::async_runtime::spawn(async move {
                                    use shift_core::protocol::{Message, MessageType};
                                    eng.enqueue(Message::new(MessageType::Clipboard { text })).await;
                                });
                            }
                        }
                        std::thread::sleep(std::time::Duration::from_millis(500));
                    }
                }
            });
        }

        // Seed demo devices
        let state = app.state::<AppState>();
        let engine = state.engine.clone();
        tauri::async_runtime::spawn(async move {
            let mut dev = Device::new("Pixel 8 Pro".to_string(), DeviceKind::Phone);
            dev.trusted = true;
            engine.register(dev).await;
            let mut dev2 = Device::new("ThinkPad X1".to_string(), DeviceKind::Laptop);
            dev2.trusted = true;
            engine.register(dev2).await;
        });

        Ok(())
    });

    #[cfg(any(target_os = "linux", target_os = "macos", target_os = "windows"))]
    let builder = builder.on_window_event(|window, event| {
        if let tauri::WindowEvent::CloseRequested { api, .. } = event {
            api.prevent_close();
            let _ = window.hide();
        }
    });

    builder.run(tauri::generate_context!()).expect("error while running tauri application");
}
