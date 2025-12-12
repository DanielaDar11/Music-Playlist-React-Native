import Slider from "@react-native-community/slider";
import { StyleSheet, Text, View } from "react-native";

export default function ProgressBar({ position, duration, onSeek }) {
  const formatTime = (millis) => {
    if (!millis || isNaN(millis)) return "0:00";
    const minutes = Math.floor(millis / 60000);
    const seconds = Math.floor((millis % 60000) / 1000)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <View style={styles.container}>
      <Slider
        style={{ width: "100%", height: 40 }}
        value={position}
        minimumValue={0}
        maximumValue={duration}
        minimumTrackTintColor="#6a0dad"
        maximumTrackTintColor="#555"
        thumbTintColor="#fff"
        onSlidingComplete={onSeek}
      />
      <View style={styles.timeRow}>
        <Text style={styles.timeText}>{formatTime(position)}</Text>
        <Text style={styles.timeText}>{formatTime(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  timeText: { color: "#aaa", fontSize: 14 },
});
