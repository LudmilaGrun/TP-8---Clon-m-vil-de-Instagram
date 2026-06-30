import React from "react";
import { FlatList, Image, StyleSheet } from "react-native";

export default function ProfileGrid({
  posts,
}) {
  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      numColumns={3}
      renderItem={({ item }) => (
        <Image
          source={{ uri: item.url }}
          style={styles.image}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: "33.3%",
    aspectRatio: 1,
  },
});