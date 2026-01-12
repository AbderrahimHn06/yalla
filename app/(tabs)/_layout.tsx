import { Tabs, useRouter, useSegments } from "expo-router";
import { Home, ShoppingBag, User } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/* ---------------- Reusable Tab Icon ---------------- */
type TabIconProps = {
  focused: boolean;
  label: string;
  Icon: React.ElementType;
};

const TabIcon = ({ focused, label, Icon }: TabIconProps) => {
  return (
    <View style={styles.tabItem}>
      <Icon size={22} color={focused ? "#fff" : "#6B7280"} />
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
        {label}
      </Text>
    </View>
  );
};

/* ---------------- Floating Tab Bar Component ---------------- */
type TabName = "index" | "Orders" | "Profile";

const FloatingTabBar = ({
  activeIndex,
  setActiveIndex,
}: {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  const screenWidth = Dimensions.get("window").width;
  const horizontalPadding = 16 * 2 + 8 * 2; // left + right + paddingHorizontal
  const tabWidth = (screenWidth - horizontalPadding) / 3;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: activeIndex * tabWidth,
      useNativeDriver: true,
      friction: 8,
      tension: 100,
    }).start();
  }, [activeIndex, tabWidth, translateX]);

  const tabs: { name: TabName; label: string; Icon: React.ElementType }[] = [
    { name: "index", label: "Home", Icon: Home },
    { name: "Orders", label: "Orders", Icon: ShoppingBag },
    { name: "Profile", label: "Profile", Icon: User },
  ];

  const handlePress = (index: number, name: TabName) => {
    setActiveIndex(index);
    if (name === "index") router.push("/");
    else router.push(`/${name}`);
  };

  return (
    <View style={styles.tabBarContainer}>
      <Animated.View
        style={[
          styles.activeTabBackground,
          { width: tabWidth, transform: [{ translateX }] },
        ]}
      />
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => handlePress(index, tab.name)}
          style={[styles.tabTouchable, { width: tabWidth }]}
        >
          <TabIcon
            focused={activeIndex === index}
            label={tab.label}
            Icon={tab.Icon}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

/* ---------------- Layout ---------------- */
const Layout = () => {
  // keep local activeIndex state for UI/animation
  const [activeIndex, setActiveIndex] = useState(0);

  // listen to route segments from expo-router
  const segments = useSegments();

  // tab names in the same order as UI
  const tabNames: TabName[] = ["index", "Orders", "Profile"];

  // whenever the route changes update activeIndex so the UI follows navigation
  useEffect(() => {
    const getIndexFromSegments = (segmentsArr: string[] | undefined) => {
      if (!segmentsArr || segmentsArr.length === 0) return 0;

      for (let i = segmentsArr.length - 1; i >= 0; i--) {
        const s = segmentsArr[i];
        if (!s) continue;

        const found = tabNames.findIndex(
          (name) => s === name || s.startsWith(name) || s.includes(name)
        );

        if (found !== -1) return found;
      }

      return 0;
    };

    setActiveIndex(getIndexFromSegments(segments));
  }, [segments]);

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: "none" },
        }}
      >
        <Tabs.Screen name="index" options={{ tabBarIcon: () => null }} />
        <Tabs.Screen name="Orders" options={{ tabBarIcon: () => null }} />
        <Tabs.Screen name="Profile" options={{ tabBarIcon: () => null }} />
      </Tabs>

      <FloatingTabBar
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </View>
  );
};

/* ---------------- Styles ---------------- */
const styles = StyleSheet.create({
  tabBarContainer: {
    position: "absolute",
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: "row",
    height: 60,
    backgroundColor: "#F8FAFC",
    borderRadius: 30,
    paddingHorizontal: 8,
    alignItems: "center",
    shadowColor: "#001CE1",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 5,
    direction: "ltr",
  },
  activeTabBackground: {
    position: "absolute",
    height: 50,
    borderRadius: 25,
    backgroundColor: "#001CE1",
    top: 5,
    left: 8,
    zIndex: 0,
  },
  tabTouchable: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  tabItem: {
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  tabLabelFocused: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default Layout;
