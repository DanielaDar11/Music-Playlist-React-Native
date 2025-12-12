import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";
import AlbumsGrid from "../../../../components/AlbumsGrid";
import { ALBUMS } from "../../../../data/albums";
export default function Albums() {
  const router = useRouter();
  return (
    <LinearGradient colors={["#170144", "#000"]} style={styles.gradient}>
      <AlbumsGrid
        albums={ALBUMS}
        onPressAlbum={(album) =>
          router.push(`/applications/albums/${album.id}`)
        }
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingTop: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
});
