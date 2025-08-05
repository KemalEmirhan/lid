import { Tabs } from "expo-router";
import Feather from "@expo/vector-icons/Feather";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#000",
        tabBarStyle: {
          backgroundColor: "#df7f4e",
          borderTopColor: "#df7f4e",
          borderTopWidth: 1,
        },
        headerStyle: {
          backgroundColor: "#df7f4e",
          borderBottomColor: "#df7f4e",
          borderBottomWidth: 1,
        },
        headerTintColor: "#fff",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Living in Germany",
          headerTitleAlign: "left",
          tabBarShowLabel: false,
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
