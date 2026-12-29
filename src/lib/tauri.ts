import { invoke } from "@tauri-apps/api/core";

export const api = {
  listDevices: () => invoke<any[]>("list_devices"),
  pairDevice: (name: string) => invoke<any>("pair_device", { name }),
  unpairDevice: (id: string) => invoke<void>("unpair_device", { id }),
  sendNotification: (app: string, title: string, body: string) =>
    invoke<void>("send_notification", { app, title, body }),
  mediaControl: (action: string) => invoke<void>("media_control", { action }),
  clipboardPush: (text: string) => invoke<void>("clipboard_push", { text }),
  pullClipboard: () => invoke<string | null>("pull_clipboard"),
  syncStatus: () => invoke<{ connected: number; pending: number; last_sync: number }>("sync_status"),
  getBattery: () => invoke<[number, boolean]>("get_battery"),
  offerFile: (name: string, size: number, mime: string) =>
    invoke<string>("offer_file", { name, size, mime }),
  appVersion: () => invoke<string>("app_version"),
  mprisPlayers: () => invoke<string[]>("mpris_players"),
  mprisControl: (player: string, action: string) => invoke<void>("mpris_control", { player, action }),
  mprisNowPlaying: (player: string) => invoke<[string, string, boolean]>("mpris_now_playing", { player }),
  ringDevice: (name: string) => invoke<void>("ring_device", { name }),
  saveSetting: (key: string, value: any) => invoke<void>("save_setting", { key, value }),
  loadSetting: (key: string) => invoke<any>("load_setting", { key }),
};
