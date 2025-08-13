import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppColors from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import { Caption, Label, Span } from "../ui/Text";

interface ProfileActionProps {
  icon: string;
  title: string;
  subtitle?: string;
  iconColor: string;
  onPress: () => void;
  showBadge?: boolean;
  isLast?: boolean;
  badgeText?: string;
}

export const ProfileActionItem: React.FC<ProfileActionProps> = ({
  icon,
  title,
  subtitle,
  iconColor,
  onPress,
  showBadge = false,
  badgeText,
  isLast,
}) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.actionItem,
        isLast && { borderBottomWidth: 0 },
        {
          borderBottomColor: theme.colors.border + 80,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftSection}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
          <Ionicons name={icon as any} size={20} color={AppColors.White} />
        </View>
        <View style={styles.textContainer}>
          <Caption
            style={[
              styles.title,
              {
                color: theme.colors.text,
              },
            ]}
          >
            {title}
          </Caption>
          {subtitle && (
            <Label
              style={[
                styles.subtitle,
                {
                  color: theme.colors.text,
                },
              ]}
            >
              {subtitle}
            </Label>
          )}
        </View>
      </View>

      <View style={styles.rightSection}>
        {showBadge && badgeText && (
          <View style={styles.badge}>
            <Span style={styles.badgeText}>{badgeText}</Span>
          </View>
        )}
        <Ionicons
          name="chevron-forward"
          size={20}
          color={theme.colors.icon + 80}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.SoftWhite,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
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
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 6,
  },
  badgeText: {
    color: AppColors.White,
  },
});
