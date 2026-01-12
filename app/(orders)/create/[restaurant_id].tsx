import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Clock, Globe, MapPin } from "lucide-react-native";
import React, { useCallback, useContext, useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

/*
  Updated per request:
  - moved the translate Globe from header into the translation card (beside the translated text)
  - the data boxes (restaurant, ETA, summary) are always visible
  - Confirm button moves up with the keyboard (KeyboardAvoidingView)
  - modernized placeholder and placeholder color usage
  - uses same color keys you provided via theme (primary, gray50, gray100, gray200...)
*/

const translations = {
  ar: "لا تقلق، سنتواصل معك هاتفيًا في أقرب وقت لتأكيد طلبك وضمان أفضل تجربة لك.",
  en: "Don’t worry — we’ll call you shortly to confirm your order and ensure a smooth experience.",
  fr: "Ne vous inquiétez pas, nous vous contacterons très bientôt pour confirmer votre commande.",
};

function SurfaceCard({ children, style, compact = false }: any) {
  return (
    <View style={[styles.card, compact && styles.cardCompact, style]}>
      {children}
    </View>
  );
}

function SummaryRow({ label, value, highlight = false }: any) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={[styles.summaryValue, highlight && styles.highlightValue]}>
        {value}
      </Text>
    </View>
  );
}

export default function Create() {
  const { restaurant_id } = useLocalSearchParams();
  const router = useRouter();
  const themeContext = useContext(ThemeContext);
  const [language, setLanguage] = useState<"ar" | "en" | "fr">("en");
  const [orderNote, setOrderNote] = useState("");

  const restaurant = useMemo(
    () => ({
      id: (restaurant_id as string) ?? "1",
      name: "Zaki Pizza",
      address: "789 Current Ave",
      cuisine: "Pizza",
      rating: 4.5,
    }),
    [restaurant_id]
  );

  const translatedText = useMemo(() => translations[language], [language]);

  const onBackPress = useCallback(() => {
    router.back();
  }, [router]);

  const onToggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "fr" : prev === "fr" ? "ar" : "en"));
  }, []);

  const onChangeAddress = useCallback(() => {
    Alert.alert("Change address", "Address picker not implemented yet.");
  }, []);

  const onConfirmOrder = useCallback(() => {
    if (!orderNote.trim()) return;
    Alert.alert("Order confirmed", "Your order has been placed.");
    // TODO: send order to server
  }, [orderNote]);

  if (!themeContext) return null;
  const { colors } = themeContext;

  const canConfirm = orderNote.trim().length > 0;
  const placeholder = "e.g. Large chicken pizza · extra sauce · no onions";

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.gray50 }]}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "dark-content" : "light-content"}
      />

      <View style={[styles.header, { borderBottomColor: colors.gray200 }]}>
        <Pressable onPress={onBackPress} accessibilityLabel="Back" hitSlop={8}>
          <ArrowLeft size={20} color={colors.gray900} />
        </Pressable>

        <Text style={[styles.headerTitle, { color: colors.gray900 }]}>
          Order details
        </Text>

        {/* spacer to keep header balanced (translate moved into the translation card) */}
        <View style={styles.iconBtn} />
      </View>

      <KeyboardAwareScrollView
        contentContainerStyle={{ paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}
        enableOnAndroid
        extraScrollHeight={Platform.OS === "ios" ? 80 : 100}
      >
        {/* Focus area: big, clear text input with helper below */}
        <View style={styles.sectionLarge}>
          <Text style={[styles.label, { color: colors.gray900 }]}>
            What would you like to order?
          </Text>

          <SurfaceCard style={{ backgroundColor: colors.gray100 }}>
            <TextInput
              multiline
              placeholder={placeholder}
              placeholderTextColor={colors.gray200}
              value={orderNote}
              onChangeText={setOrderNote}
              style={[
                styles.textAreaLarge,
                {
                  backgroundColor: colors.gray50,
                  color: colors.gray900,
                  borderColor: colors.gray200,
                },
              ]}
              maxLength={500}
            />

            <View style={styles.helperRow}>
              <Text style={[styles.helperText, { color: colors.gray800 }]}>
                Include size, extras and allergies
              </Text>
              <Text style={[styles.helperText, { color: colors.gray800 }]}>
                {orderNote.length}/500
              </Text>
            </View>
          </SurfaceCard>
        </View>

        {/* All data boxes always visible now */}
        <View style={{ paddingHorizontal: 16 }}>
          <SurfaceCard style={{ backgroundColor: colors.gray100 }} compact>
            <View style={styles.rowBetweenSmall}>
              <View>
                <Text style={[styles.cardTitle, { color: colors.gray900 }]}>
                  {restaurant.name}
                </Text>
                <Text style={[styles.cardSubtitle, { color: colors.gray800 }]}>
                  {restaurant.cuisine} • {restaurant.address}
                </Text>
              </View>

              <Pressable
                onPress={onChangeAddress}
                style={styles.changeBtn}
                accessibilityLabel="Change address"
              >
                <MapPin size={16} color={colors.primary} />
                <Text style={[styles.changeText, { color: colors.primary }]}>
                  Change
                </Text>
              </Pressable>
            </View>
          </SurfaceCard>

          <SurfaceCard
            style={{ backgroundColor: colors.gray100, marginTop: 10 }}
            compact
          >
            <View style={styles.rowBetweenSmall}>
              <View>
                <Text style={[styles.cardTitle, { color: colors.gray900 }]}>
                  Estimated delivery
                </Text>
                <Text style={[styles.cardSubtitle, { color: colors.gray800 }]}>
                  25-35 minutes
                </Text>
              </View>
              <View style={styles.etaIconWrap}>
                <Clock size={16} color={colors.success} />
              </View>
            </View>
          </SurfaceCard>

          {/* Translation card: now contains only the translated text + a small translate button (Globe) */}
          <SurfaceCard
            style={{ backgroundColor: colors.gray100, marginTop: 10 }}
            compact
          >
            <View>
              <Text
                style={[styles.infoText, { color: colors.gray900 }]}
                numberOfLines={3}
              >
                {translatedText}
              </Text>

              <View style={styles.langRowRight}>
                <Text style={{ fontWeight: "600", marginRight: 8 }}>
                  {language.toUpperCase()}
                </Text>

                <Pressable
                  onPress={onToggleLanguage}
                  accessibilityLabel="Toggle translation"
                  style={styles.translateBtn}
                >
                  <Globe size={16} color={colors.primary} />
                  <Text
                    style={[styles.translateText, { color: colors.primary }]}
                  >
                    Translate
                  </Text>
                </Pressable>
              </View>
            </View>
          </SurfaceCard>

          <SurfaceCard
            style={{ backgroundColor: colors.gray100, marginTop: 10 }}
            compact
          >
            <Text style={[styles.summaryTitle, { color: colors.gray900 }]}>
              Order summary
            </Text>
            <SummaryRow label="Delivery fee" value="300 DZD" />
            <SummaryRow label="Discount" value="-100 DZD" highlight />
          </SurfaceCard>
        </View>
      </KeyboardAwareScrollView>

      {/* Footer wrapped in KeyboardAvoidingView so it moves with the keyboard */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 80}
      >
        <View
          style={[
            styles.footer,
            { backgroundColor: colors.gray50, borderTopColor: colors.gray200 },
          ]}
        >
          <Pressable
            onPress={onConfirmOrder}
            style={[
              styles.orderBtn,
              { backgroundColor: canConfirm ? colors.primary : colors.gray200 },
            ]}
            accessibilityLabel="Confirm order"
          >
            <Text
              style={[styles.orderText, { opacity: canConfirm ? 1 : 0.65 }]}
            >
              Confirm order
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: "700" },
  iconBtn: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    marginVertical: 8,
    padding: 14,
    borderRadius: 12,
    marginHorizontal: 0,
    // lighter shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardCompact: { padding: 12, borderRadius: 10 },

  sectionLarge: { padding: 16 },
  label: { marginBottom: 8, fontWeight: "700", fontSize: 15 },
  textAreaLarge: {
    minHeight: 110,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    textAlignVertical: "top",
    fontSize: 14,
  },

  helperRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  helperText: { fontSize: 12 },

  rowBetweenSmall: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: { fontSize: 14, fontWeight: "700" },
  cardSubtitle: { marginTop: 4, fontSize: 13 },

  changeBtn: { flexDirection: "row", alignItems: "center" },
  changeText: { marginLeft: 8, fontWeight: "700" },

  etaIconWrap: {
    padding: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  infoText: { fontSize: 14, lineHeight: 20 },
  langRowRight: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
    alignItems: "center",
  },

  translateBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  translateText: { fontSize: 13, fontWeight: "700", letterSpacing: 0.3 },

  summaryTitle: { fontSize: 15, fontWeight: "700", marginBottom: 8 },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  summaryLabel: { fontSize: 13 },
  summaryValue: { fontWeight: "700", color: "#111", fontSize: 13 },
  highlightValue: { color: "#00C853" },

  footer: { width: "100%", padding: 12, borderTopWidth: 1 },
  orderBtn: { paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  orderText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
