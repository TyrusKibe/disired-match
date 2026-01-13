import React, { useRef, useState } from "react";
import {
    Animated,
    Dimensions,
    Easing,
    Image,
    PanResponder,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

// Sample users
const cards = [
  { id: 1, name: "Alice", age: 24, info: "Loves coffee ☕", photo: "https://randomuser.me/api/portraits/women/45.jpg" },
  { id: 2, name: "Bob", age: 27, info: "Enjoys hiking 🥾", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: 3, name: "Carol", age: 22, info: "Coder & gamer 🎮", photo: "https://randomuser.me/api/portraits/women/68.jpg" },
  { id: 4, name: "David", age: 30, info: "Travel lover ✈️", photo: "https://randomuser.me/api/portraits/men/85.jpg" },
];

export default function SwipeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matchVisible, setMatchVisible] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [subChoice, setSubChoice] = useState<string | null>(null);

  const position = useRef(new Animated.ValueXY()).current;
  const scaleNextCard = useRef(new Animated.Value(0.92)).current;
  const rotateCard = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ["-10deg", "0deg", "10deg"],
    extrapolate: "clamp",
  });

  const modalOpacity = useRef(new Animated.Value(0)).current;
  const subOpacity = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 120) swipeCard("right");
        else if (gesture.dx < -120) swipeCard("left");
        else resetCard();
      },
    })
  ).current;

  const swipeCard = (direction: "left" | "right") => {
    const x = direction === "right" ? width + 150 : -width - 150;
    Animated.timing(position, {
      toValue: { x, y: 0 },
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      if (direction === "right") triggerMatch();
      position.setValue({ x: 0, y: 0 });
      setCurrentIndex((prev) => prev + 1);
      scaleNextCard.setValue(0.92);
    });
  };

  const resetCard = () => {
    Animated.spring(position, { toValue: { x: 0, y: 0 }, friction: 6, useNativeDriver: true }).start();
  };

  const triggerMatch = () => {
    setMatchVisible(true);
    Animated.timing(modalOpacity, { toValue: 1, duration: 400, easing: Easing.out(Easing.ease), useNativeDriver: true }).start(() => {
      setTimeout(() => showSubscriptionScreen(), 1000);
    });
  };

  const showSubscriptionScreen = () => {
    setMatchVisible(false);
    setShowSubscription(true);
    Animated.timing(subOpacity, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  };

  const chooseSubscription = (choice: string) => {
    setSubChoice(choice);
    Animated.timing(subOpacity, { toValue: 0, duration: 400, useNativeDriver: true }).start(() => {
      setShowSubscription(false);
      alert(`Subscribed with ${choice} discount! 🎉`);
    });
  };

  const currentCard = cards[currentIndex];

  return (
    <View style={styles.container}>
      {/* Card stack */}
      {cards
        .map((card, i) => {
          if (i < currentIndex) return null;
          const isCurrent = i === currentIndex;
          return (
            <Animated.View
              key={card.id}
              {...(isCurrent ? panResponder.panHandlers : {})}
              style={[
                styles.card,
                {
                  transform: [
                    { translateX: isCurrent ? position.x : 0 },
                    { translateY: isCurrent ? position.y : 0 },
                    { rotate: isCurrent ? rotateCard : "0deg" },
                    { scale: !isCurrent ? scaleNextCard : 1 },
                  ],
                  zIndex: cards.length - i,
                },
              ]}
            >
              <Image source={{ uri: card.photo }} style={styles.photo} />
              <View style={styles.cardInfo}>
                <Text style={styles.name}>{card.name}, {card.age}</Text>
                <Text style={styles.info}>{card.info}</Text>
              </View>
            </Animated.View>
          );
        })
        .reverse()}

      {/* Swipe Buttons */}
      {currentCard && (
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={[styles.button, { backgroundColor: "#ff3366" }]} onPress={() => swipeCard("left")}>
            <Text style={styles.buttonText}>❌</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: "#33ff99" }]} onPress={() => swipeCard("right")}>
            <Text style={styles.buttonText}>❤️</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Match Popup */}
      {matchVisible && (
        <Animated.View style={[styles.matchModal, { opacity: modalOpacity }]}>
          <Text style={styles.matchText}>🎉 Match Found! 🎉</Text>
          <Text style={styles.matchSubText}>Start chatting or subscribe for perks!</Text>
        </Animated.View>
      )}

      {/* Subscription Screen */}
      {showSubscription && (
        <Animated.View style={[styles.subModal, { opacity: subOpacity }]}>
          <Text style={styles.subTitle}>Subscribe & Unlock Perks</Text>
          <Text style={styles.subText}>Choose your discount:</Text>
          <ScrollView contentContainerStyle={{ alignItems: "center", paddingVertical: 20 }}>
            {["50% OFF", "25% OFF", "10% OFF"].map((discount) => (
              <TouchableOpacity key={discount} style={styles.subButton} onPress={() => chooseSubscription(discount)}>
                <Text style={styles.subButtonText}>{discount}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>
      )}

      {!currentCard && <Text style={styles.endText}>No more profiles 😢</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", justifyContent: "center", alignItems: "center" },
  card: {
    position: "absolute",
    width: width - 80,
    height: height * 0.55,
    borderRadius: 20,
    backgroundColor: "#222",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 10,
    justifyContent: "flex-end",
  },
  photo: { width: "100%", height: "100%", position: "absolute" },
  cardInfo: { padding: 15, backgroundColor: "rgba(0,0,0,0.4)", borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  name: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  info: { color: "#ddd", fontSize: 16, marginTop: 5 },
  buttonsContainer: { position: "absolute", bottom: 50, flexDirection: "row", width: width, justifyContent: "space-evenly" },
  button: { width: 60, height: 60, borderRadius: 30, justifyContent: "center", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.3, shadowOffset: { width: 0, height: 5 }, shadowRadius: 10 },
  buttonText: { fontSize: 28 },
  matchModal: { position: "absolute", top: height / 3, backgroundColor: "#ff3366", padding: 25, borderRadius: 20, alignItems: "center" },
  matchText: { color: "#fff", fontSize: 28, fontWeight: "bold", textAlign: "center" },
  matchSubText: { color: "#fff", fontSize: 16, marginTop: 8, textAlign: "center" },
  subModal: { position: "absolute", top: height / 4, width: width - 60, backgroundColor: "#33ff99", borderRadius: 25, paddingVertical: 20, alignItems: "center" },
  subTitle: { fontSize: 24, fontWeight: "bold", color: "#111" },
  subText: { fontSize: 18, color: "#111", marginTop: 10 },
  subButton: { backgroundColor: "#111", paddingVertical: 12, paddingHorizontal: 60, borderRadius: 25, marginVertical: 10 },
  subButtonText: { color: "#33ff99", fontSize: 18, fontWeight: "bold" },
  endText: { color: "#fff", fontSize: 22 },
});
