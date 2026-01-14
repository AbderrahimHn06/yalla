import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { scale, SCREEN_WIDTH } from "../../lib/scale";
import type { Colors } from "../../types/types";

const MAP_HEIGHT = Math.round(Math.min(SCREEN_WIDTH * 0.65, 360));

type Props = {
  selectedAddress?: string | null;
  colors: Colors;
};

export const MapPreview: React.FC<Props> = ({ selectedAddress, colors }) => {
  return (
    <View
      style={[styles.mapPreview, { backgroundColor: colors.gray100 }]}
      accessible
      accessibilityLabel="Map preview"
    >
      <Text style={{ color: colors.gray800 }}>Map preview (placeholder)</Text>
      {selectedAddress ? (
        <Text style={{ marginTop: 8, color: colors.gray900 }}>
          Selected: {selectedAddress}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  mapPreview: {
    height: MAP_HEIGHT,
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: scale(16),
    marginBottom: scale(14),
    overflow: "hidden",
  },
});
