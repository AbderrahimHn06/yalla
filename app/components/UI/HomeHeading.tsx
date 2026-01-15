// HomeHeading.tsx
import NotificationsModal from "@/app/components/UI/NotificationsModal";
import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useRouter } from "expo-router";
import { Bell, ChevronDown, MapPin } from "lucide-react-native";
import React, { useCallback, useContext, useMemo, useState } from "react";
import {
  Dimensions,
  PixelRatio,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Types
type NotificationType =
  | "order_placed"
  | "preparing"
  | "on_way"
  | "driver_arrived"
  | "special_offer";

type NotificationItem = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string | number | Date;
  read?: boolean;
};

// Constants

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    type: "order_placed",
    title: "Order Placed",
    message: "You placed an order at Burger Palace.",
    time: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    read: false,
  },
  {
    id: "n2",
    type: "on_way",
    title: "Order On The Way",
    message: "Your order from Burger Palace is arriving in 15 mins!",
    time: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
  },
  {
    id: "n3",
    type: "preparing",
    title: "Preparing Your Order",
    message: "Sushi Master is preparing your delicious order.",
    time: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: true,
  },
  {
    id: "n4",
    type: "driver_arrived",
    title: "Driver Arrived",
    message: "Your delivery driver has arrived to pick up your order.",
    time: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: true,
  },
  {
    id: "n5",
    type: "special_offer",
    title: "Flash Sale! 🔥",
    message: "Get 40% off on all orders above $30. Use code: YALLA40",
    time: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: false,
  },
];

/** scale helper */
const scale = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((SCREEN_WIDTH / 375) * size));

const HomeHeading: React.FC = () => {
  const router = useRouter();
  const theme = useContext(ThemeContext);

  /** ✅ FIX: memoized colors (prevents hook dependency warnings) */
  const colors = useMemo(
    () =>
      theme?.colors ?? {
        primary: "#001CE1",
        secondary: "#FF6D00",
        gray50: "#F9FAFB",
        gray100: "#F3F4F6",
        gray200: "#E5E7EB",
        gray800: "#1F2937",
        gray900: "#111827",
      },
    [theme]
  );

  /** modal state */
  const [notificationsVisible, setNotificationsVisible] = useState(false);

  /** ===== handlers (extracted) ===== */
  const handleSetLocationPress = useCallback(() => {
    router.push("/(other)/SetLocation");
  }, [router]);

  const handleOpenNotifications = useCallback(() => {
    setNotificationsVisible(true);
  }, []);

  const handleCloseNotifications = useCallback(() => {
    setNotificationsVisible(false);
  }, []);

  return (
    <>
      <View style={styles.container}>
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

        {/* Right: notifications */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.bellButton}
          onPress={handleOpenNotifications}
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
            <Text style={styles.badgeText}>{DEFAULT_NOTIFICATIONS.length}</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ===== Notifications Modal ===== */}
      <NotificationsModal
        visible={notificationsVisible}
        onClose={handleCloseNotifications}
        notifications={DEFAULT_NOTIFICATIONS}
      />
    </>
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
