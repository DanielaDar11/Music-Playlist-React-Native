import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

export default function PlayerHeader({ isLiked, onToggleLike }) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onToggleLike}>
        <Ionicons
          name={isLiked ? "heart" : "heart-outline"}
          size={28}
          color={isLiked ? "#ff2e63" : "#fff"}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 10,
    marginTop: 20,
  },
});
