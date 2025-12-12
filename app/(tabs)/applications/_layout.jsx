import {
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        initialRouteName="playlist"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#cf98ffff",
          tabBarInactiveTintColor: "#d5d4d4",
          tabBarStyle: { backgroundColor: "#170144ff" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            href: null,
            headerShown: false,
          }}
        />
        {/* Playlist */}
        <Tabs.Screen
          name="playlist"
          options={{
            title: "Playlist",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="queue-music" color={color} size={34} />
            ),
          }}
        />
        {/* Albums */}
        <Tabs.Screen
          name="albums"
          options={{
            title: "Albume",
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="album" color={color} size={34} />
            ),
          }}
        />

        {/* Profile */}
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profil",
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="user" color={color} size={34} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
