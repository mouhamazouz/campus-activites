import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      <Stack.Screen
        name="activites/[id]"
        options={{
          title: "Détail de l'activité",
          headerBackTitle: "Retour",
        }}
      />
    </Stack>
  );
}
