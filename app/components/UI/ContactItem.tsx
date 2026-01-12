import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { ChevronRight } from "lucide-react-native";
import { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type ContactItemProps = {
  Icon: React.ComponentType<any>;
  title: string;
  subtitle?: string;
  onPress?: () => void;
};

const ContactItem: React.FC<ContactItemProps> = ({
  Icon,
  title,
  subtitle,
  onPress,
}) => {
  const theme = useContext(ThemeContext);
  const colors = theme?.colors;
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.contactRow}
    >
      <View style={[styles.iconCircle, { backgroundColor: colors?.gray50 }]}>
        <Icon size={20} color={colors?.primary} />
      </View>

      <View style={styles.contactText}>
        <Text style={[styles.contactTitle, { color: colors?.gray900 }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.contactSubtitle, { color: colors?.gray800 }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <ChevronRight size={20} color={colors?.gray800} />
    </TouchableOpacity>
  );
};

export default ContactItem;

const styles = StyleSheet.create({
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 6,
  },

  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  contactText: {
    flex: 1,
    justifyContent: "center",
  },

  contactTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  contactSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
});
