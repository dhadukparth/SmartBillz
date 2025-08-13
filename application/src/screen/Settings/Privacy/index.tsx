import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import SettingsRow from "../../../components/Settings/ScreenRow";
import SettingsSection from "../../../components/Settings/ScreenSection";
import AppStatusBar from "../../../components/StatusBar";
import AppColors from "../../../constants/Colors";
import AppRoutes from "../../../constants/Route";
import { useTheme } from "../../../contexts/ThemeContext";
import { RootNavigationProps } from "../../../types/navigation";

const PrivacyScreen: React.FC = () => {
  const navigation = useNavigation<RootNavigationProps>();
  const [locationSharing, setLocationSharing] = useState(true);
  const { theme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppStatusBar />
      <NormalHeader title="Privacy" />
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.body }]}
      >
        <SettingsSection title="Data & Privacy">
          <SettingsRow
            icon="location"
            iconColor={AppColors.NeonGreen}
            title="Location Sharing"
            subtitle="Share location with friends"
            rightSideBtn="switch"
            switchValue={locationSharing}
            onSwitchChange={setLocationSharing}
          />
          <SettingsRow
            icon="download"
            iconColor={AppColors.DarkGray}
            title="Download My Data"
            subtitle="Get a copy of your data"
            onPress={() => {
              navigation.navigate(AppRoutes.App.DownloadData);
            }}
          />
        </SettingsSection>

        <SettingsSection title="Account Security">
          <SettingsRow
            icon="shield-checkmark"
            iconColor={AppColors.AquaGreen}
            title="Privacy Checkup"
            subtitle="Review your privacy settings"
            onPress={() => console.log("Privacy checkup pressed")}
          />
          <SettingsRow
            icon="document-text"
            iconColor={AppColors.CoralRed}
            title="Privacy Policy"
            subtitle="Read our privacy policy"
            onPress={() => console.log("Privacy policy pressed")}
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

export default PrivacyScreen;
