import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import { SettingsItem } from "./SettingsItem";

interface SettingsListProps {
  items: any[];
}

export const SettingsList: React.FC<SettingsListProps> = ({ items }) => {
  const { setThemeMode, isDarkMode, theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
        },
      ]}
    >
      <SettingsItem
        isLast={false}
        icon="moon"
        iconColor={AppColors.NavyBlue}
        title="Dark Mode"
        hasSwitch={true}
        switchValue={isDarkMode}
        onSwitchChange={(value) => setThemeMode(value ? "dark" : "light")}
        onPress={() => {}}
      />
      {items.map((item, index) => (
        <SettingsItem
          key={index}
          isLast={items.length - 1 === index}
          icon={item.icon}
          iconColor={item.iconColor}
          title={item.title}
          hasSwitch={item.hasSwitch}
          switchValue={item.switchValue}
          onSwitchChange={item.onSwitchChange}
          onPress={item.onPress}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: AppColors.White,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    // shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 5,
    overflow: "hidden",
  },
});
