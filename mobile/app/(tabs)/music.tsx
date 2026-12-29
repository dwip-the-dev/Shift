import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, { FadeInDown } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useState } from "react";

export default function MusicScreen() {
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(0.6);
  const [progress, setProgress] = useState(0.35);

  return (
    <View style={styles.root}>
      <LinearGradient colors={["#004D4D", "#0E1514"]} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={styles.title}>Music</Text>
          <Text style={styles.subtitle}>Shared playback across devices</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.nowCard}>
          <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
          <View style={styles.artwork}>
            <LinearGradient colors={["#4DB6AC", "#006A6A"]} style={StyleSheet.absoluteFill} />
            <Text style={styles.artworkText}>♪</Text>
          </View>
          <Text style={styles.track}>Midnight City</Text>
          <Text style={styles.artist}>M83 · Hurry Up, We're Dreaming</Text>
          <View style={styles.devicePill}>
            <Text style={styles.deviceText}>Playing on ThinkPad X1</Text>
          </View>
          <View style={styles.progressRow}>
            <Text style={styles.time}>1:24</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
            <Text style={styles.time}>5:54</Text>
          </View>
          <View style={styles.controls}>
            <Pressable style={styles.ctrlBtn}><Text style={styles.ctrlIcon}>⏮</Text></Pressable>
            <Pressable
              style={styles.playBtn}
              onPress={() => { setPlaying(!playing); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}
            >
              <LinearGradient colors={["#4DB6AC", "#006A6A"]} style={styles.playGrad}>
                <Text style={styles.playIcon}>{playing ? "⏸" : "▶"}</Text>
              </LinearGradient>
            </Pressable>
            <Pressable style={styles.ctrlBtn}><Text style={styles.ctrlIcon}>⏭</Text></Pressable>
          </View>
          <View style={styles.volumeRow}>
            <Text style={styles.volIcon}>🔊</Text>
            <View style={styles.volBar}>
              <View style={[styles.volFill, { width: `${volume * 100}%` }]} />
            </View>
          </View>
        </Animated.View>

        <Text style={styles.section}>Queue</Text>
        {["Midnight City — M83", "Intro — The xx", "Breathe — Télépopmusik", "Teardrop — Massive Attack"].map((t, i) => (
          <View key={t} style={[styles.queueItem, i === 0 && styles.queueActive]}>
            <Text style={styles.queueNum}>{i + 1}</Text>
            <Text style={styles.queueText}>{t}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0E1514" },
  scroll: { padding: 20, paddingTop: 60, paddingBottom: 120 },
  title: { fontSize: 34, fontWeight: "800", color: "#FFFFFF", letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: "rgba(255,255,255,0.6)", marginTop: 4, marginBottom: 20 },
  nowCard: { borderRadius: 32, padding: 24, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)", alignItems: "center" },
  artwork: { width: 160, height: 160, borderRadius: 28, overflow: "hidden", alignItems: "center", justifyContent: "center", marginBottom: 20 },
  artworkText: { fontSize: 64, color: "#FFFFFF" },
  track: { fontSize: 22, fontWeight: "700", color: "#FFFFFF" },
  artist: { fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 4 },
  devicePill: { marginTop: 12, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: "rgba(77,182,172,0.2)" },
  deviceText: { fontSize: 12, fontWeight: "600", color: "#4DB6AC" },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 10, width: "100%", marginTop: 24 },
  time: { fontSize: 11, color: "rgba(255,255,255,0.5)" },
  progressBar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.1)", overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#4DB6AC", borderRadius: 2 },
  controls: { flexDirection: "row", alignItems: "center", gap: 20, marginTop: 24 },
  ctrlBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.08)", alignItems: "center", justifyContent: "center" },
  ctrlIcon: { fontSize: 18, color: "#FFFFFF" },
  playBtn: { width: 64, height: 64, borderRadius: 32, overflow: "hidden" },
  playGrad: { flex: 1, alignItems: "center", justifyContent: "center" },
  playIcon: { fontSize: 24, color: "#FFFFFF" },
  volumeRow: { flexDirection: "row", alignItems: "center", gap: 10, width: "100%", marginTop: 24 },
  volIcon: { fontSize: 16 },
  volBar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.1)", overflow: "hidden" },
  volFill: { height: "100%", backgroundColor: "#4DB6AC", borderRadius: 2 },
  section: { fontSize: 13, fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: 1.2, textTransform: "uppercase", marginTop: 28, marginBottom: 12 },
  queueItem: { flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, marginBottom: 8, backgroundColor: "rgba(255,255,255,0.04)" },
  queueActive: { backgroundColor: "rgba(77,182,172,0.15)" },
  queueNum: { fontSize: 13, fontWeight: "700", color: "rgba(255,255,255,0.5)", width: 20 },
  queueText: { fontSize: 14, color: "#FFFFFF" },
});
