//! Optional end-to-end crypto based on the Noise protocol (snow).
//!
//! Enabled with the `crypto` feature.

#[cfg(feature = "crypto")]
pub mod noise {
    use snow::{Builder, TransportState};
    use thiserror::Error;

    #[derive(Debug, Error)]
    pub enum CryptoError {
        #[error("snow error: {0}")]
        Snow(#[from] snow::Error),
        #[error("session not initialized")]
        NotInitialized,
    }

    pub struct NoiseSession {
        state: Option<TransportState>,
    }

    impl NoiseSession {
        pub fn new_initiator(pattern: &str) -> Result<Self, CryptoError> {
            let builder = Builder::new(pattern.parse()?);
            let keypair = builder.generate_keypair()?;
            let mut noise = builder.local_private_key(&keypair.private).build_initiator()?;
            let mut buf = vec![0u8; 1024];
            let len = noise.write_message(&[], &mut buf)?;
            // In a real flow, send buf[..len] over the wire and read the response.
            let _ = len;
            Ok(Self { state: None })
        }

        pub fn new_responder(pattern: &str) -> Result<Self, CryptoError> {
            let builder = Builder::new(pattern.parse()?);
            let keypair = builder.generate_keypair()?;
            let _noise = builder.local_private_key(&keypair.private).build_responder()?;
            Ok(Self { state: None })
        }

        pub fn encrypt(&mut self, plaintext: &[u8]) -> Result<Vec<u8>, CryptoError> {
            let state = self.state.as_mut().ok_or(CryptoError::NotInitialized)?;
            let mut buf = vec![0u8; plaintext.len() + 64];
            let len = state.write_message(plaintext, &mut buf)?;
            buf.truncate(len);
            Ok(buf)
        }

        pub fn decrypt(&mut self, ciphertext: &[u8]) -> Result<Vec<u8>, CryptoError> {
            let state = self.state.as_mut().ok_or(CryptoError::NotInitialized)?;
            let mut buf = vec![0u8; ciphertext.len()];
            let len = state.read_message(ciphertext, &mut buf)?;
            buf.truncate(len);
            Ok(buf)
        }
    }
}
