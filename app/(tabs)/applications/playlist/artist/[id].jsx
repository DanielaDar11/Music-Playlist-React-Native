import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native"; // sau expo-router compatibil
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AlbumsList from "../../../../../components/AlbumList";
import SongsList from "../../../../../components/SongList";
import { useUser } from "../../../../../context/UserContext";
import { ALBUMS } from "../../../../../data/albums";
import { ARTISTS } from "../../../../../data/artists";
import { SONGS } from "../../../../../data/songs";
import {
  addFavoriteArtist,
  getFavoriteArtists,
  removeFavoriteArtist,
} from "../../../../../services/db";
export default function ArtistPage({ userId }) {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const artist = ARTISTS.find((a) => a.id === id);
  const { user } = useUser();
  const [isFavorite, setIsFavorite] = useState(false);

  // verificam daca artistul este in favorite
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchFavorites = async () => {
        if (!user) return;
        const favArtists = await getFavoriteArtists(user.id);
        if (isActive) {
          setIsFavorite(favArtists.some((a) => a.artistId === id));
        }
      };

      fetchFavorites();

      return () => {
        isActive = false;
      };
    }, [id, user])
  );

  if (!artist)
    return <Text style={styles.notFound}>Artistul nu a fost găsit</Text>;

  const songsByArtist = SONGS.filter((s) => s.artist === artist.name);
  const albumsByArtist = ALBUMS.filter((a) => a.artistId === artist.id);
  const genres = [...new Set(songsByArtist.map((s) => s.genre))];
  const genreText = genres.join(", ");

  const toggleFavorite = async () => {
    if (!user) return;

    if (isFavorite) {
      await removeFavoriteArtist(user.id, artist.id);
    } else {
      await addFavoriteArtist(user.id, artist.id);
    }

    setIsFavorite(!isFavorite);
  };

  return (
    <LinearGradient
      colors={["#3a0070", "#0e001d"]}
      start={[0, 0]}
      end={[1, 1]}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image source={artist.image} style={styles.artistImage} />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Text style={styles.artistName}>{artist.name}</Text>
            <Pressable onPress={toggleFavorite}>
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={28}
                color={isFavorite ? "red" : "#fff"}
              />
            </Pressable>
          </View>

          <View style={styles.artistInfoCard}>
            <Text style={styles.artistGenre}>{genreText}:</Text>
            <Text style={styles.songCount}>{songsByArtist.length} melodii</Text>
          </View>
        </View>

        {/* Albume */}
        <AlbumsList
          albums={albumsByArtist}
          songs={songsByArtist}
          onPressAlbum={(album) =>
            router.push(`/applications/playlist/al/${album.id}`)
          }
          title="Albume"
        />

        {/* Melodii */}
        <View>
          <Text style={styles.Melodie}>Melodii</Text>
          <SongsList
            songs={songsByArtist}
            userId={userId}
            onPressSong={(song) =>
              router.push(`/applications/playlist/${song.id}`)
            }
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20 },
  header: { alignItems: "center", marginVertical: 20 },
  artistImage: { width: 150, height: 150, borderRadius: 75, marginBottom: 12 },
  artistName: { fontSize: 28, fontWeight: "700", color: "#fff" },
  artistInfoCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  Melodie: { fontSize: 28, fontWeight: "700", color: "#fff", marginBottom: 10 },
  artistGenre: { color: "#d6b3ff", fontSize: 16, fontWeight: "600" },
  songCount: { color: "#fff", fontSize: 16, fontWeight: "600" },
  notFound: { color: "#fff", textAlign: "center", marginTop: 50, fontSize: 16 },
});
