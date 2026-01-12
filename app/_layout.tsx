import { Stack } from "expo-router";
import SafeScreen from "./components/SafeScreen";
import { ThemeProvider } from "./lib/providers/ThemeProvider";

export default function RootLayout() {
  return (
    <SafeScreen>
      <ThemeProvider>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="(profile)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="(orders)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="restaurants/[id]"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
      </ThemeProvider>
    </SafeScreen>
  );
}
