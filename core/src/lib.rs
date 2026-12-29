//! Shift core: protocol, discovery, crypto, sync engine.
//!
//! This crate is shared between the desktop daemon, the mobile clients and
//! any future platform shells. It is intentionally I/O-agnostic: callers
//! drive it with their own transport (TCP/QUIC/WebRTC).

pub mod daemon;
pub mod device;
pub mod discovery;
pub mod pairing;
pub mod protocol;
pub mod sync;
#[cfg(feature = "crypto")]
pub mod crypto;

pub use device::{Device, DeviceKind};
pub use protocol::{Message, MessageType};
pub use sync::SyncEngine;

/// Library version.
pub const VERSION: &str = env!("CARGO_PKG_VERSION");
