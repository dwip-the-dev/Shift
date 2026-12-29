use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum MessageType {
    Hello { device: super::device::Device },
    PairRequest { code: String },
    PairAccept,
    PairReject,
    Ping,
    Pong,
    Notification { app: String, title: String, body: String },
    MediaControl { action: MediaAction },
    MediaState { title: String, artist: String, playing: bool, position_ms: u64 },
    FileOffer { name: String, size: u64, mime: String },
    FileChunk { id: String, offset: u64, data: Vec<u8> },
    Clipboard { text: String },
    Battery { level: u8, charging: bool },
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum MediaAction {
    Play,
    Pause,
    Toggle,
    Next,
    Prev,
    Seek(u64),
    Volume(u8),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Message {
    pub id: String,
    pub timestamp: u64,
    pub payload: MessageType,
}

impl Message {
    pub fn new(payload: MessageType) -> Self {
        Self {
            id: uuid::Uuid::new_v4().to_string(),
            timestamp: std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .map(|d| d.as_secs())
                .unwrap_or(0),
            payload,
        }
    }
}
