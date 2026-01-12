import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="PrivacySecurity"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="HelpSupport"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ChangePassword"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default _layout;
