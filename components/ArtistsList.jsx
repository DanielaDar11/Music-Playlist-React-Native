import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SONGS } from "../data/songs";

export default function ArtistsList({
  artists,
  onPressArtist,
  title = "Artiști",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Ionicons name="person-circle-outline" size={45} color="#d6b3ff" />
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={artists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ArtistItem item={item} onPressArtist={onPressArtist} />
        )}
      />
    </View>
  );
}

function ArtistItem({ item, onPressArtist }) {
  const songsByArtist = SONGS.filter((s) => s.artistId === item.id);
  const songCount = songsByArtist.length;
  const genres = [...new Set(songsByArtist.map((s) => s.genre))].join(", ");

  return (
    <Pressable onPress={() => onPressArtist(item)} style={styles.artistItem}>
      <View style={styles.imageWrapper}>
        <Image source={item.image} style={styles.artistCover} />

        <View style={styles.badge}>
          <Ionicons name="musical-notes" size={14} color="#fff" />
        </View>
      </View>

      <Text style={styles.artistName} numberOfLines={1}>
        {item.name}
      </Text>
      <View></View>
      <Text style={styles.songCount}>{songCount} melodii</Text>
      {genres.length > 0 && <Text style={styles.genre}>{genres}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 20,
    marginRight: 10,
    marginLeft: 10,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  genre: {
    fontSize: "12",
    backgroundColor: "#cf7dffff",
    paddingHorizontal: "10",
    paddingVertical: 3,
    borderRadius: 50,
    marginTop: 3,
    fontWeight: "bold",
  },
  artistItem: {
    marginRight: 18,
    alignItems: "center",
    width: 110,
  },

  imageWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 3,
    backgroundColor: "rgba(255,255,255,0.12)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  artistCover: {
    width: "100%",
    height: "100%",
    borderRadius: 50,
  },

  badge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#8a2be2",
    padding: 6,
    borderRadius: 15,
  },

  artistName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 8,
    textAlign: "center",
  },

  songCount: {
    color: "#d6c7ff",
    fontSize: 14,
    marginTop: 2,
  },
});
