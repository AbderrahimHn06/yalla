// HelpSupport.tsx
import { useRouter } from "expo-router";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react-native";
import React, { useContext } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import { ThemeContext } from "../lib/providers/ThemeProvider";

/* -------------------------
   Reusable components
   -------------------------*/

import Card from "../components/Card";
import ContactItem from "../components/UI/ContactItem";
import FAQItem from "../components/UI/FAQItem";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/* -------------------------
   Screen
   -------------------------*/

const HelpSupport = () => {
  const themeCtx = useContext(ThemeContext);
  const router = useRouter();

  const faqs = [
    {
      id: 1,
      question: "how to track my order",
      answer: "later we tell you",
    },
    {
      id: 2,
      question: "how to track my order",
      answer: "later we tell you",
    },
    {
      id: 3,
      question: "how to track my order",
      answer: "later we tell you",
    },
  ];

  if (!themeCtx) return null;
  const { colors } = themeCtx;

  const handleCallClick = () => {
    alert("Call Clicked");
  };

  const handleWhatsAppClick = () => {
    alert("Whats App Clicked");
  };

  const handleEmailClick = () => {
    alert("Email Clicked");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.gray50 }]}
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerLeft}
        >
          <ArrowLeft size={22} color={colors.gray900} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.gray900 }]}>
          Help & Support
        </Text>

        <View style={{ width: 22 }} />
      </View>

      {/* Contact Us */}
      <Text style={[styles.sectionTitle, { color: colors.gray800 }]}>
        Contact Us
      </Text>

      <Card>
        <ContactItem
          Icon={Phone}
          title="Call Us"
          subtitle="call the support"
          onPress={handleCallClick}
        />
        <View style={styles.separator} />
        <ContactItem
          Icon={MessageCircle}
          title="WhatsApp"
          subtitle="+1 (800) 925-5200"
          onPress={handleWhatsAppClick}
        />
        <View style={styles.separator} />
        <ContactItem
          Icon={Mail}
          title="Email Support"
          subtitle="support@yalla.app"
          onPress={handleEmailClick}
        />
      </Card>

      {/* FAQs */}
      <Text
        style={[styles.sectionTitle, { color: colors.gray800, marginTop: 14 }]}
      >
        Frequently Asked Questions
      </Text>

      <Card>
        {faqs.map((q, i) => (
          <View key={q.id}>
            <FAQItem question={q.question} answer={q.answer} />
            {i < faqs.length - 1 ? <View style={styles.faqSeparator} /> : null}
          </View>
        ))}
      </Card>
    </ScrollView>
  );
};

export default HelpSupport;

/* -------------------------
   Styles
   -------------------------*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  headerLeft: {
    padding: 6,
    borderRadius: 24,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 6,
  },

  separator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 6,
  },

  /* FAQ */

  faqSeparator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 6,
  },
});
