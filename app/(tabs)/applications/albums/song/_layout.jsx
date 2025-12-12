import { Stack } from "expo-router";

export default function SongLayout() {
  return (
    <Stack
      screenOptions={{
        title: "",
        headerShown: false,
      }}
    >
      <Stack.Screen name="[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
