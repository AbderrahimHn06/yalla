import { useContext } from "react";
import { StyleSheet, View } from "react-native";
import { ThemeContext } from "../lib/providers/ThemeProvider";

const Card: React.FC<{ children: React.ReactNode; style?: any }> = ({
  children,
  style,
}) => {
  const theme = useContext(ThemeContext);
  const bg = theme?.colors.gray100 ?? "#F3F4F6";
  return (
    <View style={[styles.card, { backgroundColor: bg }, style]}>
      {children}
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 8,
    // subtle shadow (works on iOS; Android needs elevation)
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 2,
  },
});
