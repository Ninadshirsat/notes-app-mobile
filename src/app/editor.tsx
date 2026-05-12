import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { getNotes, setNotes } from "../store/notesStore";

export default function Editor() {
  const params = useLocalSearchParams();

  const id = params.id as string;
  const title = params.title as string;
  const content = params.content as string;
  const date = params.date as string;

  const router = useRouter();

  const [noteTitle, setNoteTitle] = useState(title ?? "");
  const [noteContent, setNoteContent] = useState(content ?? "");
  const [noteDate, setNoteDate] = useState(
    date ?? new Date().toLocaleDateString(),
  );

  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const theme = {
    background: isDark ? "#121212" : "#ffffff",
    text: isDark ? "#ffffff" : "#000000",
  };

  const handleSave = () => {
    const existingNotes = getNotes();

    const updatedNotes = existingNotes.map((note) =>
      note.id === String(id)
        ? {
            ...note,
            title: noteTitle,
            content: noteContent,
            date: noteDate,
          }
        : note,
    );

    setNotes(updatedNotes);

    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* 🔝 Header */}
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
        }}
        style={styles.header}
      >
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Back</Text>
        </Pressable>

        <Pressable style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.btnText}>Save</Text>
        </Pressable>
      </ImageBackground>

      {/* ✍️ Content */}
      <View style={styles.body}>
        <TextInput
          value={noteTitle}
          onChangeText={setNoteTitle}
          placeholder="Title"
          placeholderTextColor={isDark ? "#888" : "#aaa"}
          style={[styles.title, { color: theme.text }]}
        />

        <TextInput
          value={noteContent}
          onChangeText={setNoteContent}
          placeholder="Write your note..."
          style={[styles.content, { color: theme.text }]}
          multiline
        />
        <TextInput
          value={noteDate}
          onChangeText={setNoteDate}
          placeholder="Date"
          style={[styles.date, { color: theme.text }]}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    height: 150,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    padding: 16,
  },

  backBtn: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 8,
  },

  saveBtn: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 8,
  },

  btnText: {
    color: "white",
    fontWeight: "600",
  },

  body: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },

  content: {
    fontSize: 16,
    flex: 1,
    textAlignVertical: "top",
  },

  date: {
    fontSize: 14,
    marginTop: 10,
    color: "#888",
  },
});
