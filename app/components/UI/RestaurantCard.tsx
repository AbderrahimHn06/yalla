import { Star } from "lucide-react-native";
import React from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type RestaurantCardProps = {
  image: string;
  name: string;
  rating: number;
  reviews: number;
  deliveryPrice: number;
  eta: string; // "20-30 min"
  tags: string[];
  onPress?: () => void;
};
// To Do: I need to make when long pressed it shows a modal that shows the Menu images (Idea: make the [id].tsx's modal reusable and include the order button inside it)
const RestaurantCard: React.FC<RestaurantCardProps> = ({
  image,
  name,
  rating,
  reviews,
  deliveryPrice,
  eta,
  tags,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.card}
    >
      {/* Image */}
      <View style={styles.imageWrapper}>
        <Image source={{ uri: image }} style={styles.image} />

        {/* ETA badge */}
        <View style={styles.etaBadge}>
          <Text style={styles.etaText}>{eta}</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        {/* Rating row */}
        <View style={styles.row}>
          <Star size={14} color="#F59E0B" fill="#F59E0B" />
          <Text style={styles.rating}>
            {rating.toFixed(1)} <Text style={styles.reviews}>({reviews})</Text>
          </Text>

          <Text style={styles.dot}>•</Text>

          <Text style={styles.delivery}>
            ${deliveryPrice.toFixed(2)} delivery
          </Text>
        </View>

        {/* Tags */}
        <View style={styles.tags}>
          {tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default RestaurantCard;

/* ======================
   Styles
====================== */
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 16,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        elevation: 4,
      },
    }),
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 170,
  },
  etaBadge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  etaText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  rating: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },
  reviews: {
    fontWeight: "400",
    color: "#6B7280",
  },
  dot: {
    marginHorizontal: 6,
    color: "#6B7280",
  },
  delivery: {
    fontSize: 13,
    color: "#6B7280",
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "500",
  },
});
