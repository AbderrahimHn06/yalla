import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MapPin, XCircle } from "lucide-react-native";
import React, { useContext } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import StatusItem, { DetailRow } from "@/app/components/UI/StatusItem";

const OrderTrack = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const ctx = useContext(ThemeContext);

  const colors = ctx?.colors ?? {
    primary: "#001CE1",
    secondary: "#FF6D00",
    success: "#00C853",
    danger: "#DC2626",
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray800: "#1F2937",
    gray900: "#111827",
  };

  const handleCancelOrder = () => {
    Alert.alert("Cancel order", "Are you sure you want to cancel this order?", [
      { text: "No", style: "cancel" },
      {
        text: "Yes, cancel",
        style: "destructive",
        onPress: () => {
          // To do: dispatch the thunk to delete the order of id ${id}
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Tracking</Text>
      </View>

      {/* ETA */}
      <View style={styles.etaContainer}>
        <Text style={styles.etaLabel}>Estimated arrival</Text>
        <Text style={styles.etaValue}>25–35 min</Text>
      </View>

      {/* Map Icon */}
      <View style={[styles.mapContainer, { backgroundColor: colors.gray100 }]}>
        <MapPin size={42} color={colors.primary} />
        <Text style={[styles.mapText, { color: colors.gray800 }]}>
          Live tracking
        </Text>
      </View>

      {/* Content */}
      <ScrollView
        style={[styles.content, { backgroundColor: colors.gray50 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Order Status */}
        <Text style={[styles.sectionTitle, { color: colors.gray900 }]}>
          Order Status
        </Text>

        <StatusItem
          title="Order Received"
          description="Your order has been confirmed"
          active
          colors={colors}
        />
        <StatusItem
          title="Preparing"
          description="The restaurant is preparing your food"
          active
          colors={colors}
        />
        <StatusItem
          title="On the Way"
          description="Your driver is heading to you"
          colors={colors}
        />
        <StatusItem
          title="Delivered"
          description="Enjoy your meal!"
          colors={colors}
        />

        {/* Order Details */}
        <View style={[styles.detailsCard, { backgroundColor: colors.gray100 }]}>
          <Text style={[styles.sectionTitle, { color: colors.gray900 }]}>
            Order Details
          </Text>

          <DetailRow label="Order ID" value={`order-${id}`} />
          <DetailRow label="Restaurant" value="Burger Palace" />
          <DetailRow label="Total" value="3600 Da" highlight colors={colors} />
        </View>

        {/* Cancel Button */}
        <TouchableOpacity
          style={[styles.cancelButton, { backgroundColor: colors.gray200 }]}
          onPress={handleCancelOrder}
        >
          <XCircle size={20} color={colors.danger} />
          <Text style={[styles.cancelText, { color: colors.danger }]}>
            Cancel Order
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default OrderTrack;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  backText: {
    color: "#fff",
    fontSize: 20,
    marginRight: 12,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  etaContainer: {
    alignItems: "center",
    marginVertical: 16,
  },
  etaLabel: {
    color: "#E0E7FF",
    fontSize: 14,
  },
  etaValue: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
  },

  mapContainer: {
    height: 160,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  mapText: {
    color: "#6B7280",
  },

  content: {
    marginTop: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  detailsCard: {
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  cancelButton: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "700",
  },
});
