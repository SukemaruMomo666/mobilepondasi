import { Stack } from "expo-router";
import "../global.css"; // Wajib ada di baris paling atas

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
