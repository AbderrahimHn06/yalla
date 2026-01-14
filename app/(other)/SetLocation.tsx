import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { Keyboard, Platform, StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import { AddressCard } from "../components/UI/AddressCard";
import { ConfirmButton } from "../components/UI/ConfirmButton";
import { CurrentLocationButton } from "../components/UI/CurrentLocationButton";
import { MapPreview } from "../components/UI/MapPreview";
import { SearchBar } from "../components/UI/SearchBar";
import { TopBar } from "../components/UI/TopBar";
import { useSetLocationLogic } from "../lib/hooks/useSetLocationLogic";

import { scale } from "../lib/scale";
import type { Address } from "../types/types";

const CONFIRM_HEIGHT = scale(72);

const SetLocation: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [isCurrentLocation, setIsCurrentLocation] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const router = useRouter();
  const inputRef = useRef<any>(null);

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

  const TOPBAR_HEIGHT = scale(56);

  const onConfirmLocation = useCallback(() => {
    console.log("Confirm location:", selectedAddress ?? "No selection");
  }, [selectedAddress]);

  const handleSelectAddress = useCallback(
    (id: string) => {
      onSelectAddress(id);
      setIsSearchFocused(false);
      setIsCurrentLocation(false);
      inputRef.current?.blur?.();
      Keyboard.dismiss();
    },
    [onSelectAddress]
  );

  const handleSubmitSearch = useCallback(() => {
    if (query && query.trim()) {
      onAddSearchedAddress(query);
      setIsSearchFocused(false);
      setIsCurrentLocation(false);
      inputRef.current?.blur?.();
      Keyboard.dismiss();
    }
  }, [query, onAddSearchedAddress]);

  const handleBackToMap = useCallback(() => {
    setIsSearchFocused(false);
    setIsCurrentLocation(false);
    inputRef.current?.blur?.();
    Keyboard.dismiss();
  }, []);

  return (
    <View style={[styles.page, { backgroundColor: colors.gray50 }]}>
      <TopBar
        onBack={() => router.back()}
        isSearchFocused={isSearchFocused}
        onBackToMap={handleBackToMap}
        colors={colors}
      />

      <View
        style={{
          position: "absolute",
          top: TOPBAR_HEIGHT + scale(8),
          left: scale(16),
          right: scale(16),
          zIndex: 60,
        }}
        pointerEvents="box-none"
      >
        <SearchBar
          inputRef={inputRef}
          query={query}
          setQuery={setQuery}
          onSubmit={handleSubmitSearch}
          onFocus={() => setIsSearchFocused(true)}
          colors={colors}
        />
      </View>

      <KeyboardAwareScrollView
        bounces={false}
        overScrollMode="never"
        alwaysBounceVertical={false}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: TOPBAR_HEIGHT + scale(24),
          paddingBottom: CONFIRM_HEIGHT + scale(16),
        }}
      >
        {!isSearchFocused && (
          <MapPreview selectedAddress={selectedAddress} colors={colors} />
        )}

        {!isSearchFocused && (
          <CurrentLocationButton
            onPress={() => {
              onUseCurrentLocation();
              setIsCurrentLocation(true);
            }}
            isActive={isCurrentLocation}
            colors={colors}
          />
        )}

        <Text style={[styles.sectionLabel, { color: colors.gray800 }]}>
          RECENT ADDRESSES
        </Text>

        {filteredAddresses.length === 0 ? (
          <Text style={{ color: colors.gray800, marginHorizontal: scale(16) }}>
            No recent addresses
          </Text>
        ) : (
          filteredAddresses.map((item: Address) => (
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
          <ConfirmButton
            onPress={onConfirmLocation}
            color={colors.secondary ?? "#FF6D00"}
          />
        </View>
      )}
    </View>
  );
};

export default SetLocation;

const styles = StyleSheet.create({
  page: { flex: 1 },
  sectionLabel: {
    fontSize: scale(12),
    marginTop: scale(6),
    marginBottom: scale(8),
    marginHorizontal: scale(16),
    fontWeight: "600",
  },
  confirmWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: Platform.select ? Platform.select({ ios: 24, android: 14 }) : 14,
    alignItems: "center",
    pointerEvents: "box-none",
  },
});
