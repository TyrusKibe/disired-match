import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Dimensions, Image, Animated as RNAnimated, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeInDown, SlideInRight, BounceIn } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

export default function PremiumLandingAnimated() {
  const floatAnim1 = useRef(new RNAnimated.Value(0)).current;
  const floatAnim2 = useRef(new RNAnimated.Value(0)).current;
  const floatAnim3 = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    const loop = (anim: RNAnimated.Value, delay = 0) => {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(anim, { toValue: -15, duration: 2500, useNativeDriver: true, delay }),
          RNAnimated.timing(anim, { toValue: 15, duration: 2500, useNativeDriver: true }),
        ])
      ).start();
    };

    loop(floatAnim1, 0);
    loop(floatAnim2, 800);
    loop(floatAnim3, 1600);
  }, []);

  const floatingPhotos = [
    { uri: "https://randomuser.me/api/portraits/women/68.jpg", anim: floatAnim1, style: { top: 100, left: 30 } },
    { uri: "https://randomuser.me/api/portraits/men/55.jpg", anim: floatAnim2, style: { top: 150, left: width - 100 } },
    { uri: "https://randomuser.me/api/portraits/women/12.jpg", anim: floatAnim3, style: { top: height / 2 - 80, left: width / 2 - 50 } },
  ];

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      {/* Glow Layers */}
      <View style={styles.glowPink} />
      <View style={styles.glowBlue} />

      {/* Floating small photos */}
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
        entering={FadeInUp.delay(200).duration(1200)}
        source={{ uri: "https://images.unsplash.com/photo-1552058544-f2b08422138a" }}
        style={styles.heroImage}
        resizeMode="cover"
      />

      {/* Text Content */}
      <View style={styles.textWrapper}>
        <Animated.Text entering={FadeInUp.delay(500).duration(1000)} style={styles.smallTitle}>
          PREMIUM DATING EXPERIENCE
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(700).duration(1000)} style={styles.title}>
          Desired Match
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(900).duration(1000)} style={styles.titleAccent}>
          is the Time
        </Animated.Text>

        <Animated.Text entering={FadeInDown.delay(1100).duration(1000)} style={styles.subtitle}>
          Smart connections. Real intentions.{"\n"}
          Designed for people who know what they want.
        </Animated.Text>
      </View>

      {/* CTA */}
      <Animated.View entering={SlideInRight.delay(1400).duration(800)} style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Start Matching</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  glowPink: {
    position: "absolute",
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width,
    backgroundColor: "#ff4d6d",
    opacity: 0.15,
    top: -width / 2,
    left: -width / 4,
  },
  glowBlue: {
    position: "absolute",
    width: width * 1.1,
    height: width * 1.1,
    borderRadius: width,
    backgroundColor: "#33d9ff",
    opacity: 0.1,
    top: height / 3,
    right: -width / 3,
  },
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
    shadowOffset: { width: 0, height: 5 },
    elevation: 10,
  },
  heroImage: {
    width: width * 0.85,
    height: height * 0.5,
    borderRadius: 30,
    marginBottom: -50,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  textWrapper: {
    alignItems: "center",
    marginBottom: 40,
    paddingHorizontal: 30,
  },
  smallTitle: {
    fontSize: 12,
    color: "#b0c7d1",
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#ffffff",
  },
  titleAccent: {
    fontSize: 42,
    fontWeight: "800",
    color: "#ff4d6d",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: "#d6e4ea",
    lineHeight: 24,
    textAlign: "center",
  },
  buttonWrapper: {
    width: width,
    alignItems: "center",
    paddingBottom: 60,
  },
  button: {
    backgroundColor: "#ff4d6d",
    paddingVertical: 18,
    paddingHorizontal: 90,
    borderRadius: 40,
    shadowColor: "#ff4d6d",
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    letterSpacing: 1,
  },
});
