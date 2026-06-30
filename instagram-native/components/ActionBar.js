import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ActionBar() {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setLiked(!liked)}>
        <Text style={styles.icon}>
          {liked ? "❤️" : "🤍"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.icon}>💬</Text>

      <Text style={styles.icon}>📤</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 10,
  },

  icon: {
    fontSize: 24,
    marginRight: 15,
  },
});