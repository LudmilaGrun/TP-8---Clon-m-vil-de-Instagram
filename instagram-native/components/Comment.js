import React from "react";
import { Text, StyleSheet } from "react-native";

export default function Comment({
  user,
  comment,
}) {
  return (
    <Text style={styles.comment}>
      <Text style={styles.user}>
        {user}
      </Text>{" "}
      {comment}
    </Text>
  );
}

const styles = StyleSheet.create({
  comment: {
    marginVertical: 5,
  },

  user: {
    fontWeight: "bold",
  },
});