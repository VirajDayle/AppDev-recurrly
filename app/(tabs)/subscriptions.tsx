import { styled } from "nativewind";
import React from "react";
import { Text } from "react-native";

import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

const subsrciption = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>subsrciption</Text>
    </SafeAreaView>
  );
};

export default subsrciption;
