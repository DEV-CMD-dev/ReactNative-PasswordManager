import PasswordItem from "@/src/components/PasswordItem";
import { usePasswords } from "@/src/context/PasswordContext";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Passwords() {
  const { passwords, deletePassword } = usePasswords();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{marginBottom: 40}}>
        <Text
          style={{
            color: "white",
            fontSize: 24,
            textAlign: "center",
            marginBottom: 20
          }}
        >
          Passwords
        </Text>

        <FlatList
          data={passwords}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PasswordItem
              id={item.id}
              website={item.website}
              user={item.user}
              password={item.password}
              onDelete={() => deletePassword(item.id)}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}