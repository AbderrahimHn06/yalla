import { Redirect, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import SafeScreen from "./components/SafeScreen";
import { ThemeProvider } from "./lib/providers/ThemeProvider";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <SafeScreen>
        <ThemeProvider>
          <Stack>
            <Stack.Screen
              name="(auth)"
              options={{
                headerShown: false,
              }}
            />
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
              name="(other)"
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
          <Redirect href="/(auth)/screens/SignIn" />
        </ThemeProvider>
      </SafeScreen>
    </>
  );
}
