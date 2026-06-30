import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProfileStats({
  posts,
  followers,
  following,
}) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.number}>
          {posts}
        </Text>

        <Text>Posts</Text>
      </View>

      <View>
        <Text style={styles.number}>
          {followers}
        </Text>

        <Text>Seguidores</Text>
      </View>

      <View>
        <Text style={styles.number}>
          {following}
        </Text>

        <Text>Seguidos</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },

  number: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
  },
});