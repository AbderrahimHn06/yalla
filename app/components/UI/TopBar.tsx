import { ChevronLeft, X } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Colors } from "../../types/types";
import { scale } from "../../lib/scale";

type Props = {
  title?: string;
  onBack: () => void;
  isSearchFocused: boolean;
  onBackToMap?: () => void;
  colors: Colors;
};

export const TopBar: React.FC<Props> = ({
  title = "Set Location",
  onBack,
  isSearchFocused,
  onBackToMap,
  colors,
}) => {
  return (
    <View style={[styles.topBar]}>
      <TouchableOpacity style={styles.topBarLeft} onPress={onBack}>
        <ChevronLeft size={22} color={colors.gray900} />
      </TouchableOpacity>

      <Text style={[styles.topBarTitle, { color: colors.gray900 }]}>
        {title}
      </Text>

      <View style={styles.topBarRight}>
        {isSearchFocused ? (
          <TouchableOpacity
            onPress={onBackToMap}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={[
              styles.iconBtn,
              { backgroundColor: colors.gray50, borderColor: colors.gray200 },
            ]}
            accessibilityLabel="Back to map"
          >
            <X size={16} color={colors.primary} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topBar: {
    height: scale(56),
    paddingHorizontal: scale(12),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 20,
  },
  topBarLeft: { width: scale(40), alignItems: "flex-start" },
  topBarTitle: { fontSize: scale(16), fontWeight: "700" },
  topBarRight: { width: scale(80), alignItems: "flex-end" },
  iconBtn: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
});
