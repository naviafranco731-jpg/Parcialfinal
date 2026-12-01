import React from "react";
import { Alert, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

const contactItems = [
  {
    label: "Address",
    value: "Connaught Place, Delhi, 110001",
    href: "https://maps.google.com/?q=Connaught+Place,+Delhi,+110001",
    icon: "location",
  },
  {
    label: "Opening hours",
    value: "08:00 to 22:00, all days of the week",
    icon: "hours",
  },
  {
    label: "Phone",
    value: "1800-420-8400",
    href: "tel:18004208400",
    icon: "phone",
  },
];

const socialLinks = [
  { name: "Twitter", href: "https://twitter.com/", icon: "twitter" },
  { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
  { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
];

async function openLink(url) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("Unable to open link", "Please check that your device can open this link.");
  }
}

function ContactIcon({ name }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      {name === "location" && (
        <>
          <Path
            d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
            fill="#f26512"
          />
          <Circle cx={12} cy={9} r={2.3} fill="#ffffff" />
        </>
      )}
      {name === "hours" && (
        <>
          <Circle cx={12} cy={12} r={10} fill="#f26512" />
          <Path
            d="M12 6v6l4 2"
            fill="none"
            stroke="#ffffff"
            strokeLinecap="round"
            strokeWidth={2}
          />
        </>
      )}
      {name === "phone" && (
        <Path
          d="M6.6 2.8 9.4 2c.8-.2 1.6.2 1.9 1l1.2 3.1c.3.7.1 1.5-.5 2l-1.6 1.3a14 14 0 0 0 5.2 5.2l1.3-1.6c.5-.6 1.3-.8 2-.5l3.1 1.2c.8.3 1.2 1.1 1 1.9l-.8 2.8c-.2.8-1 1.4-1.9 1.4C10.8 20.8 3.2 13.2 3.2 4.7c0-.9.6-1.7 1.4-1.9Z"
          fill="#f26512"
        />
      )}
    </Svg>
  );
}

function SocialIcon({ name }) {
  if (name === "twitter") {
    return (
      <Svg width={23} height={23} viewBox="0 0 24 24">
        <Path
          d="M19.9 7.1v.5c0 5-3.8 10.8-10.8 10.8-2.1 0-4.1-.6-5.8-1.7h.9c1.7 0 3.3-.6 4.6-1.6a3.8 3.8 0 0 1-3.5-2.6c.2 0 .5.1.7.1.4 0 .7 0 1-.1a3.8 3.8 0 0 1-3-3.7v-.1c.5.3 1.1.5 1.7.5a3.8 3.8 0 0 1-1.2-5.1 10.8 10.8 0 0 0 7.8 4 3.8 3.8 0 0 1 6.5-3.5c.8-.2 1.5-.5 2.2-.8-.3.8-.8 1.5-1.5 1.9.7-.1 1.3-.3 1.9-.5-.4.7-.9 1.3-1.5 1.9Z"
          fill="#ffffff"
        />
      </Svg>
    );
  }

  if (name === "facebook") {
    return (
      <Svg width={23} height={23} viewBox="0 0 24 24">
        <Path
          d="M13.5 20v-7h2.4l.4-2.8h-2.8V8.4c0-.8.2-1.3 1.4-1.3h1.5V4.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.9H8V13h2.5v7h3Z"
          fill="#ffffff"
        />
      </Svg>
    );
  }

  return (
    <Svg width={25} height={25} viewBox="0 0 24 24">
      <Rect
        x={4}
        y={4}
        width={16}
        height={16}
        rx={5}
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
      />
      <Circle
        cx={12}
        cy={12}
        r={3.5}
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
      />
      <Circle cx={17.5} cy={6.8} r={1.1} fill="#ffffff" />
    </Svg>
  );
}

export default function ContactDetails() {
  return (
    <View style={styles.container}>
      <View style={styles.contactList}>
        {contactItems.map(({ label, value, href, icon }) => (
          <View style={styles.contactItem} key={label}>
            <View style={styles.contactIcon} accessible={false}>
              <ContactIcon name={icon} />
            </View>
            <View style={styles.contactTextContainer}>
              <Text style={styles.visuallyHidden}>{label}: </Text>
              {href ? (
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`${label}: ${value}`}
                  onPress={() => openLink(href)}
                >
                  <Text style={styles.contactValue}>{value}</Text>
                </Pressable>
              ) : (
                <Text accessibilityLabel={`${label}: ${value}`} style={styles.contactValue}>
                  {value}
                </Text>
              )}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.socialLinks} accessibilityRole="list">
        {socialLinks.map(({ name, href, icon }) => (
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={name}
            key={name}
            onPress={() => openLink(href)}
            style={({ pressed }) => [
              styles.socialLink,
              styles[`socialLink_${icon}`],
              pressed && styles.socialLinkPressed,
            ]}
          >
            <SocialIcon name={icon} />
          </Pressable>
        ))}
      </View>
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
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  contactIcon: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  contactTextContainer: {
    flex: 1,
  },
  contactValue: {
    color: "#111318",
    fontSize: 20,
    lineHeight: 28,
  },
  socialLinks: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 34,
    marginTop: 37,
  },
  socialLink: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
  },
  socialLink_twitter: {
    backgroundColor: "#08a9dc",
  },
  socialLink_facebook: {
    backgroundColor: "#314d91",
  },
  socialLink_instagram: {
    borderRadius: 9,
    backgroundColor: "#ed4e67",
  },
  socialLinkPressed: {
    opacity: 0.75,
  },
  visuallyHidden: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
  },
});
