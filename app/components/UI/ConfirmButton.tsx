import React from "react";
import { Platform, StyleSheet, Text, TouchableOpacity } from "react-native";
import { scale, SCREEN_WIDTH } from "../../lib/scale";

type Props = {
  onPress: () => void;
  label?: string;
  color?: string;
};

export const ConfirmButton: React.FC<Props> = ({
  onPress,
  label = "Confirm Location",
  color = "#FF6D00",
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={onPress}
      style={[styles.confirmButtonSticky, { backgroundColor: color }]}
    >
      <Text style={styles.confirmButtonText}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  confirmButtonSticky: {
    width: SCREEN_WIDTH - scale(32),
    borderRadius: scale(12),
    paddingVertical: scale(14),
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 16,
      },
      android: { elevation: 4 },
    }),
  },
  confirmButtonText: { color: "#fff", fontWeight: "700", fontSize: scale(16) },
});
