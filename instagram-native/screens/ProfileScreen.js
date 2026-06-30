import React, { useEffect, useState } from "react";

import {

  SafeAreaView,

  View,

  Text,

  Image,

  TouchableOpacity,

  FlatList,

  StyleSheet,

} from "react-native";

import { PROFILE } from "../utils/constants";

import { getCats } from "../services/catService";

export default function ProfileScreen() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    async function loadPosts() {

      const data = await getCats();

      setPosts(data);

    }

    loadPosts();

  }, []);

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

        <Image

          source={{

            uri: "https://i.pravatar.cc/200?img=15",

          }}

          style={styles.avatar}

        />

        <View style={styles.stats}>

          <View>

            <Text style={styles.number}>
              {PROFILE.posts}
            </Text>

            <Text>Posts</Text>

          </View>

          <View>

            <Text style={styles.number}>
              {PROFILE.followers}
            </Text>

            <Text>Seguidores</Text>

          </View>

          <View>

            <Text style={styles.number}>
              {PROFILE.following}
            </Text>

            <Text>Seguidos</Text>

          </View>

        </View>

      </View>

      <Text style={styles.user}>
        moises_dev
      </Text>

      <Text style={styles.bio}>
        {PROFILE.bio}
      </Text>

      <TouchableOpacity style={styles.button}>

        <Text style={styles.buttonText}>
          Editar perfil
        </Text>

      </TouchableOpacity>

      <FlatList

        data={posts}

        keyExtractor={(item) => item.id}

        numColumns={3}

        renderItem={({ item }) => (

          <Image

            source={{ uri: item.url }}

            style={styles.grid}

          />

        )}

      />

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#fff",

  },

  header: {

    flexDirection: "row",

    justifyContent: "space-around",

    alignItems: "center",

    padding: 20,

  },

  avatar: {

    width: 90,

    height: 90,

    borderRadius: 45,

  },

  stats: {

    flexDirection: "row",

    gap: 20,

  },

  number: {

    fontWeight: "bold",

    textAlign: "center",

    fontSize: 18,

  },

  user: {

    fontWeight: "bold",

    marginLeft: 20,

    fontSize: 18,

  },

  bio: {

    marginLeft: 20,

    marginVertical: 10,

  },

  button: {

    borderWidth: 1,

    borderColor: "#ccc",

    padding: 10,

    margin: 20,

    borderRadius: 8,

    alignItems: "center",

  },

  buttonText: {

    fontWeight: "bold",

  },

  grid: {

    width: 130,

    height: 130,

    margin: 1,

  },

});