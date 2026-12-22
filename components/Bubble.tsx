import { View, Text, StyleSheet } from "react-native";
import type { Message } from "@/data/contacts";

type BubbleProps = {
  message: Message;
};

export function Bubble({ message }: BubbleProps) {
  return (
    <View
      style={[
        styles.container,
        message.sent ? styles.sent : styles.received,
      ]}
    >
      <Text style={[styles.text, message.sent && styles.sentText]}>
        {message.text}
      </Text>
      <Text style={[styles.time, message.sent && styles.sentTime]}>
        {message.time}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: "78%",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginVertical: 4,
    gap: 4,
  },
  sent: {
    alignSelf: "flex-end",
    backgroundColor: "#1a5276",
    borderBottomRightRadius: 4,
  },
  received: {
    alignSelf: "flex-start",
    backgroundColor: "#eef2f5",
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
    color: "#1c2833",
  },
  sentText: {
    color: "#fff",
  },
  time: {
    fontSize: 11,
    color: "#6c7a89",
    alignSelf: "flex-end",
  },
  sentTime: {
    color: "#d4e6f1",
  },
});
