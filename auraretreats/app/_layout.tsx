import { Slot } from "expo-router";
import 'react-native-get-random-values';
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import ErrorBoundary from "../src/components/ErrorBoundary";
import NetworkBanner from "../src/components/NetworkBanner";
import { ThemeProvider } from "../src/theme/ThemeProvider";

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <ThemeProvider>
          <NetworkBanner />
          <Slot />
          <Toast />
        </ThemeProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
