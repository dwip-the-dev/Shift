import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

const files = [
  { name: "Photos", type: "folder", size: "—" },
  { name: "Music", type: "folder", size: "—" },
  { name: "Documents", type: "folder", size: "—" },
  { name: "vacation.jpg", type: "image", size: "4.2 MB" },
  { name: "podcast.mp3", type: "audio", size: "18 MB" },
  { name: "notes.pdf", type: "file", size: "320 KB" },
];

export default function FilesScreen() {
  return (
    <View style={styles.root}>
      <LinearGradient colors={["#1A2120", "#0E1514"]} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={styles.title}>Files</Text>
          <Text style={styles.subtitle}>Browse and transfer between devices</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.progressCard}>
          <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Transferring 3 of 5 files</Text>
            <Text style={styles.progressPct}>62%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: "62%" }]} />
          </View>
        </Animated.View>

        <View style={styles.breadcrumb}>
          <Text style={styles.breadText}>Shift</Text>
          <Text style={styles.breadSep}>›</Text>
          <Text style={styles.breadText}>Pixel 8 Pro</Text>
          <Text style={styles.breadSep}>›</Text>
          <Text style={styles.breadActive}>Storage</Text>
        </View>

        {files.map((f, i) => (
          <Animated.View key={f.name} entering={FadeInUp.delay(150 + i * 60).duration(400)}>
            <Pressable style={styles.row} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
              <View style={styles.icon}><Text style={styles.iconText}>{f.type === "folder" ? "📁" : f.type === "image" ? "🖼" : f.type === "audio" ? "🎵" : "📄"}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fileName}>{f.name}</Text>
                <Text style={styles.fileSize}>{f.size}</Text>
              </View>
            </Pressable>
          </Animated.View>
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
  progressCard: { borderRadius: 20, padding: 16, overflow: "hidden", marginBottom: 20, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  progressHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  progressLabel: { fontSize: 13, color: "rgba(255,255,255,0.7)" },
  progressPct: { fontSize: 13, fontWeight: "700", color: "#4DB6AC" },
  progressBar: { height: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.1)", overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#4DB6AC", borderRadius: 3 },
  breadcrumb: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 16 },
  breadText: { fontSize: 13, color: "rgba(255,255,255,0.5)" },
  breadSep: { fontSize: 13, color: "rgba(255,255,255,0.3)" },
  breadActive: { fontSize: 13, fontWeight: "600", color: "#FFFFFF" },
  row: { flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 18, marginBottom: 8, backgroundColor: "rgba(255,255,255,0.04)" },
  icon: { width: 40, height: 40, borderRadius: 12, backgroundColor: "rgba(77,182,172,0.15)", alignItems: "center", justifyContent: "center" },
  iconText: { fontSize: 18 },
  fileName: { fontSize: 15, fontWeight: "600", color: "#FFFFFF" },
  fileSize: { fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 },
});
