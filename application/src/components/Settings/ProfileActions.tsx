import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../constants/Colors";
import AppRoutes from "../../constants/Route";
import { AuthContextType, useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { RootNavigationProps } from "../../types/navigation";
import { ProfileActionItem } from "./ProfileActionItem";

const profileActions = [
  {
    section: 1,
    items: [
      {
        icon: "person-outline",
        title: "Edit Profile",
        subtitle: "Update your personal information",
        iconColor: AppColors.AquaGreen,
        onPress: (navigation: RootNavigationProps) => {
          navigation.navigate(AppRoutes.App.ProfileForm);
        },
      },
      {
        icon: "shield-checkmark-outline",
        title: "Privacy Settings",
        subtitle: "Control your privacy preferences",
        iconColor: AppColors.SkyBlue,
        onPress: (navigation: RootNavigationProps) => {
          navigation.navigate(AppRoutes.App.Privacy);
        },
      },
      {
        icon: "notifications-outline",
        title: "Notifications",
        subtitle: "Manage notification preferences",
        iconColor: AppColors.LightOrange,
        showBadge: true,
        badgeText: "3",
        onPress: (navigation: RootNavigationProps) => {
          navigation.navigate(AppRoutes.App.NotificationHistorty);
        },
      },
    ],
  },
  {
    section: 2,
    items: [
      {
        icon: "lock-closed-outline",
        title: "Security",
        subtitle: "Password and security settings",
        iconColor: AppColors.Indigo,
        onPress: (navigation: RootNavigationProps) => {
          navigation.navigate(AppRoutes.App.ChangePassword);
        },
      },
      {
        icon: "log-out-outline",
        title: "Sign Out",
        subtitle: "Sign out of your account",
        iconColor: AppColors.CoralRed,
        onPress: (_: any, auth?: AuthContextType) => {
          auth?.logout()
        },
      },
    ],
  },
];

export const ProfileActions = () => {
  const navigation = useNavigation<RootNavigationProps>();
  const { theme } = useTheme();
  const loginAuth = useAuth();
  return (
    <View style={styles.container}>
      {profileActions.map((section, sectionIndex) => (
        <View
          key={`section-${sectionIndex}`}
          style={[
            styles.section,
            {
              backgroundColor: theme.colors.background,
              shadowColor: theme.colors.shadow,
            },
          ]}
        >
          {section?.items?.map((item: any, index) => (
            <ProfileActionItem
              key={`item-${index}`}
              icon={item.icon}
              title={item.title}
              subtitle={item.subtitle}
              iconColor={item.iconColor}
              onPress={() => item.onPress(navigation, loginAuth)}
              showBadge={item?.showBadge}
              badgeText={item?.badgeText}
              isLast={index === section.items.length - 1}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  section: {
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: AppColors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
