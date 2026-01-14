// HomeHeading.tsx
import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useRouter } from "expo-router";
import { Bell, ChevronDown, MapPin } from "lucide-react-native";
import React, { useContext } from "react";
import {
  Dimensions,
  PixelRatio,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

/** simple scale helper to keep sizes proportional across devices */
const scale = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((SCREEN_WIDTH / 375) * size));

const HomeHeading: React.FC = () => {
  const router = useRouter();
  const theme = useContext(ThemeContext);
  const colors = theme?.colors ?? {
    primary: "#001CE1",
    secondary: "#FF6D00",
    gray50: "#253443ff",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray800: "#1F2937",
    gray900: "#111827",
  };

  const handleSetLocationPress = () => {
    router.push("/(other)/SetLocation");
  };

  return (
    <View>
      <View style={[styles.container]}>
        {/* Left: location */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.leftRow}
          onPress={handleSetLocationPress}
        >
          <View style={[styles.iconCircle, { borderColor: colors.gray200 }]}>
            <MapPin size={scale(18)} color={colors.primary} />
          </View>

          <View style={styles.texts}>
            <Text style={[styles.smallText, { color: colors.gray800 }]}>
              Deliver to
            </Text>

            <View style={styles.titleRow}>
              <Text style={[styles.title, { color: colors.gray900 }]}>
                Set Location
              </Text>
              <ChevronDown
                size={scale(14)}
                color={colors.gray800}
                style={{ marginLeft: scale(6) }}
              />
            </View>
          </View>
        </TouchableOpacity>

        {/* Right: bell + badge */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.bellButton}
          onPress={() => {
            /* open notifications */
          }}
        >
          <Bell size={scale(22)} color={colors.gray800} />
          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.secondary,
                borderColor: colors.gray50,
              },
            ]}
          >
            <Text style={styles.badgeText}>999</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeHeading;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: scale(72),
    paddingHorizontal: scale(16),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(10),
    borderWidth: 1,
  },
  texts: {
    justifyContent: "center",
  },
  smallText: {
    fontSize: scale(12),
    lineHeight: scale(14),
  },
  titleRow: {
    marginTop: scale(2),
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: scale(18),
    lineHeight: scale(22),
    fontWeight: "700",
  },
  bellButton: {
    width: scale(44),
    height: scale(44),
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    right: scale(2),
    top: scale(2),
    minWidth: scale(18),
    height: scale(18),
    paddingHorizontal: scale(4),
    borderRadius: scale(9),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  badgeText: {
    color: "#fff",
    fontSize: scale(11),
    fontWeight: "700",
    lineHeight: scale(12),
  },
});
