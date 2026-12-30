use rand::Rng;
use rand::RngExt;
use serde::{Deserialize, Serialize};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PairingSession {
    pub code: String,
    pub device_id: String,
    pub expires_at: u64,
    pub accepted: bool,
}

impl PairingSession {
    pub fn new(device_id: String, ttl_secs: u64) -> Self {
        let code = generate_code();
        let expires_at = now() + ttl_secs;
        Self {
            code,
            device_id,
            expires_at,
            accepted: false,
        }
    }

    pub fn is_expired(&self) -> bool {
        now() > self.expires_at
    }

    pub fn verify(&mut self, code: &str) -> bool {
        if self.is_expired() {
            return false;
        }
        if self.code == code {
            self.accepted = true;
            true
        } else {
            false
        }
    }
}

fn generate_code() -> String {
    let mut rng = rand::rng();
    (0..6)
        .map(|_| rng.random_range(0..10).to_string())
        .collect()
}

fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn code_is_six_digits() {
        let s = PairingSession::new("dev".into(), 60);
        assert_eq!(s.code.len(), 6);
        assert!(s.code.chars().all(|c| c.is_ascii_digit()));
    }

    #[test]
    fn verify_correct_code() {
        let mut s = PairingSession::new("dev".into(), 60);
        let code = s.code.clone();
        assert!(s.verify(&code));
        assert!(s.accepted);
    }

    #[test]
    fn verify_wrong_code() {
        let mut s = PairingSession::new("dev".into(), 60);
        assert!(!s.verify("000000"));
    }
}
