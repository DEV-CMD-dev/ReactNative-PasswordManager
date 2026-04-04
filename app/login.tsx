import * as LocalAuthentication from "expo-local-authentication";
import { router } from "expo-router";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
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
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Password manager</Text>

      <Pressable
        onPress={authenticate}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed
        ]}
      >
        <Text style={styles.buttonText}>Authenticate</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#121212"
  },
  title: {
    textAlign: "center",
    fontSize: 22,
    marginBottom: 30,
    color: "#fff",
    fontWeight: "600"
  },
  button: {
    backgroundColor: "#1E90FF",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5
  },
  buttonPressed: {
    backgroundColor: "#41a0ff",
    transform: [{ scale: 0.97 }]
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18
  }
});