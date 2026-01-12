// components/Card.tsx
import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import React, { ReactNode, useContext } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

const Card: React.FC<CardProps> = ({ children, style }) => {
  const themeCtx = useContext(ThemeContext);
  if (!themeCtx) return null;

  const { colors } = themeCtx;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.gray100,
          borderColor: colors.gray200,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default Card;

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,

    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,

    // Android shadow
    elevation: 3,
  },
});
