import { Stack } from "expo-router";

export default function AlLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="[id]" options={{ title: "Album" }} />
    </Stack>
  );
}
