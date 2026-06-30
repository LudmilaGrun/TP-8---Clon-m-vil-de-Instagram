import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  FlatList,
} from "react-native";

import Header from "../components/Header";
import Loading from "../components/Loading";
import PostCard from "../components/PostCard";

import { getCats } from "../services/catService";

export default function HomeScreen({ navigation }) {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadPosts() {

      const data = await getCats();

      setPosts(data);

      setLoading(false);

    }

    loadPosts();

  }, []);

  if (loading) {
    return <Loading />;
  }

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <Header />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            navigation={navigation}
          />
        )}
      />

    </SafeAreaView>

  );

}