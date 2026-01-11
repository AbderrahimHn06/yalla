import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const OrderTrack = () => {
  const { id } = useLocalSearchParams();
  return (
    <View>
      <Text>OrderTrack: {id}</Text>
    </View>
  );
};

export default OrderTrack;
