import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getNotes, setNotes } from "../store/notesStore";

export default function Index() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [notes, setLocalNotes] = useState([
    {
      id: "1",
      title: "Meeting Notes",
      content: "Discuss project timeline and deliverables...",
      date: "12 May",
    },
    {
      id: "2",
      title: "Shopping List",
      content: "Milk, Eggs, Bread, Coffee...",
      date: "11 May",
    },
    {
      id: "3",
      title: "Ideas",
      content: "Build a notes app using React Native...",
      date: "10 May",
    },
    {
      id: "4",
      title: "Project Plan",
      content: "Create a react tic tac toe game using react...",
      date: "14 May",
    },
    {
      id: "5",
      title: "Workout Routine",
      content: "Run 3 miles, do 20 push-ups...",
      date: "10 May",
    },
  ]);

  useEffect(() => {
    setNotes(notes);
  }, [notes]);

  const scheme = useColorScheme();
  const { width } = useWindowDimensions();

  const isDark = scheme === "dark";

  const theme = {
    background: isDark ? "#121212" : "#ffffff",
    card: isDark ? "#1e1e1e" : "#f2f2f2",
    text: isDark ? "#ffffff" : "#000000",
    subText: isDark ? "#aaaaaa" : "#555555",
    input: isDark ? "#2a2a2a" : "#eeeeee",
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    const updated = getNotes();
    if (updated.length) {
      setLocalNotes(updated);
    }
  });

  const renderItem = ({ item }: any) => (
    <Pressable
      style={StyleSheet.compose(styles.card, {
        backgroundColor: theme.card,
      })}
      onPress={() =>
        router.push({
          pathname: "/editor",
          params: {
            id: item.id,
            title: item.title,
            content: item.content,
            date: item.date,
          },
        })
      }
    >
      <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
      <Text
        style={[styles.content, { color: theme.subText }]}
        numberOfLines={2}
      >
        {item.content}
      </Text>
      <Text style={[styles.date, { color: theme.subText }]}>{item.date}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* 🔍 Search Bar */}
      <TextInput
        placeholder="Search notes..."
        value={search}
        onChangeText={setSearch}
        style={[
          styles.search,
          {
            backgroundColor: theme.input,
            color: theme.text,
            width: width > 600 ? "60%" : "90%", // responsive
            alignSelf: "center",
          },
        ]}
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,

    // Shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },

    // Shadow (Android)
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  content: {
    fontSize: 14,
    marginTop: 5,
    color: "#555",
  },

  date: {
    fontSize: 12,
    marginTop: 8,
    color: "#888",
  },

  search: {
    margin: 16,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#eee",
    fontSize: 16,
  },
});
