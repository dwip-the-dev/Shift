import React from "react";
import { StyleSheet, View } from "react-native";
import {
  Canvas,
  Circle,
  LinearGradient as SkiaGradient,
  vec,
} from "@shopify/react-native-skia";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from "react-native-reanimated";
import { useEffect } from "react";

export function SkiaAurora() {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withRepeat(withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Canvas style={StyleSheet.absoluteFill}>
        <Circle cx={60} cy={120} r={180}>
          <SkiaGradient start={vec(0, 0)} end={vec(200, 200)} colors={["#4DB6AC", "rgba(0,0,0,0)"]} />
        </Circle>
        <Circle cx={300} cy={400} r={220}>
          <SkiaGradient start={vec(0, 0)} end={vec(200, 200)} colors={["#006A6A", "rgba(0,0,0,0)"]} />
        </Circle>
        <Circle cx={180} cy={600} r={160}>
          <SkiaGradient start={vec(0, 0)} end={vec(200, 200)} colors={["#4A5F7F", "rgba(0,0,0,0)"]} />
        </Circle>
      </Canvas>
    </View>
  );
}
