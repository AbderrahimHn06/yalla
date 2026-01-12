import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { ChevronDown } from "lucide-react-native";
import React, { useContext, useState } from "react";
import {
  LayoutAnimation,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";

/* ---------- Enable LayoutAnimation on Android ---------- */
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type FAQItemProps = {
  question: string;
  answer?: string | React.ReactNode;
  initiallyOpen?: boolean;
};

const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  initiallyOpen = false,
}) => {
  const theme = useContext(ThemeContext);
  const colors = theme?.colors;
  const [open, setOpen] = useState(initiallyOpen);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen((prev) => !prev);
  };

  return (
    <View>
      {/* Question row */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={toggle}
        style={styles.faqRow}
      >
        <Text style={[styles.faqQuestion, { color: colors?.gray900 }]}>
          {question}
        </Text>

        <ChevronDown
          size={18}
          color={colors?.gray800}
          style={{
            transform: [{ rotate: open ? "180deg" : "0deg" }],
          }}
        />
      </TouchableOpacity>

      {/* Answer (ALWAYS mounted) */}
      <View
        style={[
          styles.answerContainer,
          {
            maxHeight: open ? 500 : 0,
            opacity: open ? 1 : 0,
          },
        ]}
      >
        <Text style={[styles.faqAnswer, { color: colors?.gray800 }]}>
          {answer ?? "No answer provided."}
        </Text>
      </View>
    </View>
  );
};

export default FAQItem;

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  faqRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 6,
  },

  faqQuestion: {
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
  },

  answerContainer: {
    overflow: "hidden", // 🔴 REQUIRED for Android
    paddingHorizontal: 6,
  },

  faqAnswer: {
    fontSize: 13,
    lineHeight: 18,
    paddingTop: 6,
    paddingBottom: 12,
  },
});
