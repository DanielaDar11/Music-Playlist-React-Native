import { Link } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SongCard({ song }) {
  return (
    <Link href={`/playlist/${song.id}`} asChild>
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: song.cover }} style={styles.image} />

        <View style={styles.textContainer}>
          <Text style={styles.title}>{song.title}</Text>
          <Text style={styles.artist}>{song.artist}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  textContainer: { justifyContent: "center" },
  image: { width: 70, height: 70, borderRadius: 10, marginRight: 12 },
  title: { fontSize: 18, fontWeight: "700", color: "#222" },
  artist: { fontSize: 14, color: "#777" },
});
