import React, { useCallback, useContext, useMemo, useState } from "react";
import { Alert } from "react-native";
import type { Address, Colors } from "../../types/types";
import { ThemeContext } from "../providers/ThemeProvider";

type UseSetLocationLogicReturn = {
  colors: Colors;
  recentAddresses: Address[];
  filteredAddresses: Address[];
  query: string;
  setQuery: (q: string) => void;
  onSelectAddress: (id: string) => void;
  onRemoveAddress: (id: string) => void;
  onUseCurrentLocation: () => void;
  onAddSearchedAddress: (addr: string) => void;
};

export const useSetLocationLogic = (
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>,
  setSelectedAddress: React.Dispatch<React.SetStateAction<string | null>>,
  selectedId?: string | null
): UseSetLocationLogicReturn => {
  const themeCtx = useContext(ThemeContext);
  const fallbackColors: Colors = {
    primary: "#001CE1",
    secondary: "#FF6D00",
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray800: "#1F2937",
    gray900: "#111827",
  };
  const colors: Colors = (themeCtx?.colors as Colors) ?? fallbackColors;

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
      // @ts-ignore runtime navigator
      navigator.geolocation &&
      // @ts-ignore runtime navigator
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
