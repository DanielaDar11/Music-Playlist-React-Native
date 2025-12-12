import { Image, StyleSheet } from "react-native";

export default function AlbumCover({ cover }) {
  return <Image source={cover} style={styles.cover} />;
}

const styles = StyleSheet.create({
  cover: {
    marginTop: 10,
    width: 280,
    height: 280,
    borderRadius: 10,
    alignSelf: "center",
    marginBottom: 30,
  },
});
