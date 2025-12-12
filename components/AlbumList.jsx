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
import { SONGS } from "../data/songs";
import {
  addFavoriteAlbum,
  getFavoriteAlbums,
  removeFavoriteAlbum,
} from "../services/db";

export default function AlbumsList({ albums, onPressAlbum, title = "Albume" }) {
  const { user } = useUser();
  const [favorites, setFavorites] = useState({});

  // preiau albumele favorite
  useFocusEffect(
    useCallback(() => {
      if (!user) return;
      const favAlbums = getFavoriteAlbums(user.id);
      const favObj = {};
      favAlbums.forEach((a) => {
        favObj[a.albumId] = true;
      });
      setFavorites(favObj);
    }, [user])
  );

  // adauga/sterge album din favorite
  const toggleFavorite = (albumId) => {
    const isFav = favorites[albumId];

    if (isFav) {
      removeFavoriteAlbum(user.id, albumId);
      setFavorites((prev) => ({ ...prev, [albumId]: false }));
    } else {
      addFavoriteAlbum(user.id, albumId);
      setFavorites((prev) => ({ ...prev, [albumId]: true }));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Ionicons
          name="musical-notes"
          size={24}
          color="#d6b3ff"
          style={{ marginLeft: 8 }}
        />
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={albums}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const songCount = SONGS.filter((s) => s.albumId === item.id).length;
          const isLiked = favorites[item.id] || false;

          return (
            <Pressable
              style={({ pressed }) => [
                styles.albumItem,
                pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] },
              ]}
              onPress={() => onPressAlbum(item)}
            >
              <Image source={item.cover} style={styles.albumCover} />

              {/*Inima */}
              <Pressable
                style={styles.favoriteIconWrapper}
                onPress={() => toggleFavorite(item.id)}
              >
                <Ionicons
                  name={isLiked ? "heart" : "heart-outline"}
                  size={20}
                  color={isLiked ? "red" : "#fff"}
                />
              </Pressable>

              <View style={styles.infoCard}>
                <Text style={styles.albumTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.albumArtist} numberOfLines={1}>
                  {item.artist}
                </Text>

                <View style={styles.detailsRow}>
                  {item.genre && (
                    <View style={styles.genreWrapper}>
                      <Text style={styles.genre}>{item.genre}</Text>
                    </View>
                  )}
                  {item.year && <Text style={styles.year}>{item.year}</Text>}
                  <Text style={styles.songCount}>{songCount} melodii</Text>
                </View>
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 30 },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 15,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 1,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  albumItem: {
    marginRight: 18,
    width: 160,
    borderRadius: 16,
    backgroundColor: "#6a1b9aff",
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    overflow: "hidden",
  },
  albumCover: { width: "100%", height: 170 },
  favoriteIconWrapper: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 4,
    borderRadius: 16,
  },
  infoCard: {
    padding: 8,
    width: "100%",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  albumTitle: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 2,
  },
  albumArtist: {
    color: "#d6b3ff",
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 6,
  },
  detailsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    flexWrap: "wrap",
  },
  genreWrapper: {
    backgroundColor: "#cf7dffff",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 50,
    marginRight: 5,
    marginBottom: 3,
  },
  genre: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  year: {
    fontSize: 12,
    fontWeight: "600",
    color: "#d6c7ff",
    marginRight: 5,
    marginBottom: 3,
  },
  songCount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 3,
  },
});
