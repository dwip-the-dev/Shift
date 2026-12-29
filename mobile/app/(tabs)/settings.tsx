import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, { FadeInDown } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useState } from "react";

export default function SettingsScreen() {
  const [startOnBoot, setStartOnBoot] = useState(true);
  const [tray, setTray] = useState(true);
  const [mirror, setMirror] = useState(true);
  const [reply, setReply] = useState(true);

  return (
    <View style={styles.root}>
      <LinearGradient colors={["#1A2120", "#0E1514"]} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Configure Shift</Text>
        </Animated.View>

        <Section title="General">
          <Toggle label="Start on boot" value={startOnBoot} onChange={setStartOnBoot} />
          <Toggle label="Show in system tray" value={tray} onChange={setTray} />
          <Toggle label="Auto-pair trusted devices" value={false} onChange={() => {}} />
        </Section>

        <Section title="Notifications">
          <Toggle label="Mirror notifications" value={mirror} onChange={setMirror} />
          <Toggle label="Reply from desktop" value={reply} onChange={setReply} />
          <Toggle label="Mute while gaming" value={false} onChange={() => {}} />
        </Section>

        <Section title="Security">
          <View style={styles.securityRow}>
            <Text style={styles.securityIcon}>🔒</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.securityTitle}>End-to-end encryption</Text>
              <Text style={styles.securitySub}>Noise protocol + TLS</Text>
            </View>
            <View style={styles.enabledPill}><Text style={styles.enabledText}>Enabled</Text></View>
          </View>
        </Section>

        <Pressable style={styles.dangerBtn} onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)}>
          <Text style={styles.dangerText}>Unpair all devices</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>
        <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
        {children}
      </View>
    </View>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable style={styles.toggleRow} onPress={() => { onChange(!value); Haptics.selectionAsync(); }}>
      <Text style={styles.toggleLabel}>{label}</Text>
      <View style={[styles.switch, value && styles.switchOn]}>
        <View style={[styles.knob, value && styles.knobOn]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0E1514" },
  scroll: { padding: 20, paddingTop: 60, paddingBottom: 120 },
  title: { fontSize: 34, fontWeight: "800", color: "#FFFFFF", letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: "rgba(255,255,255,0.6)", marginTop: 4, marginBottom: 20 },
  sectionTitle: { fontSize: 13, fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 10 },
  sectionCard: { borderRadius: 22, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  toggleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.06)" },
  toggleLabel: { fontSize: 15, color: "#FFFFFF", fontWeight: "500" },
  switch: { width: 44, height: 26, borderRadius: 13, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", paddingHorizontal: 3 },
  switchOn: { backgroundColor: "#4DB6AC" },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#FFFFFF", alignSelf: "flex-start" },
  knobOn: { alignSelf: "flex-end" },
  securityRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  securityIcon: { fontSize: 22 },
  securityTitle: { fontSize: 15, fontWeight: "600", color: "#FFFFFF" },
  securitySub: { fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 },
  enabledPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: "rgba(77,182,172,0.2)" },
  enabledText: { fontSize: 11, fontWeight: "600", color: "#4DB6AC" },
  dangerBtn: { marginTop: 8, paddingVertical: 16, borderRadius: 20, backgroundColor: "rgba(186,26,26,0.15)", alignItems: "center", borderWidth: 1, borderColor: "rgba(186,26,26,0.3)" },
  dangerText: { color: "#FFB4AB", fontSize: 15, fontWeight: "600" },
});
