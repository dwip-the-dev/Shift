import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Button, Stack, Chip, Avatar, List, ListItem, ListItemAvatar, ListItemText, Divider, CircularProgress } from "@mui/material";
import type { ReactNode } from "react";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import LaptopIcon from "@mui/icons-material/Laptop";
import TabletIcon from "@mui/icons-material/Tablet";
import WifiIcon from "@mui/icons-material/Wifi";
import { api } from "../lib/tauri";

const devices = [
  { id: 1, name: "Pixel 8 Pro", type: "phone", status: "online", ip: "192.168.1.42" },
  { id: 2, name: "ThinkPad X1", type: "laptop", status: "online", ip: "192.168.1.10" },
  { id: 3, name: "Galaxy Tab S9", type: "tablet", status: "offline", ip: "192.168.1.77" },
];

function iconFor(t: string) {
  if (t === "phone") return <PhoneAndroidIcon />;
  if (t === "tablet") return <TabletIcon />;
  return <LaptopIcon />;
}

export default function DevicesPage() {
  const [list, setList] = useState<any[]>(devices);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .listDevices()
      .then((d) => setList(d.length ? d : devices))
      .catch(() => setList(devices))
      .finally(() => setLoading(false));
  }, []);

  const handlePair = async () => {
    const name = prompt("Device name") || "New device";
    try {
      const dev = await api.pairDevice(name);
      setList((prev) => [...prev, dev]);
    } catch {
      /* ignore */
    }
  };

  return (
    <Stack spacing={3}>
      <BoxHeader title="Devices" subtitle="Paired devices on your network" />
      <Card>
        <CardContent>
          <Stack direction="row" sx={{ mb: 2, justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h6">Paired {loading && <CircularProgress size={16} sx={{ ml: 1 }} />}</Typography>
            <Button variant="contained" startIcon={<WifiIcon />} onClick={handlePair}>Pair new device</Button>
          </Stack>
          <List>
            {list.map((d, i) => {
              const type = (d.kind || "phone").toLowerCase();
              const status = d.trusted ? "online" : "offline";
              return (
                <BoxWrapper key={d.id}>
                  <ListItem disableGutters>
                    <ListItemAvatar><Avatar sx={{ bgcolor: status === "online" ? "primary.main" : "grey.400" }}>{iconFor(type)}</Avatar></ListItemAvatar>
                    <ListItemText primary={d.name} secondary={`${d.id.slice(0, 8)} · ${status}`} />
                    <Button size="small" variant="outlined" onClick={() => api.ringDevice(d.name).catch(() => {})}>Ring</Button>
                    <Chip label={status} color={status === "online" ? "success" : "default"} size="small" />
                  </ListItem>
                  {i < list.length - 1 && <Divider />}
                </BoxWrapper>
              );
            })}
          </List>
        </CardContent>
      </Card>
    </Stack>
  );
}

function BoxHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>{title}</Typography>
      <Typography variant="body1" color="text.secondary">{subtitle}</Typography>
    </div>
  );
}

function BoxWrapper({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
