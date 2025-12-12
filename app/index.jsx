// app/index.jsx
import { initDB } from "@/services/db";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";

import { Image, Pressable, StyleSheet, Text, View } from "react-native";
export default function HomeScreen() {
  const router = useRouter();
  useEffect(() => {
    initDB();
  }, []);

  return (
    <LinearGradient
      colors={["#bb73faff", "#310093ff"]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Image
          source={require("../assets/logo3.webp")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.titleContainer}>
          <FontAwesome
            name="music"
            size={30}
            color="#dfcbffff"
            style={styles.icon}
          />
          <Text style={styles.title}>Bine ai venit la Mega Music!</Text>
        </View>

        <Text style={styles.infoText}>
          Descoperă muzica ta preferată și ascultă oriunde! Înregistrează-te sau
          autentifică-te pentru a începe experiența Mega Music.
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && { opacity: 0.7, transform: [{ scale: 0.98 }] },
          ]}
          onPress={() => router.push("auth/register")}
        >
          <Text style={styles.buttonText}>Înregistrare</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.loginButton,
            pressed && { opacity: 0.7, transform: [{ scale: 0.98 }] },
          ]}
          onPress={() => router.push("auth/login")}
        >
          <Text style={styles.buttonText}>Autentificare</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 30,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: "#fff",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  icon: {
    marginRight: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  button: {
    width: "70%",
    paddingVertical: 15,
    backgroundColor: "#a100e0ff",
    borderRadius: 30,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  loginButton: {
    backgroundColor: "#100133ff",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  infoText: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 70,
    fontSize: 16,
    marginHorizontal: 10,
  },
});
