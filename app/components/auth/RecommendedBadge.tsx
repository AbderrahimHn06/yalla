import React from "react";
import { StyleSheet, Text, View } from "react-native";

const RecommendedBadge = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Recommended</Text>
  </View>
);

export default RecommendedBadge;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 0.5,
    borderColor: "rgba(0,0,0,0.06)",
  },
  text: {
    fontSize: 11,
    fontWeight: "800",
    color: "#128C7E", // whatsapp green vibe
  },
});
