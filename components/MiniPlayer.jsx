import { Text, View } from "react-native";

export default function MiniPlayer() {
  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        width: "100%",
        padding: 15,
        backgroundColor: "#222",
      }}
    >
      <Text style={{ color: "white" }}>Acum redai ceva...</Text>
    </View>
  );
}
