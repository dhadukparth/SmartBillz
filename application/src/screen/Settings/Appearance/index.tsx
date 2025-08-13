import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import SettingsRow from "../../../components/Settings/ScreenRow";
import SettingsSection from "../../../components/Settings/ScreenSection";
import AppStatusBar from "../../../components/StatusBar";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";

const AppearanceScreen: React.FC = () => {
  const { theme, setThemeMode, isDarkMode } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppStatusBar />
      <NormalHeader title="Appearance" />
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.body }]}
      >
        <SettingsSection title="Theme">
          <SettingsRow
            icon="moon"
            iconColor={AppColors.NavyBlue}
            title="Dark Mode"
            subtitle="Use dark theme"
            rightSideBtn="switch"
            switchValue={isDarkMode}
            onSwitchChange={() => {
              setThemeMode(isDarkMode ? "light" : "dark");
            }}
          />
          <SettingsRow
            icon="color-palette"
            iconColor={AppColors.AquaGreen}
            title="Theme Colors"
            subtitle="Customize app colors"
            onPress={() => console.log("Theme colors pressed")}
          />
        </SettingsSection>

        <SettingsSection title="Customization">
          <SettingsRow
            icon="image"
            iconColor={AppColors.NeonGreen}
            title="App Icon"
            subtitle="Choose app icon style"
            onPress={() => console.log("App icon pressed")}
          />
          <SettingsRow
            icon="brush"
            iconColor={AppColors.CoralRed}
            title="Accent Color"
            subtitle="Set accent color"
            onPress={() => console.log("Accent color pressed")}
          />
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.SoftWhite,
  },
});

export default AppearanceScreen;
