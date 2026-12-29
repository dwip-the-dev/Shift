import { Card, CardContent, Typography, Stack, List, ListItem, ListItemIcon, ListItemText, IconButton, Breadcrumbs, Link, LinearProgress, Chip } from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import ImageIcon from "@mui/icons-material/Image";
import AudiotrackIcon from "@mui/icons-material/Audiotrack";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

const files = [
  { name: "Photos", type: "folder", size: "—" },
  { name: "Music", type: "folder", size: "—" },
  { name: "Documents", type: "folder", size: "—" },
  { name: "vacation.jpg", type: "image", size: "4.2 MB" },
  { name: "podcast.mp3", type: "audio", size: "18 MB" },
  { name: "notes.pdf", type: "file", size: "320 KB" },
];

function iconFor(t: string) {
  if (t === "folder") return <FolderIcon color="primary" />;
  if (t === "image") return <ImageIcon color="secondary" />;
  if (t === "audio") return <AudiotrackIcon color="secondary" />;
  return <InsertDriveFileIcon />;
}

export default function FilesPage() {
  return (
    <Stack spacing={3}>
      <Header title="Files" subtitle="Browse and transfer files between devices" />
      <Card>
        <CardContent>
          <Stack direction="row" sx={{ mb: 2, justifyContent: "space-between", alignItems: "center" }}>
            <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
              <Link underline="hover" color="inherit" href="#">Shift</Link>
              <Link underline="hover" color="inherit" href="#">Pixel 8 Pro</Link>
              <Typography color="text.primary">Storage</Typography>
            </Breadcrumbs>
            <Chip label="Syncing" color="info" size="small" />
          </Stack>
          <LinearProgress variant="determinate" value={62} sx={{ mb: 2, borderRadius: 4 }} />
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>Transferring 3 of 5 files · 62%</Typography>
          <List>
            {files.map((f) => (
              <ListItem key={f.name} disableGutters secondaryAction={<IconButton edge="end"><InsertDriveFileIcon /></IconButton>} sx={{ borderRadius: 2 }}>
                <ListItemIcon>{iconFor(f.type)}</ListItemIcon>
                <ListItemText primary={f.name} secondary={f.size} />
              </ListItem>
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
