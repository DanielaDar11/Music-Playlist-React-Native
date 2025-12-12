import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

export default function Controls({
  playing,
  onPlayPause,
  onNext,
  onPrev,
  onForward10,
  onBack10,
}) {
  return (
    <View style={styles.controls}>
      <Pressable onPress={onPrev}>
        <Ionicons name="play-skip-back" size={32} color="#fff" />
      </Pressable>

      <Pressable onPress={onBack10}>
        <MaterialIcons name="replay-10" size={28} color="#fff" />
      </Pressable>

      <Pressable style={styles.playButton} onPress={onPlayPause}>
        <Ionicons name={playing ? "pause" : "play"} size={36} color="#fff" />
      </Pressable>

      <Pressable onPress={onForward10}>
        <MaterialIcons name="forward-10" size={28} color="#fff" />
      </Pressable>

      <Pressable onPress={onNext}>
        <Ionicons name="play-skip-forward" size={32} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 10,
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#6a0dad",
    justifyContent: "center",
    alignItems: "center",
  },
});
