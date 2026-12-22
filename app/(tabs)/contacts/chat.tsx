import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Bubble } from "@/components/Bubble";
import { INITIAL_MESSAGES, type Message } from "@/data/contacts";

export default function Chat() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");

  function handleSend() {
    const trimmed = draft.trim();
    if (!trimmed) return;

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        text: trimmed,
        sent: true,
        time: `${hours}:${minutes}`,
      },
    ]);
    setDraft("");
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={10}
            style={styles.backButton}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Image
            source="https://i.pravatar.cc/120?u=c3"
            style={styles.avatar}
          />
          <View>
            <Text style={styles.headerName}>Fatou Ndiaye</Text>
            <Text style={styles.headerStatus}>En ligne</Text>
          </View>
        </View>

        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Bubble message={item} />}
          contentContainerStyle={styles.listContent}
        />

        <View style={styles.footer}>
          <TextInput
            style={styles.input}
            placeholder="Message…"
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <Pressable style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendLabel}>Send</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#d5dbdb",
    gap: 10,
  },
  backButton: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  backText: {
    fontSize: 30,
    lineHeight: 30,
    color: "#1a5276",
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#e9ecef",
  },
  headerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c2833",
  },
  headerStatus: {
    fontSize: 12,
    color: "#27ae60",
  },
  listContent: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#d5dbdb",
    gap: 8,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
  },
  sendButton: {
    backgroundColor: "#1a5276",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  sendLabel: {
    color: "#fff",
    fontWeight: "600",
  },
});
