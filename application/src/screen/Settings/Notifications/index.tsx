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

const NotificationScreen: React.FC = () => {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const { theme } = useTheme();

  const navigation = useNavigation<RootNavigationProps>();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppStatusBar />
      <NormalHeader title="Notifications" />

      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.body }]}
      >
        <SettingsSection title="Push Notifications">
          <SettingsRow
            icon="notifications"
            iconColor={AppColors.LightOrange}
            title="Push Notifications"
            subtitle="Receive notifications on your device"
            rightSideBtn="switch"
            switchValue={pushNotifications}
            onSwitchChange={setPushNotifications}
          />
          <SettingsRow
            icon="mail"
            iconColor={AppColors.SkyBlue}
            title="Email Notifications"
            subtitle="Get updates via email"
            rightSideBtn="switch"
            switchValue={emailNotifications}
            onSwitchChange={setEmailNotifications}
          />
        </SettingsSection>
        <SettingsSection title="History">
          <SettingsRow
            icon="time-outline"
            iconColor={AppColors.Indigo}
            title="Notification History"
            subtitle="View and manage your past notifications"
            onPress={() => {
              navigation.navigate(AppRoutes.App.NotificationHistorty);
            }}
          />
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
  },
});
