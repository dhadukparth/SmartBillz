import { Ionicons } from "@expo/vector-icons";
import moment from "moment";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import AppStatusBar from "../../../components/StatusBar";
import { Caption, Label, P, Span } from "../../../components/ui/Text";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";

interface Notification {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  isRead: boolean;
  datetime: Date;
  type: "info" | "warning" | "success" | "error";
}

const NotificationHistory: React.FC = () => {
  const { theme } = useTheme();

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      icon: "notifications",
      title: "Welcome to our app!",
      description:
        "Thanks for joining us. Explore all the amazing features we have to offer.",
      isRead: false,
      datetime: new Date("2024-01-15T10:30:00"),
      type: "info",
    },
    {
      id: "2",
      icon: "cash",
      title: "Payment Successful",
      description: "Your payment of $29.99 has been processed successfully.",
      isRead: true,
      datetime: new Date("2024-01-14T15:45:00"),
      type: "success",
    },
    {
      id: "3",
      icon: "warning",
      title: "Account Security Alert",
      description:
        "We noticed a login from a new device. If this wasn't you, please secure your account.",
      isRead: false,
      datetime: new Date("2024-01-13T09:15:00"),
      type: "warning",
    },
    {
      id: "4",
      icon: "checkmark-circle",
      title: "Profile Updated",
      description: "Your profile information has been successfully updated.",
      isRead: true,
      datetime: new Date("2024-01-12T14:20:00"),
      type: "success",
    },
    {
      id: "5",
      icon: "close-circle",
      title: "Failed to Sync",
      description:
        "Unable to sync your data. Please check your internet connection and try again.",
      isRead: false,
      datetime: new Date("2024-01-11T11:00:00"),
      type: "error",
    },
    {
      id: "6",
      icon: "mail-outline",
      title: "Email Verification",
      description:
        "Please verify your email address to complete your account setup.",
      isRead: true,
      datetime: new Date("2024-01-10T16:30:00"),
      type: "info",
    },
  ]);

  const formatDateTime = (date: Date): string => {
    const now = moment();
    const input = moment(date);
    const diffInHours = now.diff(input, "hours");

    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else {
      return input.format("MMM, DD YYYY hh:mm A"); // e.g., Jul, 28 2025 03:15 PM
    }
  };

  const getTypeColor = (type: Notification["type"]): string => {
    switch (type) {
      case "success":
        return "#10b981";
      case "warning":
        return "#F59E0B";
      case "error":
        return "#EF4444";
      default:
        return "#3B82F6";
    }
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const deleteNotification = (id: string) => {
    Alert.alert(
      "Delete Notification",
      "Are you sure you want to delete this notification?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setNotifications((prev) => prev.filter((notif) => notif.id !== id));
          },
        },
      ]
    );
  };

  const renderNotificationItem = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
        },
      ]}
      onPress={() => markAsRead(item.id)}
      onLongPress={() => deleteNotification(item.id)}
      activeOpacity={0.8}
    >
      <View style={styles.notificationContent}>
        <View style={styles.iconContainer}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: getTypeColor(item.type) },
            ]}
          >
            <Ionicons name={item.icon} size={22} color={AppColors.White} />
          </View>
          {!item.isRead && <View style={styles.unreadIndicator} />}
        </View>

        <View style={styles.textContent}>
          <P
            style={[
              styles.title,
              {
                color: theme.colors.text,
              },
            ]}
          >
            {item.title}
          </P>
          <Label
            style={[
              styles.description,
              {
                color: theme.colors.text,
              },
            ]}
            numberOfLines={2}
          >
            {item.description}
          </Label>
          <Span
            style={[
              styles.datetime,
              {
                color: theme.colors.text + 90,
              },
            ]}
          >
            {formatDateTime(item.datetime)}
          </Span>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <AppStatusBar />

      <NormalHeader title="Notifications" />

      {notifications.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🔔</Text>
          <P
            style={[
              styles.emptyTitle,
              {
                color: theme.colors.text,
              },
            ]}
          >
            No notifications
          </P>
          <Caption
            style={[
              styles.emptyDescription,
              {
                color: theme.colors.border,
              },
            ]}
          >
            You're all caught up! Check back later for new updates.
          </Caption>
        </View>
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderNotificationItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
  },
  notificationItem: {
    backgroundColor: AppColors.White,
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowColor: AppColors.Black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 5,
    overflow: "hidden",
  },
  notificationContent: {
    flexDirection: "row",
  },
  iconContainer: {
    position: "relative",
    marginRight: 12,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  unreadIndicator: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: AppColors.CoralRed,
    borderWidth: 2,
    borderColor: AppColors.White,
  },
  textContent: {
    flex: 1,
  },
  title: {
    color: AppColors.SlateGray,
  },
  description: {
    color: AppColors.SlateGray + 80,
  },
  datetime: {
    color: AppColors.SlateGray + 60,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
    opacity: 0.5,
  },
  emptyTitle: {
    marginBottom: 8,
  },
  emptyDescription: {
    textAlign: "center",
    lineHeight: 24,
  },
});

export default NotificationHistory;
