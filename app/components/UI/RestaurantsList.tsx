import { ThemeContext } from "@/app/lib/providers/ThemeProvider";
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import {
  Dimensions,
  FlatList,
  PixelRatio,
  StyleSheet,
  View,
} from "react-native";
import RestaurantCard from "./RestaurantCard";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scale = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((SCREEN_WIDTH / 375) * size));

/* -----------------------
   Types
------------------------ */
type Restaurant = {
  id: string;
  image: string;
  name: string;
  rating: number;
  reviews: number;
  deliveryPrice: number;
  eta: string;
  tags: string[];
};

type Props = {
  restaurants: Restaurant[];
};

/* -----------------------
   Component
------------------------ */
const RestaurantList: React.FC<Props> = ({ restaurants }) => {
  const theme = useContext(ThemeContext);
  const router = useRouter();

  const colors = theme?.colors ?? {
    primary: "#001CE1",
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray800: "#1F2937",
    gray900: "#111827",
  };
  console.log(colors);

  //   const isLight = theme?.theme === "light";

  return (
    <View style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <Text style={[styles.title, { color: colors.gray900 }]}>
          All Restaurants
        </Text>

        <Text style={[styles.count, { color: colors.gray800 }]}>
          {restaurants.length} places
        </Text>
      </View> */}

      {/* List */}
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyboardDismissMode="on-drag"
        renderItem={({ item }) => (
          <RestaurantCard
            image={item.image}
            name={item.name}
            rating={item.rating}
            reviews={item.reviews}
            deliveryPrice={item.deliveryPrice}
            eta={item.eta}
            tags={item.tags}
            onPress={() =>
              router.push({
                // dispatch the restaurant data to the current restaurant data to be dynamically changed (fetching is on the list)
                pathname: "/restaurants/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
      />
    </View>
  );
};

export default RestaurantList;

/* -----------------------
   Styles
------------------------ */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(18),
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(12),
  },
  title: {
    fontSize: scale(18),
    fontWeight: "700",
  },
  count: {
    fontSize: scale(13),
    fontWeight: "400",
  },
  listContent: {
    paddingBottom: scale(24),
  },
});
