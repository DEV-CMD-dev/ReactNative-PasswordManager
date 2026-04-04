import { usePasswords } from '@/src/context/PasswordContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from "react";
import {
    Keyboard,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from "react-native";


export default function AddPassword() {
    const [website, setWebsite] = useState("");
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const { addPassword } = usePasswords()

    const clearForm = () => {
        setWebsite("");
        setUser("");
        setPassword("");
    };

      const handleAdd = async () => {
        if (!website || !user || !password) return;
        await addPassword({ website, user, password });
        clearForm();
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.mainView}>
                <Text style={styles.title}>Add new password</Text>
                
                <TextInput 
                    style={styles.input}
                    placeholder="Website"
                    placeholderTextColor={"#d8d8d8"}
                    onChangeText={setWebsite}
                    value={website}
                    autoCapitalize="none"
                />

                <TextInput 
                    style={styles.input}
                    placeholder="User"
                    placeholderTextColor={"#d8d8d8"}
                    onChangeText={setUser}
                    value={user}
                    autoCapitalize="none"
                />

                <View style={[styles.input, styles.passwordContainer]}>
                    <TextInput 
                        style={styles.inputField}
                        placeholder="Password"
                        placeholderTextColor="#d8d8d8"
                        onChangeText={setPassword}
                        value={password}
                        secureTextEntry={!isPasswordVisible}
                        autoCorrect={false}
                        autoCapitalize="none"
                    />
                    <TouchableOpacity 
                        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                        style={styles.icon}>
                        <Ionicons 
                            name={isPasswordVisible ? "eye-outline" : "eye-off-outline"} 
                            size={22} 
                            color="#d8d8d8" 
                        />
                    </TouchableOpacity>
                </View>

                <Pressable
                    onPress={handleAdd}
                    style={({ pressed }) => 
                        pressed ? [styles.button, styles.buttonPressed] : styles.button
                    }>
                    <Text style={{ color: "white", fontWeight: "bold" }}>Add new password</Text>
                </Pressable>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
  title: {
    color: "#d8d8d8",
    fontSize: 24,
    textAlign: "center",
    marginBottom: 15
  },
  input: {
    height: 50,
    marginVertical: 10,
    marginHorizontal: 15,
    borderWidth: 0.5,
    borderColor: "#d8d8d8",
    paddingHorizontal: 10,
    color: "#fff",
    backgroundColor: "#1d2225",
    flexDirection: 'row',
    alignItems: 'center'
  },
  passwordContainer: {
    paddingHorizontal: 0,
  },
  inputField: {
    flex: 1,
    height: '100%',
    color: "#fff",
    paddingHorizontal: 10,
  },
  icon: {
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  mainView: {
    flex: 1,
    justifyContent: "center",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#1E90FF",
    marginHorizontal: 15,
    marginTop: 10
  },
  buttonPressed: {
    backgroundColor: "#41a0ff"
  }
});
