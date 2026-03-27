import * as LocalAuthentication from "expo-local-authentication";
import { router } from "expo-router";
import { useEffect } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  useEffect(() => {
    authenticate();
  }, []);

  const authenticate = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Log in using biometric data",
    });
    if (result.success) router.replace("/home/passwords");
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text style={{ textAlign: "center", fontSize: 20, marginBottom: 20 }}>
        Enter PIN
      </Text>
    </SafeAreaView>
  );
}