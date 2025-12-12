import { Stack } from "expo-router";

export default function AlbumsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Albume",
          headerStyle: { backgroundColor: "#170144" },
          headerTintColor: "#fff",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Album Selectat",
          headerStyle: { backgroundColor: "#170144" },
          headerTintColor: "#fff",
        }}
      />{" "}
      <Stack.Screen
        name="song"
        options={{
          title: "",
          headerStyle: { backgroundColor: "#170144" },
          headerTintColor: "#fff",
        }}
      />
    </Stack>
  );
}
