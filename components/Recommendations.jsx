import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Recommendations({ data }) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="flame" size={24} color="#FF6B6B" />
          <Text style={styles.sectionTitle}>Trending acum</Text>
        </View>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Pressable
            style={styles.recommendationItem}
            onPress={() => router.push(`/applications/playlist/${item.id}`)}
          >
            <View style={styles.coverContainer}>
              <Image source={item.cover} style={styles.recommendationCover} />

              <View style={styles.trendingBadge}>
                <Ionicons name="trending-up" size={14} color="#fff" />
                <Text style={styles.trendingText}>#{index + 1}</Text>
              </View>
            </View>

            <View style={styles.infoContainer}>
              <View style={styles.textContainer}>
                <Text style={styles.recommendationTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.recommendationArtist} numberOfLines={1}>
                  {item.artist}
                </Text>
              </View>

              <View style={styles.quickPlayButton}>
                <Ionicons name="play-circle" size={32} color="#8B5CF6" />
              </View>
            </View>

            <View style={styles.genreTag}>
              <Text style={styles.genreText}>{item.genre || "Pop"}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
    paddingHorizontal: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: 0.5,
  },

  recommendationItem: {
    width: 180,
    marginRight: 16,
    backgroundColor: "rgba(145, 144, 165, 0.28)",
    borderRadius: 16,
    padding: 12,
  },
  coverContainer: {
    position: "relative",
    marginBottom: 12,
  },
  recommendationCover: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    backgroundColor: "#1E1B2E",
  },
  trendingBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    flexDirection: "row",
    backgroundColor: "rgba(255, 107, 107, 0.9)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 4,
  },
  trendingText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  textContainer: {
    flex: 1,
    marginRight: 8,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  recommendationArtist: {
    fontSize: 14,
    color: "#aaa",
  },
  quickPlayButton: {
    padding: 4,
  },
  genreTag: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0, 0, 0, 0.44)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  genreText: {
    color: "#e8deffff",
    fontSize: 14,
    fontWeight: "bold",
  },
});
