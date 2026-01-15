// MapPreview.tsx
import { BlurView } from "expo-blur";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { MapPin } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { PROVIDER_GOOGLE, Region } from "react-native-maps";
import { SCREEN_WIDTH, scale } from "../../lib/scale";
import type { Colors } from "../../types/types";

const MAP_HEIGHT = Math.round(Math.min(SCREEN_WIDTH * 0.65, 360));

type Props = {
  colors: Colors;
  selectedAddress?: string | null;
  isMounted: boolean;
};

export const MapPreview: React.FC<Props> = ({
  colors,
  selectedAddress,
  isMounted,
}) => {
  const mapRef = useRef<MapView | null>(null);
  const router = useRouter();

  const [region, setRegion] = useState<Region | null>(null);
  const [centerCoords, setCenterCoords] = useState({
    latitude: 0,
    longitude: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [isPicking, setIsPicking] = useState(false);

  // Convert selectedAddress to coordinates
  const geocodeAddress = async (address: string) => {
    try {
      const results = await Location.geocodeAsync(address);
      if (results.length > 0) {
        const { latitude, longitude } = results[0];
        const newRegion: Region = {
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        };
        setRegion(newRegion);
        setCenterCoords({ latitude, longitude });
        mapRef.current?.animateToRegion(newRegion, 500);
      }
    } catch (e) {
      console.warn("Geocoding error:", e);
    }
  };

  // Update region whenever selectedAddress changes
  useEffect(() => {
    if (selectedAddress) {
      geocodeAddress(selectedAddress);
    }
  }, [selectedAddress]);

  // Initial load: user location
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setPermissionDenied(true);
          setIsLoading(false);
          return;
        }

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        const initialRegion: Region = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        };

        setRegion(initialRegion);
        setCenterCoords({
          latitude: initialRegion.latitude,
          longitude: initialRegion.longitude,
        });
      } catch (e) {
        console.warn("Location error:", e);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const onConfirmLocation = () => {
    Alert.alert(
      "Selected location",
      `Latitude: ${centerCoords.latitude}\nLongitude: ${centerCoords.longitude}`,
      [
        {
          text: "OK",
          onPress: () => {
            setIsPicking(false);
          },
        },
      ]
    );

    router.back();
  };

  const handleRegionChangeComplete = (r: Region) => {
    // only update center coords while picking
    if (!isPicking) return;
    setCenterCoords({
      latitude: r.latitude,
      longitude: r.longitude,
    });
  };

  const retryPermission = async () => {
    setIsLoading(true);
    setPermissionDenied(false);
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setPermissionDenied(true);
      setIsLoading(false);
      return;
    }
    // request location again
    try {
      const location = await Location.getCurrentPositionAsync({});
      const initialRegion: Region = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      setRegion(initialRegion);
      setCenterCoords({
        latitude: initialRegion.latitude,
        longitude: initialRegion.longitude,
      });
    } catch (e) {
      console.warn(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.mapPreview, { backgroundColor: colors.gray100 }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator />
          <Text style={{ marginTop: scale(8), color: colors.gray800 }}>
            Getting your location...
          </Text>
        </View>
      </View>
    );
  }

  if (!region) {
    return (
      <View style={[styles.mapPreview, { backgroundColor: colors.gray100 }]}>
        <View style={styles.loadingContainer}>
          <Text style={{ color: colors.gray800, textAlign: "center" }}>
            {permissionDenied
              ? "Location permission denied. Allow location access to use the map."
              : "Unable to get location."}
          </Text>
          {permissionDenied && (
            <TouchableOpacity
              onPress={retryPermission}
              style={[styles.retryBtn, { backgroundColor: colors.primary }]}
              accessibilityLabel="Retry permission"
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>Retry</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.mapPreview,
        { backgroundColor: colors.gray100 },
        { display: isMounted ? "flex" : "none" },
      ]}
    >
      <MapView
        ref={(ref) => (mapRef.current = ref)}
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFill}
        initialRegion={region}
        showsUserLocation
        showsMyLocationButton={false}
        scrollEnabled={isPicking}
        zoomEnabled={isPicking}
        rotateEnabled={isPicking}
        pitchEnabled={isPicking}
        onRegionChangeComplete={handleRegionChangeComplete}
        accessibilityLabel="Map"
      />

      {/* Slight blur overlay with "Choose from map" CTA when NOT picking */}
      {!isPicking && (
        <BlurView intensity={30} tint="light" style={styles.blurOverlay}>
          <TouchableOpacity
            style={[styles.chooseBtn, { backgroundColor: colors.primary }]}
            onPress={() => setIsPicking(true)}
            accessibilityLabel="Choose from map"
          >
            <Text style={{ color: "white", fontWeight: "600" }}>
              Choose from map
            </Text>
          </TouchableOpacity>
        </BlurView>
      )}

      {/* Center pin shown only while choosing */}
      {isPicking && (
        <View pointerEvents="none" style={styles.centerPin}>
          <MapPin size={36} color={colors.primary} />
        </View>
      )}

      {/* Confirm and Cancel while picking */}
      {isPicking && (
        <>
          <TouchableOpacity
            style={[styles.confirmBtn, { backgroundColor: colors.primary }]}
            onPress={onConfirmLocation}
            accessibilityLabel="Confirm selected location"
          >
            <Text style={{ color: "white", fontWeight: "600" }}>
              Confirm location
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => setIsPicking(false)}
            accessibilityLabel="Cancel picking"
          >
            <Text style={{ color: colors.gray800 }}>Cancel</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mapPreview: {
    height: MAP_HEIGHT,
    borderRadius: scale(12),
    marginHorizontal: scale(16),
    marginBottom: scale(14),
    overflow: "hidden",
  },

  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },

  chooseBtn: {
    paddingVertical: scale(12),
    paddingHorizontal: scale(22),
    borderRadius: scale(12),
  },

  centerPin: {
    position: "absolute",
    top: "50%",
    left: "50%",
    // offset half of icon width/height (36)
    transform: [{ translateX: -18 }, { translateY: -36 }],
    elevation: 10,
  },

  confirmBtn: {
    position: "absolute",
    bottom: scale(12),
    left: scale(16),
    right: scale(16),
    paddingVertical: scale(12),
    borderRadius: scale(10),
    alignItems: "center",
  },

  cancelBtn: {
    position: "absolute",
    top: scale(12),
    right: scale(12),
    paddingVertical: scale(8),
    paddingHorizontal: scale(12),
    borderRadius: scale(8),
    backgroundColor: "rgba(255,255,255,0.9)",
    elevation: 3,
  },

  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(16),
  },

  retryBtn: {
    marginTop: scale(12),
    paddingVertical: scale(10),
    paddingHorizontal: scale(16),
    borderRadius: scale(10),
  },
});
