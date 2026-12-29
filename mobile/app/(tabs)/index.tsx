import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { SkiaAurora } from "../../components/SkiaAurora";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useState } from "react";

const devices = [
  { id: 1, name: "Pixel 8 Pro", kind: "Phone", status: "online", ip: "192.168.1.42", battery: 87 },
  { id: 2, name: "ThinkPad X1", kind: "Laptop", status: "online", ip: "192.168.1.10", battery: 64 },
  { id: 3, name: "Galaxy Tab S9", kind: "Tablet", status: "offline", ip: "192.168.1.77", battery: 42 },
];

export default function DevicesScreen() {
  const [paired, setPaired] = useState(2);
  return (
    <View style={styles.root}>
      <LinearGradient colors={["#006A6A", "#004D4D", "#0E1514"]} style={StyleSheet.absoluteFill} />
      <SkiaAurora />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(600)} style={styles.header}>
          <Text style={styles.title}>Shift</Text>
          <Text style={styles.subtitle}>Your devices, in sync</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.statRow}>
          <StatCard label="Paired" value={String(paired)} />
          <StatCard label="Online" value="2" />
          <StatCard label="Syncing" value="3" />
        </Animated.View>

        <Text style={styles.section}>Devices</Text>
        {devices.map((d, i) => (
          <Animated.View key={d.id} entering={FadeInUp.delay(200 + i * 80).duration(500)}>
            <Pressable
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              style={styles.card}
            >
              <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
              <View style={styles.cardRow}>
                <View style={[styles.dot, { backgroundColor: d.status === "online" ? "#4DB6AC" : "#6B7280" }]} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{d.name}</Text>
                  <Text style={styles.cardSub}>{d.kind} · {d.ip}</Text>
                </View>
                <View style={styles.battery}>
                  <Text style={styles.batteryText}>{d.battery}%</Text>
                </View>
              </View>
              <View style={styles.statusPill}>
                <Text style={styles.statusText}>{d.status}</Text>
              </View>
            </Pressable>
          </Animated.View>
        ))}

        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <Pressable style={styles.pairBtn} onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)}>
            <LinearGradient colors={["#4DB6AC", "#006A6A"]} style={styles.pairGrad}>
              <Text style={styles.pairText}>+ Pair new device</Text>
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCard}>
      <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0E1514" },
  scroll: { padding: 20, paddingTop: 60, paddingBottom: 120 },
  header: { marginBottom: 24 },
  title: { fontSize: 40, fontWeight: "800", color: "#FFFFFF", letterSpacing: -1 },
  subtitle: { fontSize: 15, color: "rgba(255,255,255,0.7)", marginTop: 4 },
  statRow: { flexDirection: "row", gap: 12, marginBottom: 28 },
  statCard: { flex: 1, borderRadius: 20, padding: 16, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.1)" },
  statValue: { fontSize: 28, fontWeight: "700", color: "#FFFFFF" },
  statLabel: { fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 },
  section: { fontSize: 13, fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 12 },
  card: { borderRadius: 24, padding: 18, marginBottom: 14, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  cardRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  cardTitle: { fontSize: 17, fontWeight: "600", color: "#FFFFFF" },
  cardSub: { fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 2 },
  battery: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: "rgba(77,182,172,0.2)" },
  batteryText: { fontSize: 12, fontWeight: "600", color: "#4DB6AC" },
  statusPill: { marginTop: 12, alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)" },
  statusText: { fontSize: 11, fontWeight: "600", color: "rgba(255,255,255,0.7)", textTransform: "capitalize" },
  pairBtn: { marginTop: 8, borderRadius: 20, overflow: "hidden" },
  pairGrad: { paddingVertical: 16, alignItems: "center", borderRadius: 20 },
  pairText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
