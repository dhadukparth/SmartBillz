import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { Caption, H5, Label } from "../ui/Text";

interface Notification {
  id: string;
  title: string;
  time: string;
  type: "statement" | "payment" | "reminder";
}

interface RecentNotificationsProps {
  notifications: Notification[];
}

export const DashboardRecentNotifications: React.FC<
  RecentNotificationsProps
> = ({ notifications }) => {
  const { theme } = useTheme();

  const handleNotificationPress = (notificationId: string) => {
  };

  const getIconAndColor = (type: string) => {
    switch (type) {
      case "statement":
        return {
          icon: "document-text-outline" as keyof typeof Ionicons.glyphMap,
          color: "#3B82F6",
        };
      case "payment":
        return {
          icon: "arrow-down-outline" as keyof typeof Ionicons.glyphMap,
          color: "#10B981",
        };
      case "reminder":
        return {
          icon: "time-outline" as keyof typeof Ionicons.glyphMap,
          color: "#F59E0B",
        };
      default:
        return {
          icon: "notifications-outline" as keyof typeof Ionicons.glyphMap,
          color: "#6B7280",
        };
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
          borderColor: theme.colors.border + 80,
        },
      ]}
    >
      <H5 style={[styles.title, { color: theme.colors.text }]}>
        Recent Notifications
      </H5>

      {notifications.map((notification, index) => {
        const { icon, color } = getIconAndColor(notification.type);
        return (
          <TouchableOpacity
            key={index}
            style={styles.notificationItem}
            onPress={() => handleNotificationPress(notification.id)}
          >
            <View
              style={[styles.iconContainer, { backgroundColor: `${color}20` }]}
            >
              <Ionicons name={icon} size={20} color={color} />
            </View>

            <View style={styles.notificationInfo}>
              <Caption style={{ color: theme.colors.text }}>
                {notification.title}
              </Caption>
              <Label style={{ color: theme.colors.text + 80 }}>
                {notification.time}
              </Label>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    marginVertical: 6,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    marginBottom: 8,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  notificationInfo: {
    flex: 1,
  },
});
