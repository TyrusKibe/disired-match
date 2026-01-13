import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Dimensions,
  Image,
  Animated as RNAnimated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp, SlideInRight } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

// Hide header for full cinematic view
export const config = {
  headerShown: false,
};

export default function LoginScreen() {
  const router = useRouter();

  // Floating animation for profile photos
  const float1 = useRef(new RNAnimated.Value(0)).current;
  const float2 = useRef(new RNAnimated.Value(0)).current;
  const float3 = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    const floatLoop = (anim: RNAnimated.Value, delay = 0) => {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(anim, { toValue: -15, duration: 3000, useNativeDriver: true, delay }),
          RNAnimated.timing(anim, { toValue: 15, duration: 3000, useNativeDriver: true }),
        ])
      ).start();
    };
    floatLoop(float1, 0);
    floatLoop(float2, 1000);
    floatLoop(float3, 2000);
  }, []);

  const floatingPhotos = [
    { uri: "https://randomuser.me/api/portraits/women/68.jpg", anim: float1, style: { top: 50, left: 30 } },
    { uri: "https://randomuser.me/api/portraits/men/55.jpg", anim: float2, style: { top: 150, right: 50 } },
    { uri: "https://randomuser.me/api/portraits/women/12.jpg", anim: float3, style: { top: height / 2 - 50, left: width / 2 - 40 } },
  ];

  // Particles
  const particles = Array.from({ length: 25 }).map((_, i) => {
    const x = Math.random() * width;
    const y = Math.random() * height * 0.7;
    const size = Math.random() * 6 + 2;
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

      {/* Floating photos */}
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

      {/* Hero Image / Logo */}
      <Animated.Image
        entering={FadeInUp.delay(300).duration(1200)}
        source={{ uri: "https://images.unsplash.com/photo-1607746882042-944635dfe10e" }}
        style={styles.heroImage}
        resizeMode="cover"
      />

      {/* Text */}
      <View style={styles.textWrapper}>
        <Animated.Text entering={FadeInUp.delay(600).duration(1000)} style={styles.smallTitle}>
          DESIRED MATCH EXPERIENCE
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(800).duration(1000)} style={styles.title}>
          Desired Match
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(1000).duration(1000)} style={styles.titleAccent}>
          is the Time
        </Animated.Text>

        <Animated.Text entering={FadeInDown.delay(1200).duration(1000)} style={styles.subtitle}>
          Enter your world of intelligent, classy, and professional dating.{"\n"}
          Step in and meet your ideal match today.
        </Animated.Text>
      </View>

      {/* Buttons */}
      <Animated.View entering={SlideInRight.delay(1400).duration(800)} style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/profile-setup")} // Navigate to Profile Setup
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/profile-setup")}
        >
          <Text style={styles.secondaryButtonText}>Sign Up</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Optional social buttons */}
      <Animated.View entering={FadeInUp.delay(1600).duration(800)} style={styles.socialWrapper}>
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={{ uri: "https://img.icons8.com/color/48/000000/google-logo.png" }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={{ uri: "https://img.icons8.com/color/48/000000/facebook-new.png" }}
            style={styles.socialIcon}
          />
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
    width: width * 0.8,
    height: height * 0.45,
    borderRadius: 30,
    marginBottom: -40,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  textWrapper: { alignItems: "center", marginBottom: 40, paddingHorizontal: 30 },
  smallTitle: { fontSize: 14, color: "#b0c7d1", letterSpacing: 2, marginBottom: 6 },
  title: { fontSize: 48, fontWeight: "900", color: "#fff" },
  titleAccent: { fontSize: 48, fontWeight: "900", color: "#ff4d6d", marginBottom: 20 },
  subtitle: { fontSize: 16, color: "#d6e4ea", lineHeight: 24, textAlign: "center" },
  buttonWrapper: { width: width, alignItems: "center", paddingBottom: 40 },
  primaryButton: {
    backgroundColor: "#ff4d6d",
    paddingVertical: 18,
    paddingHorizontal: 100,
    borderRadius: 40,
    shadowColor: "#ff4d6d",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 18, letterSpacing: 1 },
  secondaryButton: {
    borderWidth: 2,
    borderColor: "#ff4d6d",
    paddingVertical: 16,
    paddingHorizontal: 90,
    borderRadius: 40,
    marginBottom: 30,
  },
  secondaryButtonText: { color: "#ff4d6d", fontWeight: "700", fontSize: 18, letterSpacing: 1 },
  socialWrapper: { flexDirection: "row", justifyContent: "space-between", width: 140 },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  socialIcon: { width: 28, height: 28 },
});
