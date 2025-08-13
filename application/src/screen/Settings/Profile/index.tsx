import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import { ProfileActions } from "../../../components/Settings/ProfileActions";
import AppStatusBar from "../../../components/StatusBar";
import { H1, H6, P } from "../../../components/ui/Text";
import { UserProfileData } from "../../../constants";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { getNameFirstLetter } from "../../../utils";

const ProfileScreen: React.FC = () => {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppStatusBar />
      <ScrollView
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.body,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerGradient}>
          <NormalHeader title="Profile" />

          <View style={styles.avatarSection}>
            <View style={styles.profileContainer}>
              <H1 style={styles.profileText}>
                {getNameFirstLetter(UserProfileData?.name)}
              </H1>
            </View>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <View
            style={[
              styles.infoSection,
              {
                backgroundColor: theme.colors.background,
                shadowColor: theme.colors.shadow,
              },
            ]}
          >
            <H6
              style={[
                styles.name,
                {
                  color: theme.colors.text,
                },
              ]}
            >
              {UserProfileData.name}
            </H6>
            <P
              style={[
                styles.email,
                {
                  color: theme.colors.text,
                },
              ]}
            >
              {UserProfileData.email}
            </P>
          </View>

          <ProfileActions />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingBottom: 60,
  },
  avatarSection: {
    alignItems: "center",
    marginTop: 20,
  },
  contentContainer: {
    marginTop: -40,
  },
  profileContainer: {
    alignItems: "center",
    width: 100,
    height: 100,
    borderRadius: 60,
    backgroundColor: AppColors.Primary,
    justifyContent: "center",
  },
  profileText: {
    color: AppColors.White,
  },
  infoSection: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 20,
    borderRadius: 14,
    shadowColor: AppColors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    color: AppColors.NavyBlue,
    textAlign: "center",
  },
  email: {
    color: AppColors.SlateGray,
    textAlign: "center",
  },
});

export default ProfileScreen;
