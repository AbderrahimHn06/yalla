import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Order = {
  id: string;
  restaurant: string;
  itemsCount: number;
  total: string;
  datetime: string;
  status: string;
};

type OrderCardProps = {
  item: Order;
};

const OrderCard: React.FC<OrderCardProps> = ({ item }) => {
  const router = useRouter();
  const ctx = useContext(ThemeContext);
  const colors = ctx?.colors ?? {
    primary: "#001CE1",
    secondary: "#FF6D00",
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray800: "#1F2937",
    gray900: "#111827",
  };

  const handleTrackPress = () => {
    router.push({
      pathname: "/(orders)/order/[id]",
      params: { id: item.id },
    });
  };

  return (
    <View style={[styles.card, { backgroundColor: "#fff" }]}>
      <View style={styles.cardRow}>
        <View style={styles.cardLeft}>
          <Text style={[styles.restaurantName, { color: colors.gray900 }]}>
            {item.restaurant}
          </Text>
          <Text style={[styles.meta, { color: colors.gray800 }]}>
            {item.itemsCount} items · {item.total}
          </Text>
        </View>

        <View style={styles.cardRight}>
          <View
            style={[
              styles.statusPill,
              { backgroundColor: "#FFF4E6", borderColor: "#FFB66B" },
            ]}
          >
            <Text style={[styles.statusText, { color: colors.secondary }]}>
              {item.status}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <Text style={[styles.timeText, { color: colors.gray800 }]}>
          {item.datetime}
        </Text>

        <TouchableOpacity onPress={handleTrackPress}>
          <Text style={[styles.trackText, { color: colors.primary }]}>
            Track Order
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OrderCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    // shadow
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardLeft: {
    flex: 1,
  },
  cardRight: {
    marginLeft: 8,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  cardFooter: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeText: {
    fontSize: 12,
  },
  trackText: {
    fontSize: 13,
    fontWeight: "700",
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: "700",
  },
  meta: {
    marginTop: 6,
    fontSize: 13,
    color: "#6B7280",
  },
});
