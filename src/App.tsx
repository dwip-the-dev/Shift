import { useState } from "react";
import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DevicesIcon from "@mui/icons-material/Devices";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import FolderIcon from "@mui/icons-material/Folder";
import SettingsIcon from "@mui/icons-material/Settings";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { ThemeProvider } from "@mui/material/styles";
import { buildTheme } from "./theme";

import DevicesPage from "./pages/Devices";
import NotificationsPage from "./pages/Notifications";
import MusicPage from "./pages/Music";
import FilesPage from "./pages/Files";
import SettingsPage from "./pages/Settings";

const DRAWER_WIDTH = 260;

const NAV = [
  { key: "devices", label: "Devices", icon: <DevicesIcon /> },
  { key: "notifications", label: "Notifications", icon: <NotificationsIcon /> },
  { key: "music", label: "Music", icon: <MusicNoteIcon /> },
  { key: "files", label: "Files", icon: <FolderIcon /> },
  { key: "settings", label: "Settings", icon: <SettingsIcon /> },
];

export default function App() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [page, setPage] = useState("devices");
  const [mobileOpen, setMobileOpen] = useState(false);
  const muiTheme = buildTheme(mode);

  const renderPage = () => {
    switch (page) {
      case "devices": return <DevicesPage />;
      case "notifications": return <NotificationsPage />;
      case "music": return <MusicPage />;
      case "files": return <FilesPage />;
      case "settings": return <SettingsPage />;
      default: return <DevicesPage />;
    }
  };

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar sx={{ px: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
          Shift
        </Typography>
      </Toolbar>
      <Divider />
      <List sx={{ px: 1, pt: 1, flex: 1 }}>
        {NAV.map((n) => (
          <ListItemButton
            key={n.key}
            selected={page === n.key}
            onClick={() => { setPage(n.key); setMobileOpen(false); }}
            sx={{ mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>{n.icon}</ListItemIcon>
            <ListItemText primary={n.label} />
          </ListItemButton>
        ))}
      </List>
      <Divider />
      <Box sx={{ p: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="body2" color="text.secondary">Theme</Typography>
        <IconButton onClick={() => setMode(mode === "light" ? "dark" : "light")} color="primary">
          {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
        </IconButton>
      </Box>
    </Box>
  );

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh" }}>
        <AppBar position="fixed" color="inherit" sx={{ zIndex: (t) => t.zIndex.drawer + 1, display: { md: "none" } }}>
          <Toolbar>
            <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>Shift</Typography>
          </Toolbar>
        </AppBar>

        <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}>
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{ display: { xs: "block", md: "none" }, "& .MuiDrawer-paper": { width: DRAWER_WIDTH } }}
          >
            {drawer}
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{ display: { xs: "none", md: "block" }, "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box" } }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, pt: { xs: 9, md: 4 }, bgcolor: "background.default" }}>
          {renderPage()}
        </Box>
      </Box>
    </ThemeProvider>
  );
}
