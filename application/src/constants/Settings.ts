import { RootNavigationProps } from "../types/navigation";
import AppColors from "./Colors";
import AppRoutes from "./Route";

export const settingsData = [
  // {
  //   icon: "moon",
  //   iconColor: AppColors.NavyBlue,
  //   title: "Dark Mood",
  //   hasSwitch: true,
  //   onPress: () => {},
  // },
  {
    icon: "notifications",
    iconColor: AppColors.LightOrange,
    title: "Notifications",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.Notifications);
    },
  },
  {
    icon: "shield-checkmark",
    iconColor: AppColors.AquaGreen,
    title: "Privacy",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.Privacy);
    },
  },
  {
    icon: "lock-closed",
    iconColor: AppColors.SkyBlue,
    title: "Security",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.Security);
    },
  },
  {
    icon: "color-palette",
    iconColor: AppColors.Indigo,
    title: "Appearance",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.Appearance);
    },
  },
  {
    icon: "language",
    iconColor: AppColors.DarkGray,
    title: "Language",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.Language);
    },
  },
  {
    icon: "help-circle",
    iconColor: AppColors.CoralRed,
    title: "Help & Support",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.HelpSupport);
    },
  },
  {
    icon: "information-circle",
    iconColor: AppColors.SlateGray,
    title: "FAQ",
    onPress: (navigation: RootNavigationProps) => {
      navigation.navigate(AppRoutes.App.Faq);
    },
  },
];
