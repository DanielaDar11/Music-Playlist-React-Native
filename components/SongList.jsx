import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useUser } from "../context/UserContext";
import {
  addFavoriteSong,
  getFavoriteSongs,
  removeFavoriteSong,
} from "../services/db";

export default function SongsList({ songs, onPressSong }) {
  const [favorites, setFavorites] = useState([]);
  const { user } = useUser();

  // cantecele favorite preia din db
  useFocusEffect(
    useCallback(() => {
      if (!user) return;
      const favs = getFavoriteSongs(user.id).map((f) => f.songId);
      setFavorites(favs);
    }, [user])
  );

  const toggleFavorite = (songId) => {
    const isFav = favorites.includes(songId);

    if (isFav) {
      removeFavoriteSong(user.id, songId);
      setFavorites(favorites.filter((id) => id !== songId));
    } else {
      addFavoriteSong(user.id, songId);
      setFavorites([...favorites, songId]);
    }
  };

  return (
    <FlatList
      data={songs}
      keyExtractor={(item) => item.id}
      scrollEnabled={false}
      renderItem={({ item }) => {
        const isFavorite = favorites.includes(item.id);
        return (
          <View style={styles.songCard}>
            <Image source={item.cover} style={styles.cover} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.artist}>{item.artist}</Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={styles.playButton}
                onPress={() => onPressSong(item)}
              >
                <Ionicons name="play" size={24} color="#fff" />
              </Pressable>

              <Pressable
                onPress={() => toggleFavorite(item.id)}
                style={{ marginLeft: 12 }}
              >
                <Ionicons
                  name={isFavorite ? "heart" : "heart-outline"}
                  size={28}
                  color={isFavorite ? "#ff4d6d" : "#fff"}
                />
              </Pressable>
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  songCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2a1a3d",
    padding: 12,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  cover: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  title: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  artist: {
    color: "#d6b3ff",
    fontSize: 14,
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  playButton: {
    backgroundColor: "#8a2be2",
    padding: 8,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});
