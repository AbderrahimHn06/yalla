// HomeSearch.tsx
import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { Search, X } from "lucide-react-native";
import React, { useContext, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Keyboard,
  PixelRatio,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scale = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((SCREEN_WIDTH / 375) * size));

const HomeSearch: React.FC = () => {
  const theme = useContext(ThemeContext);

  const colors = theme?.colors ?? {
    primary: "#001CE1",
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray800: "#1F2937",
    gray900: "#111827",
  };

  const isLight = theme?.theme === "light";

  const searchBoxBg = isLight ? "rgba(255,255,255,0.88)" : "rgba(17,24,39,0.6)";

  const searchBoxBorder = isLight
    ? "rgba(15,23,42,0.06)"
    : "rgba(255,255,255,0.08)";

  const titleColor = isLight ? colors.gray900 : colors.gray50;
  const subtitleColor = isLight ? colors.gray800 : colors.gray100;
  const iconColor = isLight ? "#9CA3AF" : "#D1D5DB";

  const [query, setQuery] = useState("");

  /* ========================
     Animations & Refs
  ======================== */
  const focusAnim = useRef(new Animated.Value(0)).current;
  const inputRef = useRef<TextInput>(null);

  const onFocus = () => {
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const onBlur = () => {
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={[styles.wrapper]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: titleColor }]}>
            Hello, there 👋
          </Text>
          <Text style={[styles.subtitle, { color: subtitleColor }]}>
            What would you like to eat?
          </Text>
        </View>

        {/* Search Box */}
        <Animated.View
          style={[
            styles.searchBox,
            {
              backgroundColor: searchBoxBg,
              borderColor: focusAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [searchBoxBorder, colors.primary as string],
              }),
              shadowOpacity: focusAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.08, 0.18],
              }),
              transform: [
                {
                  scale: focusAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.015],
                  }),
                },
              ],
              ...Platform.select({
                ios: {
                  shadowColor: colors.primary,
                  shadowOffset: { width: 0, height: 8 },
                  shadowRadius: 20,
                },
                android: {
                  elevation: 4,
                },
              }),
            },
          ]}
        >
          <View style={styles.iconWrap}>
            <Search size={scale(18)} color={iconColor} />
          </View>

          <TextInput
            ref={inputRef}
            style={[styles.input, { color: titleColor }]}
            placeholder="Search restaurants or cuisines..."
            placeholderTextColor={
              isLight ? "rgba(15,23,42,0.45)" : "rgba(255,255,255,0.6)"
            }
            value={query}
            onChangeText={setQuery}
            onFocus={onFocus}
            onBlur={onBlur}
            returnKeyType="done"
            blurOnSubmit
            enablesReturnKeyAutomatically
          />

          {query.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setQuery("");
                Keyboard.dismiss();
              }}
              style={styles.clearBtn}
            >
              <X size={scale(16)} color={iconColor} />
            </TouchableOpacity>
          )}
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default HomeSearch;

/* ========================
   Styles
======================== */
const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    paddingHorizontal: scale(18),
    paddingTop: scale(12),
    paddingBottom: scale(24),
    backgroundColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
  },
  header: {
    marginBottom: scale(12),
  },
  title: {
    fontSize: scale(22),
    lineHeight: scale(26),
    fontWeight: "700",
  },
  subtitle: {
    marginTop: scale(4),
    fontSize: scale(13),
    lineHeight: scale(16),
    fontWeight: "400",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(14),
    height: scale(54),
    borderRadius: scale(14),
    borderWidth: 1,
    overflow: "hidden",
  },
  iconWrap: {
    marginRight: scale(10),
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    flex: 1,
    fontSize: scale(15),
    height: "100%",
  },
  clearBtn: {
    marginLeft: scale(10),
    padding: scale(6),
    borderRadius: scale(8),
    alignItems: "center",
    justifyContent: "center",
  },
});
