import { useRouter } from "expo-router";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react-native";
import React, { useContext, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { ThemeContext } from "../lib/providers/ThemeProvider";

const ChangePassword = () => {
  const themeCtx = useContext(ThemeContext);
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!themeCtx) return null;
  const { colors } = themeCtx;

  const handleSubmit = () => {
    router.back();
  };

  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.container, { flexGrow: 1 }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color={colors.gray900} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.gray900 }]}>
          Change Password
        </Text>

        <View style={{ width: 22 }} />
      </View>

      {/* Card */}
      <View style={[styles.card, { backgroundColor: colors.gray100 }]}>
        {/* Current Password */}
        <Text style={[styles.label, { color: colors.gray900 }]}>
          Current Password
        </Text>

        <View style={[styles.inputContainer, { borderColor: colors.gray200 }]}>
          <Lock size={18} color={colors.gray800} />
          <TextInput
            placeholder="Enter current password"
            placeholderTextColor={colors.gray800}
            secureTextEntry={!showCurrent}
            value={currentPassword}
            onChangeText={setCurrentPassword}
            style={[styles.input, { color: colors.gray900 }]}
          />
          <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
            {showCurrent ? (
              <EyeOff size={18} color={colors.gray800} />
            ) : (
              <Eye size={18} color={colors.gray800} />
            )}
          </TouchableOpacity>
        </View>

        {/* New Password */}
        <Text style={[styles.label, { color: colors.gray900 }]}>
          New Password
        </Text>

        <View style={[styles.inputContainer, { borderColor: colors.gray200 }]}>
          <Lock size={18} color={colors.gray800} />
          <TextInput
            placeholder="Enter new password"
            placeholderTextColor={colors.gray800}
            secureTextEntry={!showNew}
            value={newPassword}
            onChangeText={setNewPassword}
            style={[styles.input, { color: colors.gray900 }]}
          />
          <TouchableOpacity onPress={() => setShowNew(!showNew)}>
            {showNew ? (
              <EyeOff size={18} color={colors.gray800} />
            ) : (
              <Eye size={18} color={colors.gray800} />
            )}
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <Text style={[styles.label, { color: colors.gray900 }]}>
          Confirm New Password
        </Text>

        <View style={[styles.inputContainer, { borderColor: colors.gray200 }]}>
          <Lock size={18} color={colors.gray800} />
          <TextInput
            placeholder="Confirm new password"
            placeholderTextColor={colors.gray800}
            secureTextEntry={!showConfirm}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            style={[styles.input, { color: colors.gray900 }]}
          />
          <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
            {showConfirm ? (
              <EyeOff size={18} color={colors.gray800} />
            ) : (
              <Eye size={18} color={colors.gray800} />
            )}
          </TouchableOpacity>
        </View>

        <Text style={[styles.hint, { color: colors.gray800 }]}>
          Password must be at least 8 characters long
        </Text>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Update Password</Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
};

export default ChangePassword;

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 12,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    direction: "ltr",
  },

  hint: {
    fontSize: 12,
    marginTop: 10,
  },

  button: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
