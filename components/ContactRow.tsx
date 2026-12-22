import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import type { Contact } from "@/data/contacts";

type ContactRowProps = {
  contact: Contact;
};

export function ContactRow({ contact }: ContactRowProps) {
  return (
    <View style={styles.row}>
      <Image
        source={`https://i.pravatar.cc/120?u=${contact.id}`}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.program}>{contact.program}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e2e6ea",
    backgroundColor: "#fff",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e9ecef",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c2833",
  },
  program: {
    fontSize: 13,
    color: "#666",
  },
  chevron: {
    fontSize: 22,
    color: "#b0b7be",
    paddingLeft: 4,
  },
});
