import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Stack, Slider, IconButton, Avatar, Chip, CircularProgress } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import DevicesIcon from "@mui/icons-material/Devices";
import { api } from "../lib/tauri";

export default function MusicPage() {
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(60);
  const [progress, setProgress] = useState(35);
  const [track, setTrack] = useState("Midnight City");
  const [artist, setArtist] = useState("M83 · Hurry Up, We're Dreaming");
  const [player, setPlayer] = useState("");
  const [players, setPlayers] = useState<string[]>([]);

  useEffect(() => {
    api.mprisPlayers().then(setPlayers).catch(() => {});
    const tick = async () => {
      try {
        const p = (await api.mprisPlayers())[0] || "";
        setPlayer(p);
        const [t, a, pl] = await api.mprisNowPlaying(p);
        if (t) setTrack(t);
        if (a) setArtist(a);
        setPlaying(pl);
      } catch {
        /* no player */
      }
    };
    tick();
    const id = setInterval(tick, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <Stack spacing={3}>
      <Header title="Music" subtitle="Shared playback across devices" />
      <Card>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ alignItems: "center" }}>
            <Avatar variant="rounded" sx={{ width: 140, height: 140, bgcolor: "primary.main", fontSize: 48 }}>♪</Avatar>
            <Stack spacing={1} sx={{ flex: 1, width: "100%" }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{track}</Typography>
              <Typography variant="body2" color="text.secondary">{artist}</Typography>
              <Chip size="small" label="Playing on ThinkPad X1" icon={<DevicesIcon />} sx={{ alignSelf: "flex-start" }} />
              <Slider value={progress} onChange={(_, v) => setProgress(v as number)} sx={{ mt: 1 }} />
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography variant="caption" color="text.secondary">1:24</Typography>
                <Typography variant="caption" color="text.secondary">5:54</Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ justifyContent: "center", alignItems: "center" }}>
                <IconButton><SkipPreviousIcon /></IconButton>
                <IconButton color="primary" size="large" onClick={() => { api.mprisControl(player, playing ? "pause" : "play").catch(() => {}); setPlaying(!playing); }}>
                  {playing ? <PauseIcon fontSize="large" /> : <PlayArrowIcon fontSize="large" />}
                </IconButton>
                <IconButton><SkipNextIcon /></IconButton>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <VolumeUpIcon color="action" />
                <Slider value={volume} onChange={(_, v) => setVolume(v as number)} sx={{ flex: 1 }} />
              </Stack>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Queue</Typography>
          <Stack spacing={1}>
            {["Midnight City — M83", "Intro — The xx", "Breathe — Télépopmusik", "Teardrop — Massive Attack"].map((t, i) => (
              <Stack key={t} direction="row" spacing={2} sx={{ p: 1, borderRadius: 2, bgcolor: i === 0 ? "action.selected" : "transparent", alignItems: "center" }}>
                <Typography variant="body2" sx={{ fontWeight: i === 0 ? 700 : 400 }}>{i + 1}</Typography>
                <Typography variant="body2">{t}</Typography>
              </Stack>
            ))}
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
