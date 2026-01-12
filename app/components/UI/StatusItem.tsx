import { StyleSheet, Text, View } from "react-native";

// Types for the props
interface StatusItemProps {
  title: string;
  description: string;
  active?: boolean;
  colors: any;
}

interface DetailRowProps {
  label: string;
  value: string;
  highlight?: boolean;
  colors?: any;
}

// Fixed StatusItem: Added 'const' and separate 'export'
// or you can export default function if using named declaration.
const StatusItem = ({
  title,
  description,
  active = false,
  colors,
}: StatusItemProps) => (
  <View style={styles.statusRow}>
    <View
      style={[
        styles.statusDot,
        {
          backgroundColor: active ? colors.success : colors.gray200,
        },
      ]}
    />
    <View>
      <Text
        style={[
          styles.statusTitle,
          { color: active ? colors.gray900 : colors.gray800 },
        ]}
      >
        {title}
      </Text>
      <Text style={styles.statusDesc}>{description}</Text>
    </View>
  </View>
);

const DetailRow = ({ label, value, highlight, colors }: DetailRowProps) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text
      style={[
        styles.detailValue,
        highlight &&
          colors?.primary && { color: colors.primary, fontWeight: "700" },
      ]}
    >
      {value}
    </Text>
  </View>
);

export { DetailRow, StatusItem };
export default StatusItem;

const styles = StyleSheet.create({
  statusRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  statusDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 12,
    marginTop: 4,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  statusDesc: {
    fontSize: 13,
    color: "#6B7280",
  },
  detailsCard: {
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  detailLabel: {
    color: "#6B7280",
    fontSize: 13,
  },
  detailValue: {
    fontSize: 13,
    color: "#111827",
  },
});
