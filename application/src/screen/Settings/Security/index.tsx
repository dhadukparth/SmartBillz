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

const SecurityScreen: React.FC = () => {
  const { theme } = useTheme();
  const [biometricAuth, setBiometricAuth] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [deviceLock, setDeviceLock] = useState(true);
  const navigation = useNavigation<RootNavigationProps>();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppStatusBar />
      <NormalHeader title="Security" />
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.body }]}
      >
        <SettingsSection title="Authentication">
          <SettingsRow
            icon="finger-print"
            iconColor={AppColors.SkyBlue}
            title="Biometric Authentication"
            subtitle="Use fingerprint or face ID"
            rightSideBtn="switch"
            switchValue={biometricAuth}
            onSwitchChange={setBiometricAuth}
          />
          <SettingsRow
            icon="shield-checkmark"
            iconColor={AppColors.NeonGreen}
            title="Two-Factor Authentication"
            subtitle="Add extra security layer"
            rightSideBtn="switch"
            switchValue={twoFactorAuth}
            onSwitchChange={setTwoFactorAuth}
            showBadge={!twoFactorAuth}
          />
          <SettingsRow
            icon="key"
            iconColor={AppColors.LightOrange}
            title="Change Password"
            subtitle="Update your password"
            onPress={() => {
              navigation.navigate(AppRoutes.App.ChangePassword);
            }}
          />
        </SettingsSection>

        <SettingsSection title="Device Security">
          <SettingsRow
            icon="lock-closed"
            iconColor={AppColors.NavyBlue}
            title="App Lock"
            subtitle="Lock app when not in use"
            rightSideBtn="switch"
            switchValue={deviceLock}
            onSwitchChange={setDeviceLock}
          />
          <SettingsRow
            icon="log-out"
            iconColor={AppColors.CoralRed}
            title="Sign Out of All Devices"
            subtitle="Remote logout from all devices"
            onPress={() => console.log("Sign out all pressed")}
          />
        </SettingsSection>

        <SettingsSection title="Security Monitoring">
          <SettingsRow
            icon="time"
            iconColor={AppColors.DarkGray}
            title="Login History"
            subtitle="View recent login activity"
            onPress={() => {
              navigation.navigate(AppRoutes.App.LoginHistorty);
            }}
          />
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

export default SecurityScreen;
