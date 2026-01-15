// NotificationsModal.improved.tsx
// Improved styling, smoother animations, and inline comments explaining performance hooks.

import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import {
  Box,
  CheckCircle,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
  Dimensions,
  Easing,
  FlatList,
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  useWindowDimensions,
  View,
} from "react-native";
import {
  GestureHandlerRootView,
  Swipeable,
} from "react-native-gesture-handler";

/* ---------------------------
 Types
----------------------------*/
export type NotificationType =
  | "order_placed"
  | "preparing"
  | "on_way"
  | "driver_arrived"
  | "special_offer";

export type NotificationItem = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string | number | Date;
  read?: boolean;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  notifications?: NotificationItem[];
  onDeleteNotification?: (id: string) => void;
  onPressNotification?: (item: NotificationItem) => void;
  onMarkAllRead?: () => void;
};

/* ---------------------------
 Constants & Helpers
----------------------------*/
const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scale = (size: number) => Math.round((SCREEN_WIDTH / 375) * size);
const UNDO_TIMEOUT_MS = 3000;

// Enable LayoutAnimation on Android for smooth list removals
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  // short comment: enables native layout animations on Android which improves removal/add animations
  // This affects how item deletions animate visually.
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/* ---------------------------
 Component
----------------------------*/
const NotificationsModal: React.FC<Props> = ({
  visible,
  onClose,
  notifications = [],
  onDeleteNotification,
  onPressNotification,
  onMarkAllRead,
}) => {
  // Theme pulled from context for colors.
  const theme = React.useContext(ThemeContext);
  const colors = useMemo(
    () =>
      theme?.colors ?? {
        primary: "#001CE1",
        secondary: "#FF6D00",
        success: "#00C853",
        gray50: "#F9FAFB",
        gray100: "#F3F4F6",
        gray200: "#E5E7EB",
        gray800: "#1F2937",
        gray900: "#111827",
      },
    [theme]
  );

  // Local copy of notifications to allow optimistic UI changes (deletion + undo)
  const [localNotifications, setLocalNotifications] =
    useState<NotificationItem[]>(notifications);

  // Stores last deleted item so user can undo.
  const [lastDeleted, setLastDeleted] = useState<{
    item: NotificationItem;
    timeoutId: number | null;
  } | null>(null);

  // refs to active Swipeable rows so we can programmatically close them.
  const swipeableRefs = useRef(new Map<string, Swipeable | null>());

  // Animations for modal card: translateY (slide up), scale and opacity.
  const translateY = useRef(new Animated.Value(24)).current;
  const scaleAnim = useRef(new Animated.Value(0.98)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  // window dimensions used to cap modal height
  const window = useWindowDimensions();
  const cardHeight = useMemo(
    () => Math.min(window.height * 0.78, 720),
    [window]
  );

  // pending finalize map keeps timeouts for each deleted id so we can cancel when undoing.
  // short comment: using a ref avoids re-renders when timeouts change and improves performance.
  const pendingFinalizeRef = useRef(new Map<string, number>());

  // Keep localNotifications in sync with incoming props. This is intentionally simple to reflect prop changes.
  // short comment: updates local state when parent provides a new notifications array; affects displayed list.
  useEffect(() => {
    setLocalNotifications(notifications);
  }, [notifications]);

  /* ---------------------------
   Modal open/close animations
   - smoother entrance: fade + translateY + spring-scale for a subtle bounce
   - smoother exit: parallel timing animations
   short comment: controls the modal appearance; affects the perceived responsiveness of opening/closing.
  ----------------------------*/
  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 9,
          tension: 120,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 260,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 160,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.98,
          duration: 160,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 24,
          duration: 180,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start(() => {
        // clear pending timeouts when modal fully closes
        pendingFinalizeRef.current.forEach((id) => clearTimeout(id));
        pendingFinalizeRef.current.clear();
        setLastDeleted(null);
      });
    }
  }, [visible, opacityAnim, scaleAnim, translateY]);

  /* ---------------------------
   Utility: timeAgo
   - memoized callback so it doesn't re-create on each render; affects render performance.
  ----------------------------*/
  const timeAgo = useCallback((t: NotificationItem["time"]) => {
    const d = typeof t === "string" || typeof t === "number" ? new Date(t) : t;
    const diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return `${diff} sec ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    return `${Math.floor(diff / 86400)} day${
      Math.floor(diff / 86400) > 1 ? "s" : ""
    } ago`;
  }, []);

  /* ---------------------------
   Icon renderer
   - memoized because icons are pure and depend only on colors.
   - affects re-rendering of list items.
  ----------------------------*/
  const renderIcon = useCallback(
    (type: NotificationType, size = scale(18)) => {
      switch (type) {
        case "order_placed":
          return <ShoppingCart size={size} color={colors.primary} />;
        case "preparing":
          return <Box size={size} color={colors.primary} />;
        case "on_way":
          return <Truck size={size} color={colors.primary} />;
        case "driver_arrived":
          return <CheckCircle size={size} color={colors.success} />;
        case "special_offer":
          return <Tag size={size} color={colors.secondary} />;
        default:
          return <X size={size} color={colors.primary} />;
      }
    },
    [colors]
  );

  /* ---------------------------
   Delete logic
   - uses LayoutAnimation for smooth removal animation
   - uses a pendingFinalizeRef so we perform onDeleteNotification after undo window
   - callbacks are memoized to avoid re-creating on each render
   - affects UX when deleting and undoing notifications
  ----------------------------*/
  const handleSwipeToDelete = useCallback(
    (item: NotificationItem) => {
      // trigger a native layout animation for smooth removal
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

      // optimistic removal from local state
      setLocalNotifications((prev) => prev.filter((n) => n.id !== item.id));

      // close any open swipeable row for this item
      const row = swipeableRefs.current.get(item.id);
      row?.close?.();

      // finalize deletion after UNDO_TIMEOUT_MS unless user undoes
      const finalizeTimeout = setTimeout(() => {
        onDeleteNotification?.(item.id);
        pendingFinalizeRef.current.delete(item.id);
        setLastDeleted(null);
      }, UNDO_TIMEOUT_MS);

      pendingFinalizeRef.current.set(item.id, Number(finalizeTimeout));

      // set lastDeleted to show undo banner
      const undoTimeout = setTimeout(() => {
        // hide undo UI after the same delay (visual only)
        setLastDeleted(null);
      }, UNDO_TIMEOUT_MS);

      setLastDeleted({ item, timeoutId: Number(undoTimeout) });
    },
    [onDeleteNotification]
  );

  const handleUndoDelete = useCallback(() => {
    if (!lastDeleted) return;

    const id = lastDeleted.item.id;
    const pending = pendingFinalizeRef.current.get(id);
    if (pending) {
      clearTimeout(pending);
      pendingFinalizeRef.current.delete(id);
    }

    if (lastDeleted.timeoutId) clearTimeout(lastDeleted.timeoutId);

    // re-insert item at top and animate layout
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setLocalNotifications((prev) => [lastDeleted.item, ...prev]);
    setLastDeleted(null);
  }, [lastDeleted]);

  const handleClose = useCallback(() => {
    // finalize all pending deletes immediately when user closes the modal
    pendingFinalizeRef.current.forEach((tid, id) => {
      clearTimeout(tid);
      onDeleteNotification?.(id);
    });
    pendingFinalizeRef.current.clear();
    setLastDeleted(null);
    onClose();
  }, [onClose, onDeleteNotification]);

  /* ---------------------------
   Notification row component
   - memoized functional component to avoid re-render when unrelated rows update
   - short comment: improves list rendering performance by preventing unnecessary re-renders of unchanged rows
  ----------------------------*/
  const NotificationRow = useCallback(
    ({ item }: { item: NotificationItem }) => {
      return (
        <Swipeable
          ref={(ref) => swipeableRefs.current.set(item.id, ref)}
          renderRightActions={() => (
            <View style={styles.rightActionContainer}>
              <TouchableOpacity
                style={[styles.deleteButton, { backgroundColor: "#ef4444" }]}
                onPress={() => handleSwipeToDelete(item)}
              >
                <Trash2 size={scale(16)} color="#fff" />
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        >
          <TouchableOpacity
            activeOpacity={0.75}
            style={[styles.notificationRow, { borderColor: colors.gray100 }]}
            onPress={() => onPressNotification?.(item)}
            accessibilityRole="button"
            accessibilityLabel={`Notification: ${item.title}`}
          >
            <View style={styles.iconWrap}>{renderIcon(item.type)}</View>

            <View style={styles.texts}>
              <Text
                style={[styles.title, { color: colors.gray900 }]}
                numberOfLines={1}
              >
                {item.title}
              </Text>
              <Text
                style={[styles.message, { color: colors.gray800 }]}
                numberOfLines={2}
              >
                {item.message}
              </Text>
              <Text style={[styles.timeText, { color: colors.gray800 }]}>
                {timeAgo(item.time)}
              </Text>
            </View>
          </TouchableOpacity>
        </Swipeable>
      );
    },
    [colors, handleSwipeToDelete, onPressNotification, renderIcon, timeAgo]
  );

  // memoize renderItem to keep stable reference between renders
  const renderItem = useCallback(
    ({ item }: { item: NotificationItem }) => <NotificationRow item={item} />,
    [NotificationRow]
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        {/* backdrop: dismisses modal when pressed */}
        <Pressable style={styles.backdrop} onPress={handleClose} />

        <Animated.View
          style={[
            styles.card,
            {
              height: cardHeight,
              backgroundColor: colors.gray50,
              borderColor: colors.gray100,
              transform: [{ translateY }, { scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <Text style={[styles.headerTitle, { color: colors.gray900 }]}>
              Notifications
            </Text>

            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={onMarkAllRead}
                style={styles.headerButton}
              >
                <Text
                  style={[styles.headerButtonText, { color: colors.primary }]}
                >
                  Mark all read
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleClose}
                style={styles.iconClose}
                accessibilityLabel="Close notifications"
              >
                <X size={scale(18)} color={colors.gray800} />
              </TouchableOpacity>
            </View>
          </View>

          <FlatList
            data={localNotifications}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
            keyboardShouldPersistTaps="handled"
          />

          {/* Undo banner: animated for smooth entrance/exit */}
          {lastDeleted && (
            <AnimatedUndoBanner
              item={lastDeleted.item}
              onUndo={handleUndoDelete}
              colors={colors}
            />
          )}
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
};

export default React.memo(NotificationsModal);

/* ---------------------------
 Animated undo banner component
 - small component extracted to keep modal tidy
 - uses Animated for fade/slide subtlety
----------------------------*/
const AnimatedUndoBanner: React.FC<{
  item: NotificationItem;
  onUndo: () => void;
  colors: any;
}> = ({ item, onUndo, colors }) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
    return () => {
      anim.stopAnimation();
    };
  }, [anim]);

  return (
    <Animated.View
      style={[
        styles.undoContainer,
        {
          transform: [
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [10, 0],
              }),
            },
          ],
          opacity: anim,
          backgroundColor: colors.gray900,
        },
      ]}
    >
      <Text style={[styles.undoText, { color: "#fff" }]}>
        Deleted {`"${item.title}"`}
      </Text>
      <TouchableOpacity onPress={onUndo} accessibilityRole="button">
        <Text style={[styles.undoButtonText, { color: "#fff" }]}>UNDO</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

/* ---------------------------
 Styles
----------------------------*/
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(12,12,12,0.45)",
  },
  card: {
    position: "absolute",
    left: 16,
    right: 16,
    top: "12%",
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    elevation: 18,
    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
  },
  headerRow: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: scale(16),
    fontWeight: "700",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerButtonText: {
    fontSize: scale(13),
    fontWeight: "600",
  },
  iconClose: {
    marginLeft: 8,
    padding: 6,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 92, // leave room for undo banner
  },
  notificationRow: {
    flexDirection: "row",
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "flex-start",
    backgroundColor: "transparent",
  },
  iconWrap: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  texts: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontWeight: "700",
    fontSize: 14,
  },
  message: {
    opacity: 0.95,
    marginTop: 6,
    fontSize: 13,
  },
  timeText: {
    opacity: 0.6,
    fontSize: 12,
    marginTop: 8,
  },
  rightActionContainer: {
    justifyContent: "center",
    paddingRight: 12,
    height: "100%",
  },
  deleteButton: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteText: {
    color: "#fff",
    marginTop: 6,
    fontWeight: "700",
    fontSize: 12,
  },
  undoContainer: {
    position: "absolute",
    bottom: 12,
    left: 16,
    right: 16,
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  undoText: {
    color: "#fff",
  },
  undoButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  headerButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
});
