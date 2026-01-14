// SetLocation.refactored.enhanced.tsx
// Enhanced UI/UX for SetLocation
// - Replaces "Back to Map" text with a compact icon button (right top)
// - Adds TextInput ref so we can blur the input programmatically when leaving search
// - Blurs input when: tapping the Back-to-Map icon, selecting an address, or submitting search
// - Improves search clear button visual and hit area
// - Small style polishing (elevation, rounded icon backgrounds, better spacing & accessibility)

import { useRouter } from "expo-router";
import {
  ChevronLeft,
  MapPin,
  Navigation2,
  Search,
  X,
} from "lucide-react-native";
import React, {
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Alert,
  Dimensions,
  Keyboard,
  PixelRatio,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { ThemeContext } from "../lib/providers/ThemeProvider";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scale = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((SCREEN_WIDTH / 375) * size));

const MAP_HEIGHT = Math.round(Math.min(SCREEN_WIDTH * 0.65, 360));
const CONFIRM_HEIGHT = scale(72);

type Address = { id: string; address: string };

const useSetLocationLogic = (
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>,
  setSelectedAddress: React.Dispatch<React.SetStateAction<string | null>>,
  selectedId?: string | null
) => {
  const themeCtx = useContext(ThemeContext);
  const fallbackColors = {
    primary: "#001CE1",
    secondary: "#FF6D00",
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray800: "#1F2937",
    gray900: "#111827",
  };
  const colors = themeCtx?.colors ?? fallbackColors;

  const [query, setQuery] = useState<string>("");

  const [recentAddresses, setRecentAddresses] = useState<Address[]>(() => [
    { id: "r1", address: "123 Main Street, Algiers, DZ 16000" },
    { id: "r2", address: "456 Office Park, Algiers, DZ 16001" },
    { id: "r3", address: "789 Corner Ave, Algiers, DZ 16002" },
  ]);

  const onSelectAddress = useCallback(
    (id: string) => {
      const found = recentAddresses.find((r) => r.id === id);
      if (found) {
        setSelectedId(id);
        setSelectedAddress(found.address);
      }
    },
    [recentAddresses, setSelectedAddress, setSelectedId]
  );

  const onRemoveAddress = useCallback(
    (id: string) => {
      setRecentAddresses((prev) => prev.filter((a) => a.id !== id));
      if (selectedId === id) {
        setSelectedId(null);
        setSelectedAddress(null);
      }
    },
    [selectedId, setSelectedAddress, setSelectedId]
  );

  const onUseCurrentLocation = useCallback(() => {
    const geolocationAvailable =
      typeof navigator !== "undefined" &&
      // @ts-ignore
      navigator.geolocation &&
      // @ts-ignore
      typeof navigator.geolocation.getCurrentPosition === "function";

    if (!geolocationAvailable) {
      Alert.alert(
        "Location unavailable",
        "Could not access device location. Make sure location services and permissions are enabled."
      );
      return;
    }

    // @ts-ignore runtime navigator
    navigator.geolocation.getCurrentPosition(
      (pos: any) => {
        const { latitude, longitude } = pos.coords ?? {};
        const addrText = `Current location (lat: ${latitude.toFixed(
          5
        )}, lng: ${longitude.toFixed(5)})`;
        const id = `${Date.now()}`;
        const newAddr: Address = { id, address: addrText };

        setRecentAddresses((prev) => [
          newAddr,
          ...prev.filter((a) => a.address !== newAddr.address),
        ]);

        setSelectedId(null);
        setSelectedAddress(newAddr.address);
      },
      (err: any) => {
        console.warn("Geolocation error:", err);
        Alert.alert(
          "Location error",
          err?.message ??
            "Unable to obtain current location. Check permissions and try again."
        );
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 10000 }
    );
  }, [setSelectedAddress, setSelectedId]);

  const onAddSearchedAddress = useCallback(
    (addr: string) => {
      if (!addr || !addr.trim()) return;
      const id = `${Date.now()}`;
      const newAddr: Address = { id, address: addr.trim() };
      setRecentAddresses((prev) => [
        newAddr,
        ...prev.filter((a) => a.address !== newAddr.address),
      ]);
      setSelectedId(id);
      setSelectedAddress(newAddr.address);
      setQuery("");
    },
    [setSelectedAddress, setSelectedId]
  );

  const filteredAddresses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return recentAddresses;
    return recentAddresses.filter((r) => r.address.toLowerCase().includes(q));
  }, [query, recentAddresses]);

  return {
    colors,
    recentAddresses,
    filteredAddresses,
    query,
    setQuery,
    onSelectAddress,
    onRemoveAddress,
    onUseCurrentLocation,
    onAddSearchedAddress,
  };
};

const AddressCard: React.FC<{
  item: Address;
  selected: boolean;
  onPress: (id: string) => void;
  onRemove: (id: string) => void;
  colors: any;
}> = React.memo(
  ({ item, selected, onPress, onRemove, colors }) => {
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
  },
  (prev, next) =>
    prev.item.id === next.item.id && prev.selected === next.selected
);
AddressCard.displayName = "AddressCard";

const SetLocation: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [isCurrentLocation, setIsCurrentLocation] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const router = useRouter();

  const inputRef = useRef<TextInput | null>(null);

  const {
    colors,
    filteredAddresses,
    query,
    setQuery,
    onSelectAddress,
    onRemoveAddress,
    onUseCurrentLocation,
    onAddSearchedAddress,
  } = useSetLocationLogic(setSelectedId, setSelectedAddress, selectedId);

  const TOPBAR_HEIGHT = scale(56) + (Platform.OS === "ios" ? scale(10) : 0);
  const SEARCH_WRAPPER_PADDING = scale(16);
  const SEARCH_HEIGHT = scale(24);

  const onConfirmLocation = useCallback(() => {
    console.log("Confirm location:", selectedAddress ?? "No selection");
  }, [selectedAddress]);

  const handleSelectAddress = useCallback(
    (id: string) => {
      onSelectAddress(id);
      // exit search-focused mode so map/confirm become visible
      setIsSearchFocused(false);
      setIsCurrentLocation(false);
      // blur keyboard/input when returning to map
      inputRef.current?.blur();
      Keyboard.dismiss();
    },
    [onSelectAddress]
  );

  const handleSubmitSearch = useCallback(() => {
    if (query && query.trim()) {
      onAddSearchedAddress(query);
      setIsSearchFocused(false);
      setIsCurrentLocation(false);
      inputRef.current?.blur();
      Keyboard.dismiss();
    }
  }, [query, onAddSearchedAddress]);

  // Back-to-map icon handler (right-top). Blurs input and returns to map view.
  const handleBackToMap = useCallback(() => {
    setIsSearchFocused(false);
    setIsCurrentLocation(false);
    inputRef.current?.blur();
    Keyboard.dismiss();
  }, []);

  return (
    <View style={[styles.page, { backgroundColor: colors.gray50 }]}>
      <View style={[styles.topBar]}>
        <TouchableOpacity
          style={styles.topBarLeft}
          onPress={() => router.back()}
        >
          <ChevronLeft size={22} color={colors.gray900} />
        </TouchableOpacity>

        <Text style={[styles.topBarTitle, { color: colors.gray900 }]}>
          Set Location
        </Text>

        <View style={styles.topBarRight}>
          {isSearchFocused ? (
            <TouchableOpacity
              onPress={handleBackToMap}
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

      <View
        style={{
          position: "absolute",
          top: TOPBAR_HEIGHT + scale(8),
          left: SEARCH_WRAPPER_PADDING,
          right: SEARCH_WRAPPER_PADDING,
          zIndex: 60,
        }}
        pointerEvents="box-none"
      >
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: colors.gray50,
              borderColor: colors.gray50,
              ...Platform.select({
                ios: {
                  shadowColor: "#000",
                  shadowOpacity: 0.06,
                  shadowOffset: { width: 0, height: 6 },
                  shadowRadius: 12,
                },
                android: { elevation: 2 },
              }),
            },
          ]}
        >
          <View style={styles.searchIconWrap}>
            <Search size={18} color={colors.gray800} />
          </View>

          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search address"
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => {
              // Keep search mode until explicit Back-to-Map press
            }}
            onSubmitEditing={handleSubmitSearch}
            placeholderTextColor={colors.gray800}
            accessibilityLabel="Search address input"
          />

          {query ? (
            <TouchableOpacity
              onPress={() => setQuery("")}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              style={styles.clearBtn}
              accessibilityLabel="Clear search"
            >
              <X size={14} color={colors.gray800} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <KeyboardAwareScrollView
        bounces={false}
        overScrollMode="never"
        alwaysBounceVertical={false}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: TOPBAR_HEIGHT + SEARCH_HEIGHT + scale(4),
          paddingBottom: CONFIRM_HEIGHT + scale(16),
        }}
      >
        {!isSearchFocused && (
          <View
            style={[styles.mapPreview, { backgroundColor: colors.gray100 }]}
            accessible
            accessibilityLabel="Map preview"
          >
            <Text style={{ color: colors.gray800 }}>
              Map preview (placeholder)
            </Text>
            {selectedAddress ? (
              <Text style={{ marginTop: 8, color: colors.gray900 }}>
                Selected: {selectedAddress}
              </Text>
            ) : null}
          </View>
        )}

        {!isSearchFocused && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              onUseCurrentLocation();
              setIsCurrentLocation(true);
            }}
            style={[
              styles.currentLocationButton,
              {
                backgroundColor: colors.gray100,
                ...(isCurrentLocation && {
                  shadowColor: colors.primary,
                  shadowOpacity: 0.25,
                  shadowOffset: { width: 0, height: 4 },
                  shadowRadius: 8,
                  elevation: 4,
                }),
              },
            ]}
          >
            <View
              style={[
                styles.currentLeft,
                { borderColor: colors.gray200, backgroundColor: colors.gray50 },
              ]}
            >
              <Navigation2 size={20} color={colors.primary} />
            </View>

            <View style={styles.currentBody}>
              <Text style={[styles.currentTitle, { color: colors.gray900 }]}>
                Use Current Location
              </Text>
              <Text style={[styles.currentSub, { color: colors.gray800 }]}>
                Find restaurants near you
              </Text>
            </View>

            <ChevronLeft
              size={20}
              color={colors.gray800}
              style={{ transform: [{ rotate: "180deg" }] }}
            />
          </TouchableOpacity>
        )}

        <Text style={[styles.sectionLabel, { color: colors.gray800 }]}>
          RECENT ADDRESSES
        </Text>

        {filteredAddresses.length === 0 ? (
          <Text style={{ color: colors.gray800, marginHorizontal: scale(16) }}>
            No recent addresses
          </Text>
        ) : (
          filteredAddresses.map((item) => (
            <AddressCard
              key={item.id}
              item={item}
              selected={
                !isSearchFocused && !isCurrentLocation && selectedId === item.id
              }
              onPress={handleSelectAddress}
              onRemove={onRemoveAddress}
              colors={colors}
            />
          ))
        )}
      </KeyboardAwareScrollView>

      {!isSearchFocused && (
        <View
          pointerEvents="box-none"
          style={[styles.confirmWrap, { zIndex: 50 }]}
        >
          <TouchableOpacity
            activeOpacity={0.95}
            onPress={onConfirmLocation}
            style={[
              styles.confirmButtonSticky,
              { backgroundColor: colors.secondary ?? "#FF6D00" },
            ]}
          >
            <Text style={styles.confirmButtonText}>Confirm Location</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default SetLocation;

const styles = StyleSheet.create({
  page: { flex: 1 },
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

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    height: scale(48),
    borderRadius: scale(14),
    borderWidth: 0,
    paddingHorizontal: scale(12),
    gap: scale(8),
  },
  searchIconWrap: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
  },
  searchInput: {
    flex: 1,
    fontSize: scale(15),
    paddingVertical: 0,
    paddingHorizontal: 6,
    margin: 0,
    color: "#111",
  },
  clearBtn: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
  },

  mapPreview: {
    height: MAP_HEIGHT,
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: scale(16),
    marginBottom: scale(14),
    overflow: "hidden",
  },

  currentLocationButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: scale(12),
    padding: scale(12),
    marginHorizontal: scale(16),
    marginBottom: scale(12),
  },
  currentLeft: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
    borderWidth: 1,
  },
  currentBody: { flex: 1 },
  currentTitle: { fontSize: scale(14), fontWeight: "700" },
  currentSub: { fontSize: scale(12), marginTop: scale(2) },

  sectionLabel: {
    fontSize: scale(12),
    marginTop: scale(6),
    marginBottom: scale(8),
    marginHorizontal: scale(16),
    fontWeight: "600",
  },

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

  confirmWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: Platform.select({ ios: 24, android: 14 }),
    alignItems: "center",
    pointerEvents: "box-none",
  },
  confirmButtonSticky: {
    width: SCREEN_WIDTH - scale(32),
    borderRadius: scale(12),
    paddingVertical: scale(14),
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.12,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 16,
      },
      android: { elevation: 4 },
    }),
  },
  confirmButtonText: { color: "#fff", fontWeight: "700", fontSize: scale(16) },
});
