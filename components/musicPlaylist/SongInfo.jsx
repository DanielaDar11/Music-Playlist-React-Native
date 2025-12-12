import { StyleSheet, Text, View } from "react-native";

export default function SongInfo({ title, artist, album }) {
  return (
    <View style={styles.songInfo}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.artist}>{artist}</Text>
      {album && <Text style={styles.album}>{album}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  songInfo: { alignItems: "center", marginBottom: 30 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  artist: { fontSize: 18, color: "#aaa", marginBottom: 5 },
  album: { fontSize: 14, color: "#666" },
});
