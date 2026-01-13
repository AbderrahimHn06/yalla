import SocialAuthButton from "@/app/components/auth/SocialAuthButton";
import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useRouter } from "expo-router";
import React, { useCallback, useContext, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* ================
   Event Handlers
   Easy to edit here
   ================ */

const SignIn = () => {
  const router = useRouter();
  const useAuthHandlers = (isSignIn: boolean) => {
    const onGoogle = useCallback(() => {
      alert(`${isSignIn ? "Sign in" : "Sign up"} with Google pressed`);
      router.navigate("/(tabs)/Orders");
    }, [isSignIn]);

    const onApple = useCallback(() => {
      alert(`${isSignIn ? "Sign in" : "Sign up"} with Apple pressed`);
      router.navigate("/(tabs)/Orders");
    }, [isSignIn]);

    const onSMS = useCallback(() => {
      alert(`${isSignIn ? "Sign in" : "Sign up"} with SMS pressed`);
      router.navigate("/(tabs)/Orders");
    }, [isSignIn]);

    const onWhatsApp = useCallback(() => {
      alert(`${isSignIn ? "Sign in" : "Sign up"} with WhatsApp pressed`);
      router.navigate("/(tabs)/Orders");
    }, [isSignIn]);

    return { onGoogle, onApple, onSMS, onWhatsApp };
  };

  const theme = useContext(ThemeContext);
  const [isSignIn, setIsSignIn] = useState(true);
  const { onGoogle, onApple, onSMS, onWhatsApp } = useAuthHandlers(isSignIn);

  if (!theme) return null;
  const { colors } = theme;

  // Local images (place them in /assets)
  const googleLogo = require("@/assets/google.png");
  const appleLogo = require("@/assets/apple.png");
  const whatsappLogo = require("@/assets/whatsapp.png");
  const smsLogo = require("@/assets/sms.png");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerInner}>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>🍽</Text>
          </View>

          <Text style={styles.appName}>Yalla</Text>

          <View style={styles.modeToggle}>
            <TouchableOpacity
              onPress={() => setIsSignIn(true)}
              style={[styles.modeButton, isSignIn && styles.modeButtonActive]}
            >
              <Text
                style={[styles.modeText, isSignIn && styles.modeTextActive]}
              >
                Sign In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setIsSignIn(false)}
              style={[styles.modeButton, !isSignIn && styles.modeButtonActive]}
            >
              <Text
                style={[styles.modeText, !isSignIn && styles.modeTextActive]}
              >
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.title}>
          {isSignIn ? "Welcome back!" : "Create an account"}
        </Text>
        <Text style={styles.subtitle}>
          {isSignIn
            ? "Sign in to continue ordering"
            : "Sign up to start ordering"}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.modePillContainer}>
            <Text style={styles.modePillText}>
              {isSignIn ? "Sign In" : "Sign Up"}
            </Text>
          </View>

          <Text style={styles.cardTitle}>
            Choose a {isSignIn ? "sign-in" : "sign-up"} method
          </Text>

          <SocialAuthButton
            label={`${isSignIn ? "Continue with" : "Create with"} Google`}
            logo={googleLogo}
            backgroundColor="#ffffff"
            textColor="#111"
            onPress={onGoogle}
            accessibilityLabel="Sign in with Google"
          />

          <SocialAuthButton
            label={`${isSignIn ? "Continue with" : "Create with"} Apple`}
            logo={appleLogo}
            backgroundColor="#000000"
            textColor="#fff"
            onPress={onApple}
            accessibilityLabel="Sign in with Apple"
          />

          <SocialAuthButton
            label={`${isSignIn ? "Continue with" : "Create with"} SMS`}
            logo={smsLogo}
            backgroundColor={colors.secondary ?? "#FF6D00"}
            textColor="#fff"
            onPress={onSMS}
            accessibilityLabel="Sign in with SMS"
          />

          {/* WhatsApp button wrapped so badge can be positioned reliably */}
          <View style={styles.buttonWithBadge}>
            <SocialAuthButton
              label={`${isSignIn ? "Continue with" : "Create with"} WhatsApp`}
              logo={whatsappLogo}
              backgroundColor="#25D366"
              textColor="#fff"
              onPress={onWhatsApp}
              recommended // just add this prop
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>
              {isSignIn ? "Don't have an account?" : "Already have an account?"}
            </Text>
            <TouchableOpacity onPress={() => setIsSignIn(!isSignIn)}>
              <Text style={[styles.footerText, styles.signupLink]}>
                {isSignIn ? " Sign Up" : " Sign In"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 36,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    marginBottom: 64,
  },
  headerInner: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  appBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  appBadgeText: {
    fontSize: 20,
  },
  appName: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    marginRight: 12,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: "rgba(255,255,255,0.9)",
    marginTop: 6,
    fontSize: 14,
  },
  scrollContent: {
    paddingTop: 16,
    paddingHorizontal: 18,
    paddingBottom: 40,
  },
  card: {
    marginTop: -26,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 12,
    fontWeight: "600",
  },
  footerRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    color: "#6B7280",
    fontSize: 13,
  },
  signupLink: {
    color: "#111827",
    fontWeight: "800",
  },

  /* NEW styles */
  modeToggle: {
    marginLeft: "auto",
    flexDirection: "row",
    alignItems: "center",
  },
  modeButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 6,
  },
  modeButtonActive: {
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  modeText: {
    color: "rgba(255,255,255,0.85)",
  },
  modeTextActive: {
    fontWeight: "800",
  },
  modePillContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  modePillText: {
    color: "#374151",
    fontWeight: "700",
    fontSize: 12,
  },

  /* badge positioning */
  buttonWithBadge: {
    position: "relative",
    marginTop: 12,
  },
});
