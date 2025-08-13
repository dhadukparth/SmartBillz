import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import AppRoutes from "../constants/Route";
import {
  DashboardScreen,
  NewBillScreen,
  StatementScreen,
  ViewBillScreen,
} from "../screen";
import BillHistoryScreen from "../screen/History/List";
import ReportScreen from "../screen/Report";
import SettingsScreen from "../screen/Settings";
import AppearanceScreen from "../screen/Settings/Appearance";
import FAQScreen from "../screen/Settings/FAQ";
import HelpSupportScreen from "../screen/Settings/HelpSupport";
import LanguageScreen from "../screen/Settings/Language";
import NotificationScreen from "../screen/Settings/Notifications";
import NotificationHistory from "../screen/Settings/Notifications/History";
import PrivacyScreen from "../screen/Settings/Privacy";
import DownloadDataScreen from "../screen/Settings/Privacy/DownloadData";
import ProfileScreen from "../screen/Settings/Profile";
import UserProfileFormScreen from "../screen/Settings/Profile/Form";
import SecurityScreen from "../screen/Settings/Security";
import ChangePasswordScreen from "../screen/Settings/Security/ChangePassword";
import LoginHistoryScreen from "../screen/Settings/Security/LoginHistory";

const Stack = createNativeStackNavigator();

export default function StackNavigation() {
  return (
    <Stack.Navigator
      initialRouteName={AppRoutes.App.Dashboard}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name={AppRoutes.App.Dashboard}
        component={DashboardScreen}
      />
      {/* Bill Routes */}
      <Stack.Screen name={AppRoutes.App.NewBill} component={NewBillScreen} />
      <Stack.Screen name={AppRoutes.App.ViewBill} component={ViewBillScreen} />
      {/* History & statement Routes */}
      <Stack.Screen
        name={AppRoutes.App.History}
        component={BillHistoryScreen}
      />
      <Stack.Screen
        name={AppRoutes.App.Statement}
        component={StatementScreen}
      />
      {/* Settings Routes */}
      <Stack.Screen
        name={AppRoutes.App.Settings}
        component={SettingsScreen}
      />
      <Stack.Screen
        name={AppRoutes.App.Notifications}
        component={NotificationScreen}
      />
      <Stack.Screen name={AppRoutes.App.Privacy} component={PrivacyScreen} />
      <Stack.Screen name={AppRoutes.App.Security} component={SecurityScreen} />
      <Stack.Screen
        name={AppRoutes.App.Appearance}
        component={AppearanceScreen}
      />
      <Stack.Screen name={AppRoutes.App.Language} component={LanguageScreen} />
      <Stack.Screen
        name={AppRoutes.App.HelpSupport}
        component={HelpSupportScreen}
      />
      <Stack.Screen name={AppRoutes.App.Faq} component={FAQScreen} />

      {/* Setting Inside Routes */}
      <Stack.Screen
        name={AppRoutes.App.ProfileSettings}
        component={ProfileScreen}
      />
      <Stack.Screen
        name={AppRoutes.App.ProfileForm}
        component={UserProfileFormScreen}
      />
      <Stack.Screen
        name={AppRoutes.App.ChangePassword}
        component={ChangePasswordScreen}
      />
      <Stack.Screen
        name={AppRoutes.App.LoginHistorty}
        component={LoginHistoryScreen}
      />
      <Stack.Screen
        name={AppRoutes.App.NotificationHistorty}
        component={NotificationHistory}
      />
      <Stack.Screen name={AppRoutes.App.Report} component={ReportScreen} />
      <Stack.Screen name={AppRoutes.App.DownloadData} component={DownloadDataScreen} />
    </Stack.Navigator>
  );
}
