import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Switch, TouchableOpacity, View } from "react-native";
import AppColors from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import { Label } from "../ui/Text";

export interface SettingsItemProps {
  icon: string;
  iconColor: string;
  title: string;
  hasSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  onPress: () => void;
  isLast: boolean;
}

export const SettingsItem: React.FC<SettingsItemProps> = ({
  icon,
  iconColor,
  title,
  hasSwitch = false,
  switchValue = false,
  onSwitchChange,
  onPress,
  isLast,
}) => {
  const { theme, setThemeMode } = useTheme();

  const handleSwitchChange = (value: boolean) => {
    // If the switch is for theme mode, update the theme
    if (title === "Dark Mode") {
      setThemeMode(switchValue ? "light" : "dark");
    } else {
      onSwitchChange?.(value);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isLast && {
          borderBottomWidth: 0,
        },
        {
          borderBottomColor: theme.colors.border + 80,
          backgroundColor: theme.colors.background,
        },
      ]}
      onPress={onPress}
      disabled={hasSwitch}
    >
      <View style={styles.itemLeft}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
          <Ionicons name={icon as any} size={18} color="white" />
        </View>
        <Label style={[styles.itemTitle, { color: theme.colors.text }]}>
          {title}
        </Label>
      </View>
      <View style={styles.itemRight}>
        {hasSwitch ? (
          <Switch
            value={switchValue}
            onValueChange={handleSwitchChange}
            trackColor={{
              false: AppColors.SlateGray,
              true: AppColors.AquaGreen,
            }}
            thumbColor={AppColors.White}
          />
        ) : (
          <Ionicons
            name="chevron-forward"
            size={20}
            color={theme.colors.icon + 80}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    // borderBottomColor: AppColors.SoftWhite,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  itemTitle: {
    color: AppColors.Black,
  },
  itemRight: {
    alignItems: "center",
    justifyContent: "center",
  },
});
