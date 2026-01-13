import RecommendedBadge from "@/app/components/auth/RecommendedBadge";
import { ChevronRight } from "lucide-react-native";
import React, { memo } from "react";
import {
  Image,
  ImageSourcePropType,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

type Props = {
  label: string;
  logo: ImageSourcePropType;
  backgroundColor?: string;
  textColor?: string;
  onPress: () => void;
  style?: ViewStyle;
  rightElement?: React.ReactNode;
  recommended?: boolean; // show recommended badge under the label
  accessibilityLabel?: string;
};

const SocialAuthButton = ({
  label,
  logo,
  backgroundColor = "#fff",
  textColor = "#111",
  onPress,
  style,
  rightElement,
  recommended = false,
  accessibilityLabel,
}: Props) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor, opacity: pressed ? 0.88 : 1 },
        style,
      ]}
    >
      <View style={styles.left}>
        <View style={styles.logoContainer}>
          <Image source={logo} style={styles.logo} resizeMode="contain" />
        </View>

        {/* label + (optional) badge stack */}
        <View style={styles.labelContainer}>
          <Text style={[styles.label, { color: textColor }]} numberOfLines={1}>
            {label}
          </Text>

          {recommended ? (
            <View style={styles.recommendedWrapper}>
              <RecommendedBadge />
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.right}>
        {rightElement ? (
          rightElement
        ) : (
          <ChevronRight size={20} color={textColor} />
        )}
      </View>
    </Pressable>
  );
};

export default memo(SocialAuthButton);

const styles = StyleSheet.create({
  button: {
    height: 72, // slightly taller to accommodate badge if needed
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        elevation: 3,
      },
    }),
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1, // allow label to flow
  },
  logoContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.04,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
      },
      android: {
        elevation: 1,
      },
    }),
  },
  logo: {
    width: 28,
    height: 28,
  },
  labelContainer: {
    flexDirection: "column",
    justifyContent: "center",
    flexShrink: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    maxWidth: 220,
  },
  recommendedWrapper: {
    marginTop: 6,
    // Keep the badge aligned with label start
    alignSelf: "flex-start",
  },
  right: {
    marginLeft: 8,
  },
});
