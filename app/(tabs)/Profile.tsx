import { HelpCircle, LogOut, Shield, User } from "lucide-react-native";
import React, { useContext, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ThemeContext } from "../lib/providers/ThemeProvider";

import { Redirect } from "expo-router";
import EditProfileModal from "../components/UI/EditProfileModal";
import MenuItem from "../components/UI/MenuItem";
console.log(EditProfileModal);
const Profile = () => {
  const userData = {
    id: "4",
    name: "Zakaria Kouadri",
    email: "zakizakimadrizakizaki2007@gmail.com",
    orders: 44,
  };
  const [editVisible, setEditVisible] = useState(false);

  const [isLogout, setIsLogout] = useState(true);

  const themeContext = useContext(ThemeContext);
  if (!themeContext) return null;

  const { colors } = themeContext;

  return (
    <View style={[styles.container, { backgroundColor: colors.gray50 }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={styles.headerTitle}>Profile</Text>

        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <User size={28} color="white" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{userData.name}</Text>
            <Text style={styles.email}>{userData.email}</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setEditVisible(true)}
          >
            <Text style={{ color: colors.primary, fontWeight: "600" }}>
              Edit
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Orders Card */}
      <View style={[styles.card, styles.ordersCard]}>
        <Text style={[styles.ordersNumber, { color: colors.primary }]}>
          {userData.orders}
        </Text>
        <Text style={{ color: colors.gray800 }}>Orders</Text>
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        <MenuItem
          icon={<HelpCircle size={20} color={colors.gray800} />}
          label="Help & Support"
          colors={colors}
          link="/(profile)/HelpSupport"
        />
        <MenuItem
          icon={<Shield size={20} color={colors.gray800} />}
          label="Privacy & Security"
          colors={colors}
          link="/(profile)/PrivacySecurity"
        />
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={[styles.logout, { backgroundColor: "#FEECEC" }]}
        onPress={() => setIsLogout(false)}
      >
        <LogOut size={20} color="red" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      {/* Version */}
      <Text style={[styles.version, { color: colors.gray800 }]}>
        Yalla v1.0.0
      </Text>
      <EditProfileModal
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        colors={colors}
        id={userData.id}
      />
      {!isLogout && <Redirect href="/(auth)/screens/SignIn" />}
    </View>
  );
};

export default Profile;

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 30,
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  name: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
  email: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
  editButton: {
    backgroundColor: "white",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: -20,
    backgroundColor: "white",
    elevation: 3,
  },
  ordersCard: {
    marginBottom: 16,

    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,

    // Android shadow
    elevation: 6,
  },

  ordersNumber: {
    fontSize: 26,
    fontWeight: "700",
  },
  menu: {
    marginHorizontal: 16,
  },
  logout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 10,
  },
  logoutText: {
    color: "red",
    fontWeight: "600",
    marginLeft: 8,
  },
  version: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 12,
  },
});
