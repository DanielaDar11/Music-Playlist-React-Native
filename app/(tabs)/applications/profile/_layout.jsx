import { Stack } from "expo-router";

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#170144" },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Profil",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="favorites"
        options={{
          title: "Favorite",
          headerShown: true,
        }}
      />{" "}
      <Stack.Screen
        name="history"
        options={{
          title: "Istoric",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
