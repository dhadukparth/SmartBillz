import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { User } from "../../assets/icons";
import AppColors from "../../constants/Colors";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { RootNavigationProps } from "../../types/navigation";
import { H4, H6 } from "../ui/Text";

interface HeaderProps {
  welcomeText: string;
  userName: string;
}

export const DashboardHeader: React.FC<HeaderProps> = ({
  welcomeText,
  userName,
}) => {
  const { theme } = useTheme();
  const navigation = useNavigation<RootNavigationProps>();
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <H6 style={{ color: theme.colors.text }}>{welcomeText}</H6>
        <H4 style={styles.userName}>{userName}</H4>
      </View>
      <View style={styles.rightSide}>
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => {
            navigation.navigate(AppRoutes.App.NotificationHistorty);
          }}
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color={theme.colors.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.profile,
            {
              backgroundColor: theme.colors.primary,
            },
          ]}
          onPress={() => {
            navigation.navigate(AppRoutes.App.Settings);
          }}
        >
          <User color={theme.colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
  },
  leftSection: {
    flex: 1,
  },
  userName: {
    color: AppColors.Indigo,
  },
  notificationButton: {
    padding: 8,
  },
  rightSide: {
    flexDirection: "row",
    columnGap: 8,
    alignItems: "center",
  },
  profile: {
    padding: 10,
    borderRadius: 50,
  },
});
