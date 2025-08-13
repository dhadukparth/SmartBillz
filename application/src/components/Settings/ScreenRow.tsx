import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import AppColors from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import { Caption, Span } from "../ui/Text";

interface SettingsItemProps {
  icon: string;
  iconColor: string;
  title: string;
  subtitle?: string;
  rightSideBtn?: "switch" | "arrow" | false;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  onPress?: () => void;
  showBadge?: boolean;
  badgeText?: string;
}

const SettingsRow: React.FC<SettingsItemProps> = ({
  icon,
  iconColor,
  title,
  subtitle,
  rightSideBtn = "arrow",
  switchValue = false,
  onSwitchChange,
  onPress,
  showBadge = false,
  badgeText,
}) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={rightSideBtn === "switch" || !onPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftSection}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
          <Ionicons name={icon as any} size={20} color={AppColors.White} />
        </View>
        <View style={styles.textContainer}>
          <Caption style={[styles.title, { color: theme.colors.text }]}>
            {title}
          </Caption>
          {subtitle && (
            <Span style={[styles.subtitle, { color: theme.colors.text }]}>
              {subtitle}
            </Span>
          )}
        </View>
      </View>

      <View style={styles.rightSection}>
        {showBadge && badgeText && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badgeText}</Text>
          </View>
        )}
        {rightSideBtn === "switch" ? (
          <Switch
            value={switchValue}
            onValueChange={onSwitchChange}
            trackColor={{
              false: AppColors.SlateGray,
              true: AppColors.AquaGreen,
            }}
            thumbColor={AppColors.White}
          />
        ) : rightSideBtn === "arrow" ? (
          <Ionicons
            name="chevron-forward"
            size={20}
            color={theme.colors.icon + 90}
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: AppColors.NavyBlue,
  },
  subtitle: {
    color: AppColors.SlateGray,
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  badge: {
    backgroundColor: AppColors.CoralRed,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 8,
  },
  badgeText: {
    color: AppColors.White,
  },
});

export default SettingsRow;
