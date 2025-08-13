import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as SplashScreenExpo from "expo-splash-screen";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Loader from "./components/ui/Loader";
import AppFonts from "./constants/Fonts";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navigation from "./navigation";

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  const [fontsLoaded] = useFonts({
    // Inter
    [AppFonts.Inter.Bold]: require("./assets/fonts/inter/Bold.ttf"),
    [AppFonts.Inter.ExtraBold]: require("./assets/fonts/inter/ExtraBold.ttf"),
    [AppFonts.Inter.Medium]: require("./assets/fonts/inter/Medium.ttf"),
    [AppFonts.Inter.Regular]: require("./assets/fonts/inter/Regular.ttf"),
    [AppFonts.Inter.SemiBold]: require("./assets/fonts/inter/SemiBold.ttf"),
    // Poppins
    [AppFonts.Poppins.Bold]: require("./assets/fonts/poppins/Bold.ttf"),
    [AppFonts.Poppins
      .ExtraBold]: require("./assets/fonts/poppins/ExtraBold.ttf"),
    [AppFonts.Poppins.Medium]: require("./assets/fonts/poppins/Medium.ttf"),
    [AppFonts.Poppins.Regular]: require("./assets/fonts/poppins/Regular.ttf"),
    [AppFonts.Poppins.SemiBold]: require("./assets/fonts/poppins/SemiBold.ttf"),
    // Roboto
    [AppFonts.Roboto.Bold]: require("./assets/fonts/roboto/Bold.ttf"),
    [AppFonts.Roboto.ExtraBold]: require("./assets/fonts/roboto/ExtraBold.ttf"),
    [AppFonts.Roboto.Medium]: require("./assets/fonts/roboto/Medium.ttf"),
    [AppFonts.Roboto.Regular]: require("./assets/fonts/roboto/Regular.ttf"),
    [AppFonts.Roboto.SemiBold]: require("./assets/fonts/roboto/SemiBold.ttf"),
  });

  async function prepare() {
    try {
      await SplashScreenExpo.preventAutoHideAsync();

      if (fontsLoaded) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        await SplashScreenExpo.hideAsync();

        setTimeout(() => {
          setAppIsReady(true);
        }, 1000);
      }
    } catch (e) {
      console.warn(e);
    }
  }

  useEffect(() => {
    prepare();
  }, [fontsLoaded]);

  if (!appIsReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Loader size={35} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <ThemeProvider>
        <AuthProvider>
          <Navigation />
        </AuthProvider>
      </ThemeProvider>
    </NavigationContainer>
  );
}
