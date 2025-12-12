import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Dimensions,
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

const screenWidth = Dimensions.get("window").width;
const CARD_WIDTH = (screenWidth - 48) / 2;

const GRADIENTS = [
  ["#7d2cff", "#3c0c70"],
  ["#f4aca5ff", "#b71c1c"],
  ["#6edbafff", "#15591cff"],
  ["#43cea2", "#185a9d"],
  ["#763f00fe", "#a27202ff"],
];

export default function AlbumsGrid({ albums, title = "Albume" }) {
  const router = useRouter();
  const { user } = useUser();

  // favorite local state: albumId => true/false
  const [favorites, setFavorites] = useState({});

  // 🔥 Preluare favorite din DB la focus
  useFocusEffect(
    useCallback(() => {
      if (!user?.id) return;

      const favAlbums = getFavoriteAlbums(user.id).map((a) => a.albumId);
      const favObj = {};
      favAlbums.forEach((id) => (favObj[id] = true));
      setFavorites(favObj);
    }, [user?.id])
  );

  const toggleFavorite = (albumId) => {
    const isFav = favorites[albumId] || false;

    if (isFav) {
      removeFavoriteAlbum(user.id, albumId);
    } else {
      addFavoriteAlbum(user.id, albumId);
    }

    setFavorites((prev) => ({ ...prev, [albumId]: !isFav }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.albumCount}>{albums.length}</Text>
      </View>

      <FlatList
        data={albums}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const songCount = SONGS.filter((s) => s.albumId === item.id).length;
          const gradientColors = GRADIENTS[index % GRADIENTS.length];
          const isFavorite = favorites[item.id] || false;

          return (
            <Pressable
              style={({ pressed }) => [
                styles.cardWrapper,
                pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] },
              ]}
              onPress={() => router.push(`/applications/albums/${item.id}`)}
            >
              <LinearGradient
                colors={gradientColors}
                start={[0, 0]}
                end={[1, 1]}
                style={styles.card}
              >
                <Image source={item.cover} style={styles.cover} />

                {/* Icon favorite */}
                <Pressable
                  style={styles.favoriteIconWrapper}
                  onPress={(e) => {
                    e.stopPropagation();
                    toggleFavorite(item.id);
                  }}
                >
                  <Ionicons
                    name={isFavorite ? "heart" : "heart-outline"}
                    size={22}
                    color={isFavorite ? "red" : "#fff"}
                  />
                </Pressable>

                <View style={styles.info}>
                  <Text style={styles.albumTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  {item.artist && (
                    <Text style={styles.artist} numberOfLines={1}>
                      {item.artist}
                    </Text>
                  )}
                  {item.year && <Text style={styles.year}>{item.year}</Text>}
                  <Text style={styles.songCount}>{songCount} melodii</Text>
                </View>
              </LinearGradient>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: 10, paddingHorizontal: 18 },
  title: { fontSize: 26, fontWeight: "900", color: "#fff", letterSpacing: 0.5 },
  row: { justifyContent: "space-between", marginBottom: 22 },
  cardWrapper: { width: CARD_WIDTH, borderRadius: 20, elevation: 10 },
  card: {
    borderRadius: 20,
    paddingBottom: 14,
    overflow: "hidden",
    position: "relative",
  },
  cover: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  albumCount: { fontSize: 21, fontWeight: "800", color: "#fff" },
  info: { paddingTop: 12, paddingHorizontal: 10, alignItems: "center" },
  albumTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 4,
  },
  artist: {
    color: "#e2c9ff",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 2,
  },
  year: {
    color: "#ffd580",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
  },
  songCount: { marginTop: 4, fontSize: 13, color: "#fff", opacity: 0.85 },
  favoriteIconWrapper: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 20,
  },
});
