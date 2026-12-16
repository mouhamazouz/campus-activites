import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#123B70",
        },
        headerTintColor: "#FFFFFF",
        tabBarActiveTintColor: "#123B70",
        tabBarInactiveTintColor: "#888888",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
        }}
      />

      <Tabs.Screen
        name="activites"
        options={{
          title: "Activités",
        }}
      />

      <Tabs.Screen
        name="infos"
        options={{
          title: "Infos",
        }}
      />
    </Tabs>
  );
}
