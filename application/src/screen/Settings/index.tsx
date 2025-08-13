import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../components/Header/index";
import { SettingsList } from "../../components/Settings/SettingsList";
import AppStatusBar from "../../components/StatusBar";
import { H4, Label, P } from "../../components/ui/Text";
import { UserProfileData } from "../../constants";
import AppColors from "../../constants/Colors";
import AppRoutes from "../../constants/Route";
import { settingsData } from "../../constants/Settings";
import { useTheme } from "../../contexts/ThemeContext";
import { RootNavigationProps } from "../../types/navigation";
import { getNameFirstLetter } from "../../utils";

const SettingsScreen: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<RootNavigationProps>();

  const handleProfilePress = () => {
    navigation.navigate(AppRoutes.App.ProfileSettings);
  };

  // Transform settings data to include handlers
  const settingsItems = settingsData.map((item) => ({
    ...item,
    // ...(item.hasSwitch && {
    //   switchValue: darkMode,
    //   onSwitchChange: setDarkMode,
    // }),
    ...(item.onPress && {
      onPress: () => {
        item?.onPress(navigation);
      },
    }),
  }));

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <AppStatusBar />
      <NormalHeader title="Settings" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={[
            styles.headerContainer,
            {
              backgroundColor: theme.colors.background,
              shadowColor: theme.colors.shadow,
            },
          ]}
          onPress={handleProfilePress}
          activeOpacity={1}
        >
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              <H4 style={styles.avatarText}>
                {getNameFirstLetter(UserProfileData.name)}
              </H4>
            </View>
          </View>
          <View style={styles.userInfo}>
            <P style={[styles.userName, { color: theme.colors.text }]}>
              {UserProfileData.name}
            </P>
            <Label style={[styles.email, { color: theme.colors.text }]}>
              {UserProfileData.email}
            </Label>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={theme.colors.icon + 80}
          />
        </TouchableOpacity>

        <SettingsList items={settingsItems} />
      </ScrollView>
    </SafeAreaView>
  );
};
export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 18,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginTop: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 5,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: AppColors.Primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: AppColors.White,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: AppColors.Black,
  },
  email: {
    color: AppColors.SlateGray + 80,
  },
});
