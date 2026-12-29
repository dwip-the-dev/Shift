import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

const notifs = [
  { id: 1, app: "Messages", title: "New message from Alex", body: "Hey, are we still on for tonight?", time: "2m ago", from: "Pixel 8 Pro" },
  { id: 2, app: "Gmail", title: "3 new emails", body: "You have unread messages in your inbox.", time: "12m ago", from: "Pixel 8 Pro" },
  { id: 3, app: "Calendar", title: "Meeting in 15 min", body: "Standup with engineering team", time: "1h ago", from: "ThinkPad X1" },
  { id: 4, app: "Slack", title: "Mention in #engineering", body: "@you review the PR please", time: "2h ago", from: "ThinkPad X1" },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.root}>
      <LinearGradient colors={["#1A2120", "#0E1514"]} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500)}>
          <Text style={styles.title}>Notifications</Text>
          <Text style={styles.subtitle}>Mirrored from your devices</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.toggleRow}>
          <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
          <Text style={styles.toggleLabel}>Mirror notifications</Text>
          <View style={styles.switchOn}><View style={styles.switchKnob} /></View>
        </Animated.View>

        {notifs.map((n, i) => (
          <Animated.View key={n.id} entering={FadeInUp.delay(150 + i * 70).duration(500)}>
            <Pressable style={styles.card} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
              <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
              <View style={styles.row}>
                <View style={styles.icon}><Text style={styles.iconText}>{n.app[0]}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{n.title}</Text>
                  <Text style={styles.cardBody}>{n.body}</Text>
                  <View style={styles.metaRow}>
                    <View style={styles.chip}><Text style={styles.chipText}>{n.from}</Text></View>
                    <Text style={styles.time}>{n.time}</Text>
                  </View>
                </View>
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
  toggleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16, borderRadius: 20, overflow: "hidden", marginBottom: 20, borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  toggleLabel: { fontSize: 15, fontWeight: "600", color: "#FFFFFF" },
  switchOn: { width: 44, height: 26, borderRadius: 13, backgroundColor: "#4DB6AC", justifyContent: "center", paddingHorizontal: 3 },
  switchKnob: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#FFFFFF", alignSelf: "flex-end" },
  card: { borderRadius: 22, padding: 16, marginBottom: 12, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.08)" },
  row: { flexDirection: "row", gap: 14 },
  icon: { width: 44, height: 44, borderRadius: 14, backgroundColor: "rgba(77,182,172,0.2)", alignItems: "center", justifyContent: "center" },
  iconText: { fontSize: 18, fontWeight: "700", color: "#4DB6AC" },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#FFFFFF" },
  cardBody: { fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 4 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10 },
  chip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)" },
  chipText: { fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: "600" },
  time: { fontSize: 11, color: "rgba(255,255,255,0.4)" },
});
