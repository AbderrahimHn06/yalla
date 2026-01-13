import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="auth"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="screens"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default _layout;
