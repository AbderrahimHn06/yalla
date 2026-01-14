import { MapPin, X } from "lucide-react-native";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "../../lib/scale";
import type { Address, Colors } from "../../types/types";

type Props = {
  item: Address;
  selected: boolean;
  onPress: (id: string) => void;
  onRemove: (id: string) => void;
  colors: Colors;
};

const AddressCardComp: React.FC<Props> = ({
  item,
  selected,
  onPress,
  onRemove,
  colors,
}) => {
  return (
    <Pressable
      onPress={() => onPress(item.id)}
      style={({ pressed }) => [
        styles.addressCard,
        {
          backgroundColor: "#fff",
          borderColor: selected ? colors.primary : colors.gray200,
          opacity: pressed ? 0.9 : 1,
          ...(selected && {
            shadowColor: colors.primary,
            shadowOpacity: 0.25,
            shadowOffset: { width: 0, height: 4 },
            shadowRadius: 8,
            elevation: 4,
          }),
        },
      ]}
    >
      <View style={[styles.addrIcon, { backgroundColor: colors.gray50 }]}>
        <MapPin size={18} color={colors.primary} />
      </View>

      <View style={styles.addressBody}>
        <Text style={[styles.addressLine, { color: colors.gray900 }]}>
          {item.address}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => onRemove(item.id)}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        style={styles.addressRight}
        accessibilityLabel={`Remove address ${item.address}`}
      >
        <X size={18} color={colors.gray800} />
      </TouchableOpacity>
    </Pressable>
  );
};

export const AddressCard = React.memo(
  AddressCardComp,
  (prev, next) =>
    prev.item.id === next.item.id && prev.selected === next.selected
);

const styles = StyleSheet.create({
  addressCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: scale(12),
    padding: scale(12),
    marginBottom: scale(10),
    borderWidth: 1,
    marginHorizontal: scale(16),
  },
  addrIcon: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(10),
  },
  addressBody: { flex: 1 },
  addressLine: { fontSize: scale(14) },
  addressRight: { marginLeft: scale(8), padding: scale(6) },
});
