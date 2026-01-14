import React, { JSX } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SafeScreen = ({ children }: { children: JSX.Element }) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{ paddingTop: insets.top, flex: 1, backgroundColor: "#F9FAFB" }}
    >
      {children}
    </View>
  );
};

export default SafeScreen;
