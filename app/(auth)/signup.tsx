import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signup = () => {
  return (
    <View>
      <Text>signup</Text>
      <Link
        href="/(auth)/signup"
        className="mt-4 px-6 py-2 rounded bg-primary text-white"
      >
        Create Account
      </Link>
    </View>
  );
};

export default signup;
