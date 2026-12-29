import { Card, CardContent, Typography, Stack, List, ListItem, ListItemIcon, ListItemText, Chip, IconButton, Switch, FormControlLabel, Divider } from "@mui/material";
import type { ReactNode } from "react";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";

const notifs = [
  { id: 1, app: "Messages", title: "New message from Alex", body: "Hey, are we still on for tonight?", time: "2m ago", from: "Pixel 8 Pro" },
  { id: 2, app: "Gmail", title: "3 new emails", body: "You have unread messages in your inbox.", time: "12m ago", from: "Pixel 8 Pro" },
  { id: 3, app: "Calendar", title: "Meeting in 15 min", body: "Standup with engineering team", time: "1h ago", from: "ThinkPad X1" },
];

export default function NotificationsPage() {
  return (
    <Stack spacing={3}>
      <Header title="Notifications" subtitle="Mirrored from your devices" />
      <Card>
        <CardContent>
          <Stack direction="row" sx={{ mb: 2, justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h6">Recent</Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <FormControlLabel control={<Switch defaultChecked />} label="Mirror" />
              <IconButton color="primary"><ClearAllIcon /></IconButton>
            </Stack>
          </Stack>
          <List>
            {notifs.map((n, i) => (
              <Box key={n.id}>
                <ListItem disableGutters alignItems="flex-start">
                  <ListItemIcon sx={{ mt: 1 }}><NotificationsActiveIcon color="primary" /></ListItemIcon>
                  <ListItemText
                    primary={<Stack direction="row" spacing={1} sx={{ alignItems: "center" }}><Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{n.title}</Typography><Chip label={n.app} size="small" /></Stack>}
                    secondary={<>
                      <Typography variant="body2" color="text.secondary">{n.body}</Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                        <Chip size="small" variant="outlined" icon={<PhoneAndroidIcon />} label={n.from} />
                        <Typography variant="caption" color="text.secondary">{n.time}</Typography>
                      </Stack>
                    </>}
                  />
                </ListItem>
                {i < notifs.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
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

function Box({ children }: { children: ReactNode }) { return <>{children}</>; }
