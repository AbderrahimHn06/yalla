import { useContext } from "react";
import { Keyboard, TouchableWithoutFeedback } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeContext, ThemeProvider } from "../lib/providers/ThemeProvider";

// Components

import HomeHeading from "../components/UI/HomeHeading";
import HomeSearch from "../components/UI/HomeSearch";
import RestaurantList from "../components/UI/RestaurantsList";

export default function Index() {
  const theme = useContext(ThemeContext);
  let colors = theme?.colors;
  if (!colors) colors = { gray50: "#F9FAFB" };

  const restaurants = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      name: "Burger Palace",
      rating: 4.8,
      reviews: 234,
      deliveryPrice: 2.99,
      eta: "20-30 min",
      tags: ["American", "Burgers"],
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
      name: "Italiano Pizza",
      rating: 4.6,
      reviews: 189,
      deliveryPrice: 1.99,
      eta: "25-35 min",
      tags: ["Italian", "Pizza"],
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
      name: "Zakaria Pizza",
      rating: 1.2,
      reviews: 2997,
      deliveryPrice: 250,
      eta: "47 min",
      tags: ["Pizza", "Cheese"],
    },
  ];

  return (
    <ThemeProvider>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        {/* ====== Header ====== */}
        <SafeAreaView style={{ backgroundColor: colors.gray50, flex: 1 }}>
          <HomeHeading />
          <HomeSearch />

          {/* ====== Restaurants List ===== */}

          <RestaurantList restaurants={restaurants} />
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ThemeProvider>
  );
}
