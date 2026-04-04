import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import PasswordItemProps from "../interfaces/PasswordItemProps";

export default function PasswordItem({
  id,
  website,
  user,
  password,
  onDelete
}: PasswordItemProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(password);
  };

  const handleDelete = () => {
    Alert.alert(
      "Confirm Delete",
      `Are you sure you want to delete the password for "${website}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => onDelete(id) }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.website}>{website}</Text>
      <Text style={styles.user}>{user}</Text>

      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordField}
          value={password}
          secureTextEntry={!isPasswordVisible}
          editable={false}
        />
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
        >
          <Ionicons
            name={isPasswordVisible ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="#d8d8d8"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleCopy}
        >
          <MaterialIcons name="content-copy" size={22} color="#d8d8d8" />
        </TouchableOpacity>
      </View>

      <Pressable style={styles.deleteButton} onPress={handleDelete}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "bold" }}>
          Delete
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1d2225",
    padding: 16,
    margin: 10,
    borderRadius: 10,
  },
  website: {
    color: "white",
    fontSize: 18,
    marginBottom: 4
  },
  user: {
    color: "gray",
    marginBottom: 10
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222",
    borderRadius: 8,
    marginBottom: 10
  },
  passwordField: {
    flex: 1,
    paddingHorizontal: 10,
    color: "#fff",
    height: 40
  },
  iconButton: {
    paddingHorizontal: 10,
    justifyContent: "center"
  },
  deleteButton: {
    marginTop: 5,
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8
  }
});