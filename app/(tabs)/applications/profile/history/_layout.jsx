import { Stack } from "expo-router";

export default function HistoryLayout() {
  return (
    <Stack
      screenOptions={{
        title: "",
        headerShown: false,
      }}
    >
      <Stack.Screen name="[userid]" options={{ headerShown: false }} />
    </Stack>
  );
}
