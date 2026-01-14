import { ChevronLeft, Navigation2 } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { scale } from "../../lib/scale";
import type { Colors } from "../../types/types";

type Props = {
  onPress: () => void;
  isActive?: boolean;
  colors: Colors;
};

export const CurrentLocationButton: React.FC<Props> = ({
  onPress,
  isActive,
  colors,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[
        styles.currentLocationButton,
        {
          backgroundColor: colors.gray100,
          ...(isActive && {
            shadowColor: colors.primary,
            shadowOpacity: 0.25,
            shadowOffset: { width: 0, height: 4 },
            shadowRadius: 8,
            elevation: 4,
          }),
        },
      ]}
    >
      <View
        style={[
          styles.currentLeft,
          { borderColor: colors.gray200, backgroundColor: colors.gray50 },
        ]}
      >
        <Navigation2 size={20} color={colors.primary} />
      </View>

      <View style={styles.currentBody}>
        <Text style={[styles.currentTitle, { color: colors.gray900 }]}>
          Use Current Location
        </Text>
        <Text style={[styles.currentSub, { color: colors.gray800 }]}>
          Find restaurants near you
        </Text>
      </View>

      <ChevronLeft
        size={20}
        color={colors.gray800}
        style={{ transform: [{ rotate: "180deg" }] }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  currentLocationButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: scale(12),
    padding: scale(12),
    marginHorizontal: scale(16),
    marginBottom: scale(12),
  },
  currentLeft: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
    borderWidth: 1,
  },
  currentBody: { flex: 1 },
  currentTitle: { fontSize: scale(14), fontWeight: "700" },
  currentSub: { fontSize: scale(12), marginTop: scale(2) },
});
