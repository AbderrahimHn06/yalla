import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const MenuItem = ({ icon, label, colors, link }: any) => {
  const router = useRouter();
  const handlePress = () => {
    router.navigate(link);
  };
  return (
    <TouchableOpacity
      style={[styles.menuItem, { backgroundColor: colors.gray100 }]}
      onPress={handlePress}
    >
      <View style={styles.menuIcon}>{icon}</View>
      <Text style={{ flex: 1, color: colors.gray900 }}>{label}</Text>
      <Text style={{ color: colors.gray800 }}>{">"}</Text>
    </TouchableOpacity>
  );
};

export default MenuItem;

const styles = StyleSheet.create({
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  menuIcon: {
    marginRight: 12,
  },
});
