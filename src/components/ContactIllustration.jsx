import React from "react";
import { Image, StyleSheet, View } from "react-native";

export default function ContactIllustration() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/contact-illustration.png")}
        style={styles.artwork}
        resizeMode="cover"
        accessible
        accessibilityLabel="Customer support representative ready to help"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 570,
    aspectRatio: 640 / 500,
    alignSelf: "center",
    marginBottom: 34,
    overflow: "hidden",
  },
  artwork: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
});
