import React, { useState } from "react";

import {
  SafeAreaView,
  Image,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Button,
} from "react-native";

import Comment from "../components/Comment";

export default function DetailScreen({

  route,

  navigation,

}) {

  const { post } = route.params;

  const [likes, setLikes] = useState(123);

  const [liked, setLiked] = useState(false);

  function handleLike() {

    if (liked) {

      setLikes(likes - 1);

    } else {

      setLikes(likes + 1);

    }

    setLiked(!liked);

  }

  return (

    <SafeAreaView style={styles.container}>

      <Image
        source={{ uri: post.url }}
        style={styles.image}
      />

      <TouchableOpacity onPress={handleLike}>

        <Text style={styles.like}>

          {liked ? "❤️" : "🤍"}

        </Text>

      </TouchableOpacity>

      <Text style={styles.likes}>
        {likes} Me gusta
      </Text>

      <Text style={styles.tags}>
        #gato #instagram #reactnative
      </Text>

      <View style={styles.comments}>

        <Comment
          user="juan"
          comment="Qué lindo gato 😍"
        />

        <Comment
          user="lucia"
          comment="Lo quiero adoptar ❤️"
        />

        <Comment
          user="martina"
          comment="Hermosa foto."
        />

      </View>

      <Button
        title="Ir al Perfil"
        onPress={() => navigation.navigate("Perfil")}
      />

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    padding: 15,

    backgroundColor: "#fff",

  },

  image: {

    width: "100%",

    height: 350,

    borderRadius: 10,

  },

  like: {

    fontSize: 30,

    marginVertical: 15,

  },

  likes: {

    fontWeight: "bold",

    fontSize: 18,

  },

  tags: {

    color: "gray",

    marginVertical: 10,

  },

  comments: {

    marginVertical: 20,

  },

});