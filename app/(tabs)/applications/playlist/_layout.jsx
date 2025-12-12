import { Stack } from "expo-router";

export default function PlaylistLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Music Playlist",
          headerShown: true,
          headerStyle: {
            backgroundColor: "#170144ff",
          },
          headerTintColor: "#fff",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "",
          headerShown: true,
          headerStyle: { backgroundColor: "#170144" },
          headerTintColor: "#fff",
        }}
      />
      <Stack.Screen
        name="artist"
        options={{
          title: "",
          headerShown: true,
          headerStyle: { backgroundColor: "#170144" },
          headerTintColor: "#fff",
        }}
      />{" "}
      <Stack.Screen
        name="al"
        options={{
          title: "Album Selectat",
          headerShown: true,
          headerStyle: { backgroundColor: "#170144" },
          headerTintColor: "#fff",
        }}
      />
    </Stack>
  );
}
