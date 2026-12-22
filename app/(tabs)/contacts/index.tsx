import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { ContactRow } from "@/components/ContactRow";
import { CONTACTS } from "@/data/contacts";

export default function ContactsScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.count}>{CONTACTS.length} contacts</Text>
        <Link href="/new-message" asChild>
          <Pressable hitSlop={8}>
            <Text style={styles.action}>New</Text>
          </Pressable>
        </Link>
      </View>

      <FlatList
        data={CONTACTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link
            href={{ pathname: "/contacts/[id]", params: { id: item.id } }}
            asChild
          >
            <Pressable>
              <ContactRow contact={item} />
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#d5dbdb",
    backgroundColor: "#f8f9fa",
  },
  count: {
    fontSize: 14,
    color: "#566573",
    fontWeight: "500",
  },
  action: {
    color: "#1a5276",
    fontWeight: "600",
    fontSize: 15,
  },
});
