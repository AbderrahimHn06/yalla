import { useRouter } from "expo-router";
import {
  ArrowLeft,
  ChevronRight,
  Eye,
  Lock,
  Trash2,
} from "lucide-react-native";
import React, { useContext, useState } from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { ThemeContext } from "../lib/providers/ThemeProvider";

const PrivacySecurity = () => {
  const themeCtx = useContext(ThemeContext);
  const router = useRouter();

  const [marketingEmails, setMarketingEmails] = useState(true);
  const [orderNotifications, setOrderNotifications] = useState(true);

  // ====== Event Handlers ====== //

  const handleDeletePress = () => {
    alert("deletePress");
  };

  const handleChangePasswordPress = () => {
    router.push("/(profile)/ChangePassword");
  };

  const handleMarketingSwitch = () => {
    setMarketingEmails((prev) => !prev);
  };

  const handleOrderNotificationSwitch = () => {
    setOrderNotifications((prev) => !prev);
  };

  const handlePrivacyPolicyPressed = () => {
    alert("privacy pressed");
  };
  // ====== End Event Handlers ====== //

  if (!themeCtx) return null;

  const { colors } = themeCtx;

  return (
    <View style={[styles.container, { backgroundColor: colors.gray50 }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={colors.gray900} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.gray900 }]}>
          Privacy & Security
        </Text>

        {/* Spacer to keep title centered */}
        <View style={{ width: 22 }} />
      </View>

      {/* Security */}
      <Text style={[styles.sectionTitle, { color: colors.gray800 }]}>
        Security
      </Text>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.gray100 }]}
        onPress={handleChangePasswordPress}
      >
        <View style={styles.row}>
          <View style={styles.iconRow}>
            <Lock size={20} color={colors.primary} />
            <View>
              <Text style={[styles.itemTitle, { color: colors.gray900 }]}>
                Change Password
              </Text>
              <Text style={[styles.itemSubtitle, { color: colors.gray800 }]}>
                Update your account password
              </Text>
            </View>
          </View>
          <ChevronRight size={20} color={colors.gray800} />
        </View>
      </TouchableOpacity>

      {/* Privacy */}
      <Text style={[styles.sectionTitle, { color: colors.gray800 }]}>
        Privacy
      </Text>

      <View style={[styles.card, { backgroundColor: colors.gray100 }]}>
        <View style={styles.row}>
          <View style={styles.iconRow}>
            <Eye size={20} color={colors.gray800} />
            <View>
              <Text style={[styles.itemTitle, { color: colors.gray900 }]}>
                Marketing Emails
              </Text>
              <Text style={[styles.itemSubtitle, { color: colors.gray800 }]}>
                Receive promotions & offers
              </Text>
            </View>
          </View>
          <Switch
            value={marketingEmails}
            onValueChange={handleMarketingSwitch}
            trackColor={{ true: colors.primary }}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <View style={styles.iconRow}>
            <Eye size={20} color={colors.gray800} />
            <View>
              <Text style={[styles.itemTitle, { color: colors.gray900 }]}>
                Order Notifications
              </Text>
              <Text style={[styles.itemSubtitle, { color: colors.gray800 }]}>
                Get updates on your orders
              </Text>
            </View>
          </View>
          <Switch
            value={orderNotifications}
            onValueChange={handleOrderNotificationSwitch}
            trackColor={{ true: colors.primary }}
          />
        </View>
      </View>

      {/* Data Management */}
      <Text style={[styles.sectionTitle, { color: colors.gray800 }]}>
        Data Management
      </Text>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.gray100 }]}
        onPress={handleDeletePress}
      >
        <View style={styles.row}>
          <View style={styles.iconRow}>
            <Trash2 size={20} color={colors.danger} />
            <View>
              <Text style={[styles.deleteTitle, { color: colors.danger }]}>
                Delete Account
              </Text>
              <Text style={[styles.itemSubtitle, { color: colors.gray800 }]}>
                Permanently delete your account
              </Text>
            </View>
          </View>
          <ChevronRight size={20} color={colors.gray800} />
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.gray100 }]}
        onPress={handlePrivacyPolicyPressed}
      >
        <View style={styles.row}>
          <Text style={[styles.itemTitle, { color: colors.gray900 }]}>
            Privacy Policy
          </Text>
          <ChevronRight size={20} color={colors.gray800} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default PrivacySecurity;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 16,
  },

  card: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  deleteTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  itemSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 12,
  },
});
