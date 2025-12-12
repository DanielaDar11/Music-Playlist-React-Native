import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import AlbumsList from "../../../../../components/AlbumList";
import ArtistsList from "../../../../../components/ArtistsList"; // import
import SongList from "../../../../../components/SongList";
import { ALBUMS } from "../../../../../data/albums";
import { ARTISTS } from "../../../../../data/artists";
import { SONGS } from "../../../../../data/songs";
import {
  getFavoriteAlbums,
  getFavoriteArtists,
  getFavoriteSongs,
} from "../../../../../services/db";

export default function FavoritesScreen() {
  const { userId } = useLocalSearchParams();
  const router = useRouter();
  const [albums, setAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);

  // Preluam datele favorite
  useFocusEffect(
    useCallback(() => {
      try {
        // Albume fav
        const favAlbumsDb = getFavoriteAlbums(userId);
        const favAlbums = favAlbumsDb
          .map((fav) => ALBUMS.find((a) => a.id === fav.albumId))
          .filter(Boolean);
        setAlbums(favAlbums.reverse());

        // Cantece fav
        setSongs(getFavoriteSongs(userId));

        // Artisti fav
        const favArtistsDb = getFavoriteArtists(userId);
        const favArtists = favArtistsDb
          .map((fav) => {
            const artistData = ARTISTS.find((a) => a.id === fav.artistId);
            if (!artistData) return null;
            return {
              id: artistData.id,
              name: artistData.name,
              image: artistData.image,
              artistId: artistData.id,
            };
          })
          .filter(Boolean);
        setArtists(favArtists);
      } catch (error) {
        console.error("Error fetching favorites:", error);
      }
    }, [userId])
  );

  const handlePressAlbum = (album) =>
    router.push(`/applications/albums/${album.id}`);
  const handlePressSong = (songId) =>
    router.push(`/applications/playlist/${songId}`);
  const handlePressArtist = (artist) =>
    router.push(`/applications/playlist/artist/${artist.id}`);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#170144", padding: 20 }}>
      {albums.length > 0 && (
        <AlbumsList
          albums={albums}
          userId={userId}
          onPressAlbum={handlePressAlbum}
          title="Albume Favorite"
        />
      )}

      <Text style={styles.sectionTitle}>Cântece Favorite</Text>
      {songs.length === 0 ? (
        <Text style={styles.emptyText}>Nu ai cântece favorite.</Text>
      ) : (
        <ScrollView style={{ maxHeight: 300 }} scrollEnabled={true}>
          <SongList
            songs={songs
              .map((item) => SONGS.find((s) => s.id === item.songId))
              .reverse()}
            onPressSong={(song) => handlePressSong(song.id)}
          />
        </ScrollView>
      )}

      {artists.length > 0 && (
        <ArtistsList
          artists={artists}
          onPressArtist={handlePressArtist}
          title="Artiști Favoriți"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#cf98ff",
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: { color: "#fff", fontSize: 14, marginBottom: 10 },
  songText: { color: "#fff", fontSize: 16, marginBottom: 6 },
});
