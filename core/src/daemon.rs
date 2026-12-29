use crate::sync::SyncEngine;
use std::sync::Arc;
use tokio::time::{interval, Duration};

pub struct SyncDaemon {
    engine: Arc<SyncEngine>,
    interval_secs: u64,
}

impl SyncDaemon {
    pub fn new(engine: Arc<SyncEngine>, interval_secs: u64) -> Self {
        Self { engine, interval_secs }
    }

    /// Run the daemon loop. Returns when the token is cancelled (not implemented here).
    pub async fn run(&self) {
        let mut ticker = interval(Duration::from_secs(self.interval_secs));
        loop {
            ticker.tick().await;
            let pending = self.engine.pending_count().await;
            if pending > 0 {
                let msgs = self.engine.drain().await;
                // In a real implementation, transport.send(msgs).await;
                let _ = msgs;
            }
            // heartbeat: prune expired devices, refresh battery, etc.
            let _ = self.engine.devices().await;
        }
    }
}
