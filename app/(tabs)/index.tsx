import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RnSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RnSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onboarding"
        className="mt-4 px-6 py-2 rounded bg-primary text-white"
      >
        GO
      </Link>
      <Link
        href="/(auth)/login"
        className="mt-4 px-6 py-2 rounded bg-primary text-white"
      >
        Login
      </Link>
      <Link
        href="/(auth)/signup"
        className="mt-4 px-6 py-2 rounded bg-primary text-white"
      >
        SignUp
      </Link>
      <Link href="/subscription/spotify">Spotify Subsciption</Link>
      <Link
        href={{
          pathname: "/subscription/[id]",
          params: { id: "claude" },
        }}
      >
        Claude Max Subscription
      </Link>
    </SafeAreaView>
  );
}
