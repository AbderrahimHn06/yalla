import { BlurView } from "expo-blur";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Share2,
  ShoppingCart,
} from "lucide-react-native";
import React, { useContext, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { ThemeContext, ThemeProvider } from "../lib/providers/ThemeProvider";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export type Restaurant = {
  id: string;
  image: number; // require(...) returns a number in RN
  name: string;
  rating: number;
  reviews: number;
  deliveryPrice: number; // in cents (recommended)
  eta: string;
  tags: string[];
  menuImages: number[]; // array of require(...) images
};

// Fallback colors if ThemeContext is not provided
const defaultColors = {
  gray50: "#ffffff",
  gray100: "#f2f2f2",
  gray800: "#222222",
  gray900: "#111111",
  primary: "#0ea5e9",
};

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams();
  const restaurant: Restaurant = {
    id: id as string,
    image: require("../../assets/burger1.jpg"),
    name: "Burger Palace",
    rating: 4.8,
    reviews: 234,
    deliveryPrice: 240,
    eta: "20–30 min",
    tags: ["American", "Burgers", "Mexicane", "Tacos", "Fast Food"],
    menuImages: [
      require("../../assets/menu1.jpg"),
      require("../../assets/menu2.jpg"),
    ],
  }; // taking the restaurant from the fetching will handle every thing and stills the routing from the order button by id
  return (
    <ThemeProvider>
      <InnerRestaurant restaurant={restaurant} />
    </ThemeProvider>
  );
}

/* ---------------------------
   InnerRestaurant - main UI
   --------------------------- */
function InnerRestaurant({ restaurant }: { restaurant: Restaurant }) {
  const theme = useContext(ThemeContext);
  const router = useRouter();
  const colors = theme?.colors ?? defaultColors;
  const { width, height } = useWindowDimensions();

  // Carousel / preview state
  const [index, setIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState<number | "hidden">("hidden");

  // Animated values
  const scrollX = useRef(new Animated.Value(0)).current;
  const headerTranslate = useRef(new Animated.Value(-40)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  const carouselRef = useRef<any>(null);

  // Pan/drag for preview modal
  const panY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate header into view on mount
    Animated.spring(headerTranslate, {
      toValue: 0,
      useNativeDriver: true,
      speed: 12,
      bounciness: 8,
    }).start();
  }, [headerTranslate]);

  // Reset panY only AFTER modal unmounts to prevent snap-back flash
  useEffect(() => {
    if (previewIndex === "hidden") {
      panY.setValue(0);
    }
  }, [previewIndex, panY]);

  // PanResponder for modal drag-to-close
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 6,
      onPanResponderMove: Animated.event([null, { dy: panY }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, { dy, vy }) => {
        // If dragged far enough or fast enough -> close
        if (dy > 120 || vy > 1.1) {
          Animated.timing(panY, {
            toValue: 600,
            duration: 180,
            useNativeDriver: true,
          }).start(() => {
            // Do NOT reset panY here to avoid snap-back visual; let effect clear it.
            setPreviewIndex("hidden");
          });
        } else {
          // Otherwise snap back
          Animated.spring(panY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  // Carousel scroll handler
  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: true }
  );

  // Keep index in sync when user scrolls carousel (main horizontal)
  const onMomentumScrollEnd = (e: any) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndex(newIndex);
  };

  // Prev/Next controls for carousel
  const prev = () => {
    const newIndex =
      (index - 1 + restaurant.menuImages.length) % restaurant.menuImages.length;
    (carouselRef.current as any)?.scrollTo({
      x: newIndex * width,
      animated: true,
    });
    setIndex(newIndex);
  };
  const next = () => {
    const newIndex = (index + 1) % restaurant.menuImages.length;
    (carouselRef.current as any)?.scrollTo({
      x: newIndex * width,
      animated: true,
    });
    setIndex(newIndex);
  };

  // Button press handlers (animated scale)
  const onOrderPressIn = () => {
    alert("Order from " + restaurant.id + "th restaurant");
    Animated.spring(buttonScale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const onOrderPressOut = () =>
    Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.gray50 }]}>
      <StatusBar
        barStyle={theme?.theme === "dark" ? "light-content" : "dark-content"}
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 180 }}>
        {/* Banner */}
        <View style={styles.bannerWrapper}>
          <Image
            source={restaurant.image}
            style={[styles.bannerImage, { width }]}
            resizeMode="cover"
          />

          <Animated.View
            style={[
              styles.topActions,
              { transform: [{ translateY: headerTranslate }] },
            ]}
          >
            <TouchableOpacity
              style={[styles.iconButton, getShadow(colors)]}
              onPress={() => router.back()}
            >
              <ChevronLeft color={colors.gray900} size={20} />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.iconButton, getShadow(colors)]}>
              <Share2 color={colors.gray900} size={18} />
            </TouchableOpacity>
          </Animated.View>

          <View style={styles.heroInfoContainer}>
            <Text style={[styles.heroName, { color: colors.gray50 }]}>
              {restaurant.name}
            </Text>
            <Text style={[styles.heroMeta, { color: colors.gray100 }]}>
              ⭐ {restaurant.rating} • {restaurant.eta}
            </Text>
          </View>
        </View>

        {/* Info / tags */}
        <View style={styles.infoSection}>
          <View style={styles.tagsRow}>
            {restaurant.tags.map((tag) => (
              <View
                key={tag}
                style={[styles.tagPill, { backgroundColor: colors.gray100 }]}
              >
                <Text style={{ fontSize: 12, color: colors.gray800 }}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Horizontal carousel of images */}
        <View style={styles.carouselWrapper}>
          <Animated.ScrollView
            ref={(r) => (carouselRef.current = r)}
            horizontal
            pagingEnabled
            onScroll={onScroll}
            onMomentumScrollEnd={onMomentumScrollEnd}
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
          >
            {restaurant.menuImages.map((img, i) => (
              <TouchableOpacity
                key={i}
                activeOpacity={0.9}
                onPress={() => setPreviewIndex(i)}
                style={{ width, paddingHorizontal: 12 }}
              >
                <View
                  style={{
                    width: Math.max(0, width - 24),
                    borderRadius: 16,
                    overflow: "hidden",
                  }}
                >
                  <Image
                    source={img}
                    style={{
                      width: "100%",
                      height: 600,
                    }}
                    resizeMode="cover"
                  />
                </View>
              </TouchableOpacity>
            ))}
          </Animated.ScrollView>

          {/* Carousel arrows */}
          <TouchableOpacity
            style={[
              styles.carouselArrow,
              { left: 12, backgroundColor: `${colors.primary}33` },
            ]}
            onPress={prev}
          >
            <ArrowLeft color="#fff" size={20} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.carouselArrow,
              { right: 12, backgroundColor: `${colors.primary}33` },
            ]}
            onPress={next}
          >
            <ArrowRight color="#fff" size={20} />
          </TouchableOpacity>

          {/* Pagination */}
          <View style={styles.paginationBadgeAlt}>
            <Text style={styles.paginationTextAlt}>
              {index + 1} / {restaurant.menuImages.length}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Preview Modal (kept logically identical to original) */}
      <Modal
        visible={previewIndex !== "hidden"}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewIndex("hidden")}
      >
        <View style={{ flex: 1 }}>
          <BlurView
            intensity={90}
            tint="dark"
            style={StyleSheet.absoluteFill}
          />

          <Animated.ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentOffset={{
              x: (typeof previewIndex === "number" ? previewIndex : 0) * width,
              y: 0,
            }}
            contentContainerStyle={{
              alignItems: "center",
              justifyContent: "center",
              flexGrow: 1,
            }}
            {...panResponder.panHandlers}
            style={{ zIndex: 100 }}
          >
            {restaurant.menuImages.map((img, i) => (
              <Animated.View
                key={i}
                style={{
                  width,
                  height,
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 12,
                  transform: [{ translateY: panY }],
                }}
              >
                {/* Pressing the image closes the preview */}
                <Pressable
                  onPress={() => {
                    panY.setValue(0);
                    setPreviewIndex("hidden");
                  }}
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Image
                    source={img}
                    style={{
                      width: Math.min(width * 0.92, 900),
                      maxHeight: height * 0.78,
                      aspectRatio: 1,
                    }}
                    resizeMode="contain"
                  />
                </Pressable>
                <Text style={styles.swipeHint}>للإغلاق إسحب للأسفل</Text>
              </Animated.View>
            ))}
          </Animated.ScrollView>
        </View>
      </Modal>

      {/* Sticky order button — uses OrderButton component (below) */}
      <View style={[styles.footer, getShadow(colors)]} pointerEvents="box-none">
        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <OrderButton
            backgroundColor={colors.primary}
            onPressIn={onOrderPressIn}
            onPressOut={onOrderPressOut}
            onPress={() => {
              // TODO: wire to order flow / navigation
              console.log("Order button pressed");
            }}
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

function OrderButton({
  backgroundColor,
  onPressIn,
  onPressOut,
  onPress,
}: {
  backgroundColor: string | undefined;
  onPressIn?: () => void;
  onPressOut?: () => void;
  onPress?: () => void;
}) {
  return (
    <View style={orderStyles.wrapper}>
      {/* Blur behind the button so it stays readable over images.
          Using a light intensity keeps it subtle and performant. */}
      <View style={orderStyles.blurBackground} />

      {/* Semi-opaque fill + border gives stronger contrast on Android (where blur may differ). */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={onPress}
        style={[orderStyles.button, { backgroundColor }]}
        accessibilityRole="button"
        accessibilityLabel="Order from this restaurant"
      >
        <ShoppingCart color="#fff" size={18} />
        <Text style={orderStyles.orderText}>Order from this restaurant</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------------------------
   Shadows / Utilities
   --------------------------- */
function getShadow(colors: any) {
  // Keep shadow subtle and friendly for sticky bottom — iOS shadow and Android elevation
  return Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOpacity: 0.12,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
    },
    android: { elevation: 8 },
  });
}

/* ---------------------------
   Styles
   --------------------------- */
const styles = StyleSheet.create({
  safe: { flex: 1 },

  bannerWrapper: {
    width: "100%",
    height: Math.round((SCREEN_WIDTH * 9) / 16),
    backgroundColor: "#000",
  },
  bannerImage: { width: "100%", height: "100%" },

  topActions: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    zIndex: 20,
  },
  iconButton: {
    padding: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.9)",
  },

  heroInfoContainer: {
    position: "absolute",
    bottom: 16,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 12,
    borderRadius: 12,
  },
  heroName: {
    fontSize: 18,
    fontWeight: "800",
  },
  heroMeta: {
    fontSize: 12,
    marginTop: 4,
  },

  infoSection: {
    padding: 20,
  },
  tagsRow: {
    flexDirection: "row",
  },
  tagPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 8,
  },

  carouselWrapper: {
    width: "100%",
    height: "auto",
  },

  carouselArrow: {
    position: "absolute",
    top: "45%",
    padding: 12,
    borderRadius: 999,
  },

  paginationBadgeAlt: {
    position: "absolute",
    right: 12,
    bottom: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  paginationTextAlt: { fontSize: 12, fontWeight: "600", color: "#374151" },

  swipeHint: {
    color: "rgba(255,255,255,0.8)",
    marginTop: 12,
    fontSize: 14,
    fontWeight: "500",
  },

  footer: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
    padding: 12,
    borderRadius: 16,
  },
});

/* ---------------------------
   Order button styles (separate to emphasize component)
   --------------------------- */
const orderStyles = StyleSheet.create({
  wrapper: {
    // Keeps the button centered and allows the blur behind to overflow nicely
    alignItems: "center",
    justifyContent: "center",
  },
  blurBackground: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    borderRadius: 20,
    // ensure blur doesn't capture touches
    pointerEvents: "none",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 999,
    // top-only shadow to make it pop against content behind it
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.18,
        shadowRadius: 8,
      },
      android: {
        elevation: 12,
      },
    }),
    // slight border to increase contrast on busy backgrounds
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  orderText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 10,
  },
});
