import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Notes" }} />
      <Stack.Screen name="editor" options={{ title: "Edit Note" }} />
    </Stack>
  );
}
