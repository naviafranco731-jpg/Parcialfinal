import React from "react";
import { Alert, Image, Linking, Pressable, StyleSheet, View } from "react-native";

const contactItems = [
  {
    label: "Address",
    value: "Connaught Place, Delhi, 110001",
    image: require("../../assets/restaurant-location.png"),
    href: "https://maps.google.com/?q=Connaught+Place,+Delhi,+110001",
  },
  {
    label: "Opening hours",
    value: "08:00 to 22:00, all days of the week",
    image: require("../../assets/timing.png"),
  },
  {
    label: "Phone",
    value: "1800-420-8400",
    image: require("../../assets/phone-number.png"),
    href: "tel:18004208400",
  },
];

const socialLinks = [
  { name: "Twitter", href: "https://twitter.com/" },
  { name: "Facebook", href: "https://facebook.com/" },
  { name: "Instagram", href: "https://instagram.com/" },
];

async function openLink(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Unable to open link", "Please check that your device can open this link.");
  }
}

function SocialLinks() {
  return (
    <View style={styles.socialLinks} accessibilityRole="list">
      <Image
        source={require("../../assets/social-links.png")}
        style={styles.socialImage}
        resizeMode="contain"
        accessible={false}
      />
      <View style={styles.socialTargets}>
        {socialLinks.map(({ name, href }) => (
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={name}
            key={name}
            onPress={() => openLink(href)}
            style={styles.socialTarget}
          />
        ))}
      </View>
    </View>
  );
}

export default function ContactDetails() {
  return (
    <View style={styles.container}>
      <View style={styles.contactList}>
        {contactItems.map(({ label, value, image, href }) => {
          const itemImage = (
            <Image
              source={image}
              style={styles.contactImage}
              resizeMode="contain"
              accessible
              accessibilityLabel={`${label}: ${value}`}
            />
          );

          return (
            <View style={styles.contactItem} key={label}>
              {href ? (
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`${label}: ${value}`}
                  onPress={() => openLink(href)}
                  style={styles.contactImageLink}
                >
                  {itemImage}
                </Pressable>
              ) : (
                itemImage
              )}
            </View>
          );
        })}
      </View>

      <SocialLinks />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },
  contactList: {
    gap: 25,
  },
  contactItem: {
    width: "100%",
    height: 24,
  },
  contactImage: {
    width: "100%",
    height: 24,
  },
  contactImageLink: {
    width: "100%",
    height: 24,
  },
  socialLinks: {
    width: 168,
    height: 32,
    alignSelf: "center",
    marginTop: 37,
  },
  socialImage: {
    width: "100%",
    height: "100%",
  },
  socialTargets: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  socialTarget: {
    width: 32,
    height: 32,
  },
});
