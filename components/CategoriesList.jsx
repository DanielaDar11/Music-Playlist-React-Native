import { LinearGradient } from "expo-linear-gradient";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CategoriesList({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {categories.map((cat) => {
        const isActive = selectedCategory === cat;
        return (
          <TouchableOpacity
            key={cat}
            onPress={() => onSelectCategory(isActive ? null : cat)}
            activeOpacity={0.8}
            style={styles.touchableWrapper}
          >
            {isActive ? (
              <LinearGradient
                colors={["#8a2be2", "#d6b3ff"]}
                start={[0, 0]}
                end={[1, 1]}
                style={styles.categoryButton}
              >
                <Text style={[styles.categoryText, styles.categoryTextActive]}>
                  {cat}
                </Text>
              </LinearGradient>
            ) : (
              <View style={styles.categoryButton}>
                <Text style={styles.categoryText}>{cat}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  touchableWrapper: {
    marginRight: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 6,
  },
  categoryButton: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 28,
    backgroundColor: "#4f4f4fff",
    justifyContent: "center",
    alignItems: "center",
  },
  categoryText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  categoryTextActive: {
    color: "#fff",
  },
});
