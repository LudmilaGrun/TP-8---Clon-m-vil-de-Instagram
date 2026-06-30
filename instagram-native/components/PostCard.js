import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import Avatar from "./Avatar";
import ActionBar from "./ActionBar";

export default function PostCard({
  post,
  navigation,
}) {
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("Detalle", {
          post,
        })
      }
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Avatar
            image="https://i.pravatar.cc/150?img=15"
          />

          <View>
            <Text style={styles.user}>
              gato_oficial
            </Text>

            <Text style={styles.location}>
              Buenos Aires
            </Text>
          </View>
        </View>

        <Image
          source={{ uri: post.url }}
          style={styles.image}
        />

        <ActionBar />

        <Text style={styles.likes}>
          123 Me gusta
        </Text>

        <Text style={styles.caption}>
          😺 Qué lindo día para dormir.
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  user: {
    fontWeight: "bold",
    marginLeft: 10,
  },

  location: {
    marginLeft: 10,
    color: "gray",
    fontSize: 12,
  },

  image: {
    width: "100%",
    height: 350,
  },

  likes: {
    fontWeight: "bold",
    marginLeft: 10,
  },

  caption: {
    margin: 10,
  },
});