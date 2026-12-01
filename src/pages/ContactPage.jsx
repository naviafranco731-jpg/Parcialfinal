import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import ContactDetails from "../components/ContactDetails";
import ContactIllustration from "../components/ContactIllustration";

function BackButton() {
  return (
    <View
      style={styles.backButton}
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      <Svg width={20} height={20} viewBox="0 0 24 24">
        <Path
          d="m15 18-6-6 6-6"
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </Svg>
    </View>
  );
}

export default function ContactPage() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <BackButton />
          <Text accessibilityRole="header" style={styles.title}>
            Contact Us
          </Text>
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
    minHeight: 104,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#f0f1f3",
  },
  title: {
    color: "#111318",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  backButton: {
    position: "absolute",
    left: 24,
    top: 38,
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ad68f3",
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
