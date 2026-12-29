use mdns_sd::{ServiceDaemon, ServiceInfo};
use std::net::IpAddr;

pub const SERVICE_TYPE: &str = "_shift._tcp.local.";

pub struct Discovery {
    daemon: ServiceDaemon,
}

impl Discovery {
    pub fn new() -> Result<Self, mdns_sd::Error> {
        Ok(Self { daemon: ServiceDaemon::new()? })
    }

    /// Advertise this device on the LAN.
    pub fn advertise(&self, name: &str, port: u16, ips: Vec<IpAddr>) -> Result<(), mdns_sd::Error> {
        let info = ServiceInfo::new(
            SERVICE_TYPE,
            name,
            &format!("{}.{}", name, SERVICE_TYPE),
            ips.as_slice(),
            port,
            None::<std::collections::HashMap<String, String>>,
        )?;
        self.daemon.register(info)?;
        Ok(())
    }

    /// Browse for other Shift devices.
    pub fn browse(&self) -> Result<mdns_sd::Receiver<mdns_sd::ServiceEvent>, mdns_sd::Error> {
        self.daemon.browse(SERVICE_TYPE)
    }
}
