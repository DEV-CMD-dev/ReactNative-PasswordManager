import { initDB } from "@/database/db";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { PasswordProvider } from "../src/context/PasswordContext";

export default function RootLayout() {

    useEffect(() => {
    initDB()
  }, [])

  return (
    <PasswordProvider>
      <Stack initialRouteName="login">
        <Stack.Screen name="login" options={{ headerShown: false, contentStyle: {backgroundColor: "#121212"} }} />
        <Stack.Screen name="home" options={{ headerShown: false}} />
      </Stack>
    </PasswordProvider>
  );
}