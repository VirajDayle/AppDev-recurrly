import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const login = () => {
  return (
    <View>
      <Text>signup</Text>
      <Link
        href="/(auth)/login"
        className="mt-4 px-6 py-2 rounded bg-primary text-white"
      >
        Login Account
      </Link>
    </View>
  );
};

export default login;
