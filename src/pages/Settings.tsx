import { Card, CardContent, Typography, Stack, Switch, FormControlLabel, Select, MenuItem, FormControl, InputLabel, Button, TextField, Chip } from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";

export default function SettingsPage() {
  return (
    <Stack spacing={3}>
      <Header title="Settings" subtitle="Configure Shift" />
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>General</Typography>
          <Stack spacing={2}>
            <FormControlLabel control={<Switch defaultChecked />} label="Start on boot (background daemon)" />
            <FormControlLabel control={<Switch defaultChecked />} label="Show in system tray" />
            <FormControlLabel control={<Switch />} label="Auto-pair trusted devices" />
            <FormControl fullWidth size="small">
              <InputLabel>Discovery</InputLabel>
              <Select defaultValue="mdns" label="Discovery">
                <MenuItem value="mdns">mDNS (local network)</MenuItem>
                <MenuItem value="manual">Manual IP</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Notifications</Typography>
          <Stack spacing={2}>
            <FormControlLabel control={<Switch defaultChecked />} label="Mirror notifications" />
            <FormControlLabel control={<Switch defaultChecked />} label="Reply from desktop" />
            <FormControlLabel control={<Switch />} label="Mute while gaming" />
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Security</Typography>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <SecurityIcon color="primary" />
              <Typography variant="body2">End-to-end encryption (TLS + Noise protocol)</Typography>
              <Chip label="Enabled" color="success" size="small" />
            </Stack>
            <TextField size="small" label="Device name" defaultValue="ThinkPad X1" />
            <Button variant="outlined" color="error">Unpair all devices</Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>{title}</Typography>
      <Typography variant="body1" color="text.secondary">{subtitle}</Typography>
    </div>
  );
}
