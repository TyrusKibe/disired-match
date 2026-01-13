import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Dimensions,
  Animated as RNAnimated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Animated, { FadeInDown, FadeInUp, SlideInRight } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

// This hides the Expo Router default header
export const config = {
  headerShown: false,
};

export default function IndexScreen() {
  const router = useRouter();

  // Floating animations for small photos
  const float1 = useRef(new RNAnimated.Value(0)).current;
  const float2 = useRef(new RNAnimated.Value(0)).current;
  const float3 = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    const floatLoop = (anim: RNAnimated.Value, delay = 0) => {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(anim, { toValue: -25, duration: 4000, useNativeDriver: true, delay }),
          RNAnimated.timing(anim, { toValue: 25, duration: 4000, useNativeDriver: true }),
        ])
      ).start();
    };

    floatLoop(float1, 0);
    floatLoop(float2, 1000);
    floatLoop(float3, 2000);
  }, []);

  // Small floating profile photos
  const floatingPhotos = [
    { uri: "https://randomuser.me/api/portraits/women/68.jpg", anim: float1, style: { top: 80, left: 30 } },
    { uri: "https://randomuser.me/api/portraits/men/55.jpg", anim: float2, style: { top: 150, right: 40 } },
    { uri: "https://randomuser.me/api/portraits/women/12.jpg", anim: float3, style: { top: height / 2 - 60, left: width / 2 - 40 } },
  ];

  // Floating particles for depth
  const particles = Array.from({ length: 20 }).map((_, i) => {
    const x = Math.random() * width;
    const y = Math.random() * height * 0.7;
    const size = Math.random() * 6 + 3;
    const opacity = Math.random() * 0.25 + 0.05;
    return <View key={i} style={{ position: "absolute", top: y, left: x, width: size, height: size, borderRadius: size / 2, backgroundColor: "#fff", opacity }} />;
  });

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      {/* Particles */}
      {particles}

      {/* Floating small profile photos */}
      {floatingPhotos.map((photo, idx) => (
        <RNAnimated.Image
          key={idx}
          source={{ uri: photo.uri }}
          style={[
            styles.floatingPhoto,
            photo.style,
            { transform: [{ translateY: photo.anim }] },
          ]}
        />
      ))}

      {/* Hero Image */}
      <Animated.Image
        entering={FadeInUp.delay(300).duration(1200)}
        source={{ uri: "https://images.unsplash.com/photo-1552058544-f2b08422138a" }}
        style={styles.heroImage}
        resizeMode="cover"
      />

      {/* Text content */}
      <View style={styles.textWrapper}>
        <Animated.Text entering={FadeInUp.delay(600).duration(1000)} style={styles.smallTitle}>
          PREMIUM DATING EXPERIENCE
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(800).duration(1000)} style={styles.title}>
          Desired Match
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(1000).duration(1000)} style={styles.titleAccent}>
          is the Time
        </Animated.Text>

        <Animated.Text entering={FadeInDown.delay(1200).duration(1000)} style={styles.subtitle}>
          Intelligent, professional, and classy dating.{"\n"}
          Designed for people who know what they want.
        </Animated.Text>
      </View>

      {/* Call-to-action */}
      <Animated.View entering={SlideInRight.delay(1400).duration(800)} style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/login")} // Go directly to Login screen
        >
          <Text style={styles.buttonText}>Start Matching</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "flex-end" },
  floatingPhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#fff",
    position: "absolute",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  heroImage: {
    width: width * 0.85,
    height: height * 0.5,
    borderRadius: 30,
    marginBottom: -50,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  textWrapper: { alignItems: "center", marginBottom: 50, paddingHorizontal: 30 },
  smallTitle: { fontSize: 14, color: "#b0c7d1", letterSpacing: 2, marginBottom: 6 },
  title: { fontSize: 48, fontWeight: "900", color: "#fff" },
  titleAccent: { fontSize: 48, fontWeight: "900", color: "#ff4d6d", marginBottom: 20 },
  subtitle: { fontSize: 16, color: "#d6e4ea", lineHeight: 24, textAlign: "center" },
  buttonWrapper: { width: width, alignItems: "center", paddingBottom: 60 },
  button: {
    backgroundColor: "#ff4d6d",
    paddingVertical: 18,
    paddingHorizontal: 100,
    borderRadius: 40,
    shadowColor: "#ff4d6d",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 18, letterSpacing: 1 },
});
