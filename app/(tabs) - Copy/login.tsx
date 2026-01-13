import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { Dimensions, Image, Animated as RNAnimated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown, FadeInUp, SlideInRight } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

export default function LoginScreen() {
  // Floating animation for decorative images/icons
  const floatAnim1 = useRef(new RNAnimated.Value(0)).current;
  const floatAnim2 = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    const loop = (anim: RNAnimated.Value, delay = 0) => {
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(anim, { toValue: -10, duration: 3000, useNativeDriver: true, delay }),
          RNAnimated.timing(anim, { toValue: 10, duration: 3000, useNativeDriver: true }),
        ])
      ).start();
    };
    loop(floatAnim1, 0);
    loop(floatAnim2, 1500);
  }, []);

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      {/* Animated floating decorative icons */}
      <RNAnimated.Image
        source={{ uri: "https://randomuser.me/api/portraits/women/68.jpg" }}
        style={[styles.floatingPhoto, { top: 80, left: 40, transform: [{ translateY: floatAnim1 }] }]}
      />
      <RNAnimated.Image
        source={{ uri: "https://randomuser.me/api/portraits/men/55.jpg" }}
        style={[styles.floatingPhoto, { top: 150, right: 50, transform: [{ translateY: floatAnim2 }] }]}
      />

      {/* Title */}
      <View style={styles.textWrapper}>
        <Animated.Text entering={FadeInUp.delay(500).duration(1000)} style={styles.title}>
          Welcome to AFLEX
        </Animated.Text>

        <Animated.Text entering={FadeInUp.delay(900).duration(1000)} style={styles.subtitle}>
          Connect with people intentionally. {"\n"}
          Smart, classy, professional dating experience.
        </Animated.Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonWrapper}>
        <Animated.View entering={SlideInRight.delay(1200).duration(800)}>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={SlideInRight.delay(1400).duration(800)}>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Optional Social Logins */}
        <Animated.View entering={FadeInDown.delay(1700).duration(800)} style={styles.socialWrapper}>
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
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  floatingPhoto: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#fff",
    position: "absolute",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  textWrapper: {
    alignItems: "center",
    marginBottom: 50,
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 42,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 10,
    textAlign: "center",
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
    paddingBottom: 80,
  },
  primaryButton: {
    backgroundColor: "#ff4d6d",
    paddingVertical: 18,
    paddingHorizontal: 100,
    borderRadius: 40,
    marginBottom: 20,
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
  secondaryButton: {
    borderWidth: 2,
    borderColor: "#ff4d6d",
    paddingVertical: 16,
    paddingHorizontal: 90,
    borderRadius: 40,
    marginBottom: 30,
  },
  secondaryButtonText: {
    color: "#ff4d6d",
    fontWeight: "700",
    fontSize: 18,
    letterSpacing: 1,
  },
  socialWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 140,
  },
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
  socialIcon: {
    width: 28,
    height: 28,
  },
});
