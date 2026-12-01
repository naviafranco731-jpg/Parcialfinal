import React from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ContactDetails from "../components/ContactDetails";
import ContactIllustration from "../components/ContactIllustration";

export default function ContactPage() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <Image
            source={require("../../assets/contact-header.png")}
            style={styles.headerImage}
            resizeMode="contain"
            accessible
            accessibilityLabel="Back button, Contact Us"
          />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ContactIllustration />
          <ContactDetails />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  page: {
    flex: 1,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    backgroundColor: "#ffffff",
  },
  header: {
    width: "100%",
    maxWidth: 390,
    aspectRatio: 390 / 104,
    alignSelf: "center",
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 56,
  },
});
