// Orders.tsx
import { useRouter } from "expo-router";
import React, { useContext, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ThemeContext } from "../lib/providers/ThemeProvider";

import OrderCard from "../components/UI/OrderCard";

type Order = {
  id: string;
  restaurant: string;
  itemsCount: number;
  total: string;
  datetime: string;
  status: string;
};

const Orders = () => {
  const router = useRouter();
  // If you want to see the empty screen, replace the array below with [].
  const initialOrders: Order[] = [
    {
      id: "1",
      restaurant: "Burger Palace",
      itemsCount: 1,
      total: "3600Da",
      datetime: "Jan 11, 08:41 PM",
      status: "Order Received",
    },
  ];

  const [orders] = useState<Order[]>(initialOrders);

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

  if (orders.length === 0) {
    // Empty state
    return (
      <View style={[styles.container, { backgroundColor: colors.gray50 }]}>
        <Text style={[styles.header, { color: colors.gray900 }]}>
          My Orders
        </Text>

        <View style={styles.emptyWrap}>
          <View style={styles.iconCircle}>
            <View style={styles.boxIcon} />
          </View>

          <Text style={[styles.emptyTitle, { color: colors.gray800 }]}>
            No orders yet
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.gray800 }]}>
            Start ordering to see your order history here
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={[styles.ctaButton, { backgroundColor: colors.secondary }]}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={styles.ctaText}>Browse Restaurants</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Orders list state
  return (
    <View style={[styles.container, { backgroundColor: colors.gray50 }]}>
      <Text style={[styles.header, { color: colors.gray900 }]}>My Orders</Text>

      <FlatList<Order>
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <OrderCard item={item} />}
      />
    </View>
  );
};

export default Orders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 18,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    paddingHorizontal: 18,
    marginBottom: 12,
  },

  // Empty state
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 60,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  boxIcon: {
    width: 40,
    height: 30,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 4,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 42,
    marginBottom: 18,
    opacity: 0.8,
  },
  ctaButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 26,
    marginTop: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  ctaText: {
    color: "#fff",
    fontWeight: "700",
  },

  // Orders list
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 12,
  },
});
