import { Search, X } from "lucide-react-native";
import React from "react";
import {
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { scale } from "../../lib/scale";
import type { Colors } from "../../types/types";

type Props = {
  inputRef: React.RefObject<TextInput | null>;
  query: string;
  setQuery: (q: string) => void;
  onSubmit: () => void;
  onFocus?: () => void;
  colors: Colors;
};

export const SearchBar: React.FC<Props> = ({
  inputRef,
  query,
  setQuery,
  onSubmit,
  onFocus,
  colors,
}) => {
  return (
    <View
      style={[
        styles.searchBar,
        {
          backgroundColor: colors.gray50,
          borderColor: colors.gray50,
          ...Platform.select({
            ios: {
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowOffset: { width: 0, height: 6 },
              shadowRadius: 12,
            },
            android: { elevation: 2 },
          }),
        },
      ]}
    >
      <View style={styles.searchIconWrap}>
        <Search size={18} color={colors.gray800} />
      </View>

      <TextInput
        ref={inputRef}
        style={styles.searchInput}
        placeholder="Search address"
        value={query}
        onChangeText={setQuery}
        returnKeyType="search"
        onFocus={onFocus}
        onSubmitEditing={onSubmit}
        placeholderTextColor={colors.gray800}
        accessibilityLabel="Search address input"
      />

      {query ? (
        <TouchableOpacity
          onPress={() => setQuery("")}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.clearBtn}
          accessibilityLabel="Clear search"
        >
          <X size={14} color={colors.gray800} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    height: scale(48),
    borderRadius: scale(14),
    borderWidth: 0,
    paddingHorizontal: scale(12),
    gap: scale(8),
  },
  searchIconWrap: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
  },
  searchInput: {
    flex: 1,
    fontSize: scale(15),
    paddingVertical: 0,
    paddingHorizontal: 6,
    margin: 0,
    color: "#111",
  },
  clearBtn: {
    width: scale(32),
    height: scale(32),
    borderRadius: scale(10),
    alignItems: "center",
    justifyContent: "center",
  },
});
