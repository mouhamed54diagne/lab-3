import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>DAUST Messenger</Text>
      <Text style={styles.subtitle}>Open the Contacts tab to start chatting.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    gap: 8,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a5276",
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
  },
});
