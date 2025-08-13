import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import SettingsRow from "../../../components/Settings/ScreenRow";
import SettingsSection from "../../../components/Settings/ScreenSection";
import AppStatusBar from "../../../components/StatusBar";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";

const LanguageScreen: React.FC = () => {
  const { theme } = useTheme();
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = [
    { code: "en", name: "English", nativeName: "English" },
    { code: "es", name: "Spanish", nativeName: "Español" },
    { code: "fr", name: "French", nativeName: "Français" },
    { code: "de", name: "German", nativeName: "Deutsch" },
    { code: "it", name: "Italian", nativeName: "Italiano" },
    { code: "pt", name: "Portuguese", nativeName: "Português" },
    { code: "ru", name: "Russian", nativeName: "Русский" },
    { code: "ja", name: "Japanese", nativeName: "日本語" },
    { code: "ko", name: "Korean", nativeName: "한국어" },
    { code: "zh", name: "Chinese", nativeName: "中文" },
  ];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    console.log(`Selected language: ${language}`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.body }}>
      <AppStatusBar />
      <NormalHeader title="Language" />
      <ScrollView style={styles.container}>
        <SettingsSection title="App Language">
          {languages.map((lang, index) => (
            <SettingsRow
              key={lang.code}
              icon={
                selectedLanguage === lang.name ? "checkmark-circle" : "globe"
              }
              iconColor={
                selectedLanguage === lang.name
                  ? AppColors.NeonGreen
                  : AppColors.DarkGray
              }
              title={lang.name}
              subtitle={lang.nativeName}
              rightSideBtn={false}
              onPress={() => handleLanguageSelect(lang.name)}
            />
          ))}
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default LanguageScreen;
