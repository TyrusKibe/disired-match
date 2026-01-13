import { useRef, useState } from "react";
import {
    Animated,
    Dimensions,
    Easing,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

// Dummy data for cards
const cards = [
  { id: 1, name: "Alice", info: "Loves coffee ☕" },
  { id: 2, name: "Bob", info: "Enjoys hiking 🥾" },
  { id: 3, name: "Carol", info: "Coder & gamer 🎮" },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matchModalVisible, setMatchModalVisible] = useState(false);

  // Animated value for card swipe
  const translateX = useRef(new Animated.Value(0)).current;

  // Animated value for MatchModal fade
  const modalOpacity = useRef(new Animated.Value(0)).current;

  const currentCard = cards[currentIndex];

  const swipeCard = () => {
    Animated.timing(translateX, {
      toValue: width,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      translateX.setValue(0);
      if (currentIndex < cards.length - 1) setCurrentIndex(currentIndex + 1);
    });
  };

  const showMatch = () => {
    setMatchModalVisible(true);
    Animated.timing(modalOpacity, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const hideMatch = () => {
    Animated.timing(modalOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setMatchModalVisible(false));
  };

  return (
    <View style={styles.container}>
      {currentCard ? (
        <Animated.View
          style={[
            styles.card,
            { transform: [{ translateX }] },
          ]}
        >
          <Text style={styles.cardName}>{currentCard.name}</Text>
          <Text style={styles.cardInfo}>{currentCard.info}</Text>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.pass} onPress={swipeCard}>
              <Text style={styles.buttonText}>❌ Pass</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.like} onPress={showMatch}>
              <Text style={styles.buttonText}>❤️ Like</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      ) : (
        <Text style={styles.endText}>No more cards 😢</Text>
      )}

      {matchModalVisible && (
        <Animated.View style={[styles.modal, { opacity: modalOpacity }]}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>It's a Match! 🎉</Text>
            <Text style={styles.modalText}>
              You matched with {currentCard?.name}!
            </Text>
            <Text style={styles.modalText}>
              Icebreaker: "Hey {currentCard?.name}, want to chat?"
            </Text>
            <TouchableOpacity style={styles.closeButton} onPress={hideMatch}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: width - 40,
    height: height * 0.6,
    backgroundColor: "#222",
    borderRadius: 20,
    padding: 25,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
  },
  cardName: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
  },
  cardInfo: {
    color: "#ccc",
    fontSize: 20,
    marginTop: 10,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },
  pass: {
    backgroundColor: "#ff3366",
    padding: 14,
    borderRadius: 12,
    width: "45%",
    alignItems: "center",
  },
  like: {
    backgroundColor: "#33ff99",
    padding: 14,
    borderRadius: 12,
    width: "45%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18 },
  endText: { color: "#fff", fontSize: 22 },
  modal: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#333",
    padding: 30,
    borderRadius: 20,
    width: width - 60,
    alignItems: "center",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 28,
    marginBottom: 10,
    fontWeight: "bold",
  },
  modalText: { color: "#ccc", fontSize: 18, marginBottom: 10, textAlign: "center" },
  closeButton: {
    backgroundColor: "#ff3366",
    padding: 14,
    borderRadius: 12,
    marginTop: 15,
    width: "60%",
    alignItems: "center",
  },
});
