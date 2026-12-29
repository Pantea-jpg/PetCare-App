
import { useEffect, useRef } from "react";
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

type Trail = {
  startX: number; 
  startY: number; 
  angle: number; 
  steps: number; 
  startDelay: number; 
  color: string;
  size: number;
};

const TRAILS: Trail[] = [
  { startX: -0.05, startY: 0.78, angle: -32, steps: 9, startDelay: 0, color: colors.lilacDeep, size: 26 },
  { startX: 1.02, startY: 0.12, angle: 148, steps: 8, startDelay: 2600, color: colors.lilac, size: 22 },
  { startX: 0.1, startY: -0.03, angle: 62, steps: 7, startDelay: 5200, color: colors.lilacSoft, size: 20 },
];

const STEP_LENGTH = 52;
const SIDE_OFFSET = 13; 
const STEP_DELAY = 380;
const FADE_IN = 260;
const HOLD = STEP_DELAY * 3;
const FADE_OUT = 900;
const PAUSE = 4200; 
const USE_NATIVE = Platform.OS !== "web"; 

export default function PawBackground() {
  const { width, height } = useWindowDimensions();

  return (
   
    <View style={styles.container} pointerEvents="none">
      {TRAILS.map((trail, index) => (
        <PawTrail key={index} trail={trail} width={width} height={height} />
      ))}
    </View>
  );
}

function PawTrail({ trail, width, height }: { trail: Trail; width: number; height: number }) {
 
  const values = useRef(
    Array.from({ length: trail.steps }, () => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    
    const cycle = trail.steps * STEP_DELAY + FADE_IN + HOLD + FADE_OUT + PAUSE;

    const animations = values.map((value, i) =>
      Animated.sequence([
        Animated.delay(trail.startDelay),
        Animated.loop(
          Animated.sequence([
            Animated.delay(i * STEP_DELAY),
            Animated.timing(value, {
              toValue: 1,
              duration: FADE_IN,
              easing: Easing.out(Easing.back(1.4)), 
              useNativeDriver: USE_NATIVE,
            }),
            Animated.delay(HOLD),
            Animated.timing(value, {
              toValue: 0,
              duration: FADE_OUT,
              easing: Easing.in(Easing.quad),
              useNativeDriver: USE_NATIVE,
            }),
            Animated.delay(cycle - i * STEP_DELAY - FADE_IN - HOLD - FADE_OUT),
          ]),
        ),
      ]),
    );

    const all = Animated.parallel(animations);
    all.start();
    return () => all.stop();
  }, [values, trail.startDelay, trail.steps]);

  const rad = (trail.angle * Math.PI) / 180;
  const x0 = trail.startX * width;
  const y0 = trail.startY * height;

  return (
    <>
      {values.map((value, i) => {
        const side = i % 2 === 0 ? -1 : 1; 
        const x = x0 + i * STEP_LENGTH * Math.cos(rad) + side * SIDE_OFFSET * -Math.sin(rad);
        const y = y0 + i * STEP_LENGTH * Math.sin(rad) + side * SIDE_OFFSET * Math.cos(rad);

        return (
          <Animated.View
            key={i}
            style={[
              styles.paw,
              {
                left: x,
                top: y,
                opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0, 0.85] }),
                transform: [
               
                  { rotate: `${trail.angle + 90}deg` },
                  { scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }) },
                ],
              },
            ]}
          >
            <Ionicons name="paw" size={trail.size} color={trail.color} />
          </Animated.View>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    overflow: "hidden", 
  },
  paw: {
    position: "absolute",
  },
});
