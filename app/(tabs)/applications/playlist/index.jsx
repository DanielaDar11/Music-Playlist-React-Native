import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";
import AlbumsList from "../../../../components/AlbumList";
import ArtistsList from "../../../../components/ArtistsList";
import CategoriesList from "../../../../components/CategoriesList";
import Recommendations from "../../../../components/Recommendations";
import SongsList from "../../../../components/SongList";
import { ALBUMS } from "../../../../data/albums";
import { ARTISTS } from "../../../../data/artists";
import { SONGS } from "../../../../data/songs";

const RECOMMENDED = [...SONGS].sort(() => Math.random() - 0.5).slice(0, 5);
const CATEGORIES = [...new Set(SONGS.map((s) => s.genre))];

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredSongs = SONGS.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.artist.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory
      ? s.genre === selectedCategory
      : true;
    return matchSearch && matchCategory;
  });
  const miniAlbums = [...ALBUMS].sort(() => Math.random() - 0.5).slice(0, 10);

  return (
    <LinearGradient
      colors={["#3a0070ff", "#0e001dff"]}
      start={[0, 0]}
      end={[1, 1]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20 }}
      >
        <View style={styles.searchWrapper}>
          <Ionicons
            name="search"
            size={20}
            color="#fff"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Caută melodii..."
            placeholderTextColor="#fff"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {search.length > 0 ? (
          <SongsList
            songs={filteredSongs}
            onPressSong={(song) =>
              router.push(`/applications/playlist/${song.id}`)
            }
          />
        ) : (
          <>
            <Recommendations data={RECOMMENDED} />

            <ArtistsList
              artists={ARTISTS}
              onPressArtist={(artist) =>
                router.push(`/applications/playlist/artist/${artist.id}`)
              }
            />

            <AlbumsList
              albums={miniAlbums}
              onPressAlbum={(album) =>
                router.push(`/applications/playlist/al/${album.id}`)
              }
              title="Albume recomandate"
            />

            <CategoriesList
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <SongsList
              songs={filteredSongs}
              onPressSong={(song) =>
                router.push(`/applications/playlist/${song.id}`)
              }
            />
          </>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
    padding: 0,
  },
});
