use crate::device::Device;
use crate::protocol::Message;
use std::collections::HashMap;
use tokio::sync::RwLock;

/// In-memory sync engine coordinating connected devices and pending messages.
pub struct SyncEngine {
    devices: RwLock<HashMap<String, Device>>,
    outbox: RwLock<Vec<Message>>,
}

impl SyncEngine {
    pub fn new() -> Self {
        Self {
            devices: RwLock::new(HashMap::new()),
            outbox: RwLock::new(Vec::new()),
        }
    }

    pub async fn register(&self, device: Device) {
        self.devices.write().await.insert(device.id.clone(), device);
    }

    pub async fn devices(&self) -> Vec<Device> {
        self.devices.read().await.values().cloned().collect()
    }

    pub async fn enqueue(&self, msg: Message) {
        self.outbox.write().await.push(msg);
    }

    pub async fn drain(&self) -> Vec<Message> {
        std::mem::take(&mut *self.outbox.write().await)
    }

    pub async fn pending_count(&self) -> usize {
        self.outbox.read().await.len()
    }
}

impl Default for SyncEngine {
    fn default() -> Self {
        Self::new()
    }
}
