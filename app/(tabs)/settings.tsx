import { styled } from "nativewind";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

const setting = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>setting</Text>
    </SafeAreaView>
  );
};

export default setting;
