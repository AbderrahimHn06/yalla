import { Text } from "react-native";
import { ThemeProvider } from "../lib/providers/ThemeProvider";

export default function Index() {
  return (
    <ThemeProvider>
      <Text style={{ marginTop: 200 }}>Home</Text>
    </ThemeProvider>
  );
}
