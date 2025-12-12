import { MaterialIcons } from "@expo/vector-icons";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SONGS } from "../../../../../data/songs";
import { getHistory } from "../../../../../services/db";

export default function HistoryScreen() {
  const { userId } = useLocalSearchParams();
  const [history, setHistory] = useState([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      try {
        const userHistory = getHistory(userId); // preia istoricul din DB
        setHistory(userHistory);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    }, [userId])
  );

  const handlePlaySong = (songId) => {
    router.push(`/applications/playlist/${songId}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Istoricul tău</Text>
        <MaterialIcons name="history" size={28} color="#e3c2ffff" />
      </View>
      {history.length === 0 ? (
        <Text style={styles.emptyText}>Nu ai melodii ascultate recent.</Text>
      ) : (
        history.map((item) => {
          const song = SONGS.find((s) => s.id === item.songId);
          if (!song) return null;

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.songCard}
              onPress={() => handlePlaySong(song.id)}
            >
              <Image source={song.cover} style={styles.cover} />
              <View style={styles.info}>
                <Text style={styles.songTitle}>{song.title}</Text>
                <Text style={styles.songArtist}>{song.artist}</Text>
                <Text style={styles.songPlayedAt}>
                  {new Date(item.playedAt).toLocaleString()}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#170144", padding: 20 },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e3c2ffff",
    marginLeft: 8,
  },

  emptyText: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginTop: 50,
  },
  songCard: {
    flexDirection: "row",
    backgroundColor: "rgba(207,152,255,0.15)",
    borderRadius: 14,
    marginBottom: 14,
    padding: 10,
    alignItems: "center",
  },
  cover: { width: 60, height: 60, borderRadius: 12, marginRight: 12 },
  info: { flex: 1 },
  songTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
  songArtist: { fontSize: 14, color: "#d1c4ff", marginTop: 2 },
  songPlayedAt: { fontSize: 12, color: "#aaa", marginTop: 4 },
});
