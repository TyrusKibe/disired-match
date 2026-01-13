import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router"; // Navigation
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function ProfileSetup() {
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other" | null>(null);

  const handlePickPhoto = () => {
    Alert.alert("Photo picker coming soon!");
  };

  const handleSaveProfile = () => {
    if (!displayName || !age || !gender) {
      return Alert.alert("Please fill all required fields");
    }

    // ✅ Navigate to Swipe screen
    router.push("/swipe");
  };

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Build Your Profile</Text>

        {/* Profile Photo */}
        <TouchableOpacity style={styles.photoPicker} onPress={handlePickPhoto}>
          <Image
            source={{ uri: "https://randomuser.me/api/portraits/women/45.jpg" }}
            style={styles.photo}
          />
          <Text style={styles.photoText}>Tap to add photo</Text>
        </TouchableOpacity>

        {/* Display Name */}
        <TextInput
          placeholder="Display Name *"
          placeholderTextColor="#ccc"
          style={styles.input}
          value={displayName}
          onChangeText={setDisplayName}
        />

        {/* Age */}
        <TextInput
          placeholder="Age *"
          placeholderTextColor="#ccc"
          style={styles.input}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        {/* Gender */}
        <View style={styles.genderContainer}>
          {["Male", "Female", "Other"].map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.genderButton,
                gender === g && { backgroundColor: "#ff4d6d" },
              ]}
              onPress={() => setGender(g as "Male" | "Female" | "Other")}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === g && { color: "#fff", fontWeight: "700" },
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bio */}
        <TextInput
          placeholder="Bio (Optional)"
          placeholderTextColor="#ccc"
          style={[styles.input, { height: 100, textAlignVertical: "top" }]}
          value={bio}
          onChangeText={setBio}
          multiline
        />

        {/* Save & Continue */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleSaveProfile}>
          <Text style={styles.buttonText}>Save & Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: { alignItems: "center", paddingTop: 80, paddingBottom: 40 },
  title: { fontSize: 36, fontWeight: "900", color: "#fff", marginBottom: 40 },
  photoPicker: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: "#ff4d6d",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    overflow: "hidden",
  },
  photo: { width: "100%", height: "100%", borderRadius: 70, position: "absolute" },
  photoText: { color: "#fff", marginTop: 120, textAlign: "center" },
  input: {
    width: width * 0.8,
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 20,
    fontSize: 16,
  },
  genderContainer: { flexDirection: "row", justifyContent: "space-between", width: width * 0.8, marginBottom: 20 },
  genderButton: {
    flex: 1,
    backgroundColor: "#444",
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 25,
    alignItems: "center",
  },
  genderText: { color: "#fff", fontSize: 16 },
  primaryButton: {
    backgroundColor: "#ff4d6d",
    paddingVertical: 16,
    paddingHorizontal: 100,
    borderRadius: 40,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "700", textAlign: "center" },
});
