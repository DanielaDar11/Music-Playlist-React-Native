import {
  FontAwesome,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { useUser } from "../../../../context/UserContext";
import {
  getFavoriteAlbums,
  getFavoriteArtists,
  getFavoriteSongs,
} from "../../../../services/db";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, setUser } = useUser();

  const [stats, setStats] = useState({
    albums: 0,
    songs: 0,
    artists: 0,
  });

  useFocusEffect(
    useCallback(() => {
      if (!user) return;

      const favAlbums = getFavoriteAlbums(user.id);
      const favSongs = getFavoriteSongs(user.id);
      const favArtists = getFavoriteArtists(user.id);

      setStats({
        albums: favAlbums.length,
        songs: favSongs.length,
        artists: favArtists.length,
      });
    }, [user])
  );

  const handleLogout = () => {
    Alert.alert("Delogare", "Ești sigur că vrei să te deloghezi?", [
      { text: "Anulează", style: "cancel" },
      {
        text: "Delogare",
        style: "destructive",
        onPress: () => {
          setUser(0);
          router.replace("/");
        },
      },
    ]);
  };

  if (!user) {
    return (
      <LinearGradient colors={["#170144", "#000000"]} style={styles.container}>
        <Text style={styles.loading}>Nu ești logat</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#170144", "#000000"]} style={styles.container}>
      <View style={styles.header}>
        <FontAwesome name="user-circle" size={100} color="#cf98ff" />
        <Text style={styles.name}>{user.email}</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <MaterialIcons name="album" size={40} color="#cf98ff" />
            <Text style={styles.statNumber}>Albume: {stats.albums}</Text>
          </View>

          <Text style={styles.separator}>|</Text>

          <View style={styles.statBox}>
            <MaterialIcons name="music-note" size={40} color="#cf98ff" />
            <Text style={styles.statNumber}>Cântece: {stats.songs}</Text>
          </View>

          <Text style={styles.separator}>|</Text>

          <View style={styles.statBox}>
            <MaterialCommunityIcons
              name="account-music"
              size={40}
              color="#cf98ff"
            />
            <Text style={styles.statNumber}>Artiști: {stats.artists}</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        <Pressable
          style={styles.button}
          onPress={() =>
            router.push(`/applications/profile/favorites/${user.id}`)
          }
        >
          <MaterialIcons name="favorite" size={28} color="#fff" />
          <Text style={styles.buttonText}>Favorite</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() =>
            router.push(`/applications/profile/history/${user.id}`)
          }
        >
          <MaterialIcons name="history" size={28} color="#fff" />
          <Text style={styles.buttonText}>Istoric</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={handleLogout}>
          <MaterialIcons name="logout" size={28} color="#fff" />
          <Text style={styles.buttonText}>Delogare</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25 },
  header: { alignItems: "center", marginBottom: 40 },
  name: { marginTop: 12, fontSize: 24, fontWeight: "bold", color: "#fff" },
  loading: { color: "#fff", fontSize: 18, textAlign: "center", marginTop: 50 },

  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    gap: 20,
  },
  statBox: {
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginTop: 4,
  },
  separator: {
    color: "#d6b3ff",
    marginHorizontal: 6,
    fontWeight: "600",
    fontSize: 24,
  },

  buttonsContainer: { flex: 1, justifyContent: "flex-start", gap: 20 },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(207, 152, 255, 0.2)",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonText: {
    marginLeft: 16,
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
});
