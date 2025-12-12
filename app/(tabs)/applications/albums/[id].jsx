import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useUser } from "../../../../context/UserContext";
import { ALBUMS } from "./../../../../data/albums";
import { ARTISTS } from "./../../../../data/artists";
import { SONGS } from "./../../../../data/songs";
import {
  addFavoriteAlbum,
  getFavoriteAlbums,
  removeFavoriteAlbum,
} from "./../../../../services/db";

export default function AlbumDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useUser();

  const album = ALBUMS.find((a) => a.id === id);
  if (!album)
    return <Text style={styles.notFound}>Albumul nu a fost găsit.</Text>;

  const artist = ARTISTS.find((a) => a.id === album.artistId);
  const songs = SONGS.filter((s) => s.albumId === id);

  const [isFavorite, setIsFavorite] = useState(false);

  // verificam daca albumul e la favorite
  useEffect(() => {
    if (!user) return;
    const favAlbums = getFavoriteAlbums(user.id);
    setIsFavorite(favAlbums.some((a) => a.albumId === album.id));
  }, [user, album.id]);

  const toggleFavorite = () => {
    if (!user) return;
    if (isFavorite) {
      removeFavoriteAlbum(user.id, album.id);
    } else {
      addFavoriteAlbum(user.id, album.id);
    }
    setIsFavorite(!isFavorite);
  };

  // Recomand random alte 4 albume
  const recommended = ALBUMS.filter((a) => a.id !== id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  const onPressAlbum = (album) =>
    router.push(`/applications/albums/${album.id}`);

  return (
    <LinearGradient colors={["#2c0050", "#0d001b"]} style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Image source={album.cover} style={styles.cover} />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginHorizontal: 20,
          }}
        >
          <View>
            <Text style={styles.albumTitle}>{album.title}</Text>
            <Text style={styles.artistName}>{artist?.name}</Text>
          </View>
          <Pressable onPress={toggleFavorite}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={30}
              color={isFavorite ? "red" : "#fff"}
            />
          </Pressable>
        </View>

        <Text style={styles.albumDescriere}>{album.description}</Text>

        <Text style={styles.sectionTitle}>Melodii din album</Text>
        {songs.map((song) => (
          <Pressable
            key={song.id}
            style={styles.songCard}
            onPress={() => router.push(`/applications/playlist/${song.id}`)}
          >
            <Image source={song.cover} style={styles.songCover} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
              <Text style={styles.songGenre}>Gen: {song.genre}</Text>
            </View>
            <Text style={styles.playIcon}>▶️</Text>
          </Pressable>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>
          Recomandate pentru tine
        </Text>
        <View style={styles.recommendedGrid}>
          {recommended.map((rec) => {
            const recArtist = ARTISTS.find((a) => a.id === rec.artistId);
            return (
              <Pressable
                key={rec.id}
                style={styles.recCard}
                onPress={() => onPressAlbum(rec)}
              >
                <Image source={rec.cover} style={styles.recCover} />
                <Text style={styles.recTitle} numberOfLines={1}>
                  {rec.title}
                </Text>
                <Text style={styles.recArtist} numberOfLines={1}>
                  {recArtist?.name}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginRight: 8,
  },

  container: { padding: 20 },
  notFound: { padding: 20, color: "#fff", fontSize: 18 },
  albumDescriere: {
    marginHorizontal: 15,
    fontSize: 18,
    color: "#aeaeaeff",
    marginBottom: 25,
  },
  cover: {
    width: "100%",
    height: 260,
    borderRadius: 20,
    marginBottom: 20,
  },
  albumTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    flex: 1,
  },
  artistName: {
    fontSize: 18,
    color: "#c9b8ff",
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    paddingBottom: 6,
  },
  songCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginBottom: 12,
    borderRadius: 14,
  },
  songCover: { width: 55, height: 55, borderRadius: 12, marginRight: 14 },
  songInfo: { flex: 1 },
  songTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
  songArtist: { fontSize: 14, color: "#d1c4ff" },
  songGenre: { fontSize: 12, color: "#9e8cca", marginTop: 2 },
  playIcon: { fontSize: 24, color: "#fff" },
  recommendedGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  recCard: {
    width: "47%",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 10,
    marginBottom: 20,
  },
  recCover: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    marginBottom: 10,
  },
  recTitle: { color: "#fff", fontSize: 16, fontWeight: "700" },
  recArtist: { color: "#c9b8ff", fontSize: 14, marginTop: 2 },
});
