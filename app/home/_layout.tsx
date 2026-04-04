import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

type TabParam = {
  name: string;
  title: string;
  focusedIcon: IconName;
  unfocusedIcon: IconName;
};

const TabsParams: TabParam[] = [
  {
    name: "passwords",
    title: "Passwords",
    focusedIcon: "shield-lock",
    unfocusedIcon: "shield-lock-outline",
  },
  {
    name: "add-password",
    title: "Add password",
    focusedIcon: "shield-plus",
    unfocusedIcon: "shield-plus-outline",
  },
  {
    name: "password-generator",
    title: "Password generator",
    focusedIcon: "server-plus",
    unfocusedIcon: "server-plus-outline",
  },
  {
    name: "settings",
    title: "Settings",
    focusedIcon: "account-cog",
    unfocusedIcon: "account-cog-outline",
  },
];

export default function HomeTabLayout() {
  return (
    <Tabs screenOptions={{ 
        headerShown: false,
        tabBarActiveTintColor: "#1E90FF",
        tabBarStyle: { backgroundColor: "#1e2022"},
        sceneStyle: { backgroundColor: "#121212" },
        headerTitleStyle: { color: "white" },
        headerStyle: { backgroundColor: "#1e2022" }
      }}>
      {TabsParams.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, focused }) => (
              <MaterialCommunityIcons
                name={focused ? tab.focusedIcon : tab.unfocusedIcon}
                color={color}
                size={24}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}