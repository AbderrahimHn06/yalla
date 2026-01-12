import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="[restaurant_id]"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default _layout;
