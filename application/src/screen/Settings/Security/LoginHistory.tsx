import moment from "moment";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import AppStatusBar from "../../../components/StatusBar";
import Button from "../../../components/ui/Button";
import { Caption, H5, Label, P, Span } from "../../../components/ui/Text";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { AuthService } from "../../../service/auth";

interface LoginSession {
  id: string;
  deviceName: string;
  deviceType: "mobile" | "desktop" | "tablet" | "web";
  deviceIcon: string;
  location: string;
  ipAddress: string;
  loginDateTime: Date;
  isCurrentSession: boolean;
  isSuspicious?: boolean;
}

const LoginHistoryScreen: React.FC = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [loginHistory, setLoginHistory] = useState<any>(null);
  
  const doFetchLoginHistory = async () => {
    await AuthService.getLoginHistory({
      setLoading,
      onSuccess(data) {
        setLoginHistory(data?.data);
      },
    });
  };

  useEffect(() => {
    doFetchLoginHistory();
  }, []);

  const getDeviceColorIcon = (deviceType: string): any => {
    switch (deviceType?.toLowerCase()) {
      case "mobile":
        return {
          color: "#10B981",
          icon: "📱",
        };
      case "android":
        return {
          color: "#10B981",
          icon: "📱",
        };
      case "desktop":
        return {
          color: "#3B82F6",
          icon: "💻",
        };
      case "computer":
        return {
          color: "#3B82F6",
          icon: "💻",
        };
      case "web":
        return {
          color: "#F59E0B",
          icon: "🌐",
        };
      default:
        return "#6B7280";
    }
  };

  const renderLoginItem = ({ item }: { item: any }) => (
    <View
      style={[
        styles.loginItem,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
          borderColor: theme.colors.border + 80,
        },
      ]}
    >
      <View style={styles.loginContent}>
        <View style={styles.deviceInfo}>
          <View
            style={[
              styles.deviceIconContainer,
              { backgroundColor: getDeviceColorIcon(item?.deviceType)?.color },
            ]}
          >
            <Text style={styles.deviceIcon}>{getDeviceColorIcon(item?.deviceType)?.icon}</Text>
          </View>

          <View style={styles.deviceDetails}>
            <View style={styles.deviceHeader}>
              <Caption
                style={[styles.deviceName, { color: theme.colors.text }]}
                numberOfLines={2}
              >
                {item?.deviceName}
              </Caption>
              {item?.isCurrentSession && (
                <View style={styles.currentBadge}>
                  <Span style={styles.currentBadgeText}>Current</Span>
                </View>
              )}
            </View>

            <Span style={[styles.location, { color: theme.colors.text + 90 }]}>
              {item?.location}
            </Span>
            <Span style={[styles.ipAddress, { color: theme.colors.text + 90 }]}>
              IP: {item?.ipAddress}
            </Span>

            <View style={styles.timeInfo}>
              <Span style={styles.relativeTime}>
                {moment.unix(item?.loginDateTime).format("MMM DD, YYYY")}
              </Span>
              <Span
                style={[styles.exactTime, { color: theme.colors.text + 80 }]}
              >
                {moment.unix(item?.loginDateTime).format("HH:mm A")}
              </Span>
            </View>
          </View>
        </View>

        {!item.isCurrentSession && (
          <Button variant="destructive" size="xs">
            Revoke
          </Button>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <AppStatusBar />
      <NormalHeader title="Login History" />

      <FlatList
        data={loginHistory?.list}
        renderItem={renderLoginItem}
        keyExtractor={(item) => item?._id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={true}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔒</Text>
            <P style={styles.emptyTitle}>No Login History</P>
            <Label style={styles.emptyDescription}>
              Your login sessions will appear here
            </Label>
          </View>
        }
        ListHeaderComponent={
          <View
            style={[
              styles.statsSection,
              {
                backgroundColor: theme.colors.background,
                shadowColor: theme.colors.shadow,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <View style={styles.statItem}>
              <H5 style={styles.statNumber}>{loginHistory?.total || 0}</H5>
              <Label style={styles.statLabel}>Total Sessions</Label>
            </View>
            <View style={styles.statItem}>
              <H5 style={styles.statNumber}>{loginHistory?.active || 0}</H5>
              <Label style={styles.statLabel}>Active Sessions</Label>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  alertSection: {
    paddingVertical: 16,
  },
  alertContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  alertText: {
    flex: 1,
  },
  alertTitle: {
    color: AppColors.CoralRed,
    marginBottom: 2,
  },
  alertDescription: {
    color: AppColors.CoralRed + 90,
  },
  statsSection: {
    flexDirection: "row",
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 5,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    color: "#3B82F6",
  },
  statNumberAlert: {
    color: "#DC2626",
  },
  statLabel: {
    color: "#718096",
    marginTop: 4,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  loginItem: {
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 5,
    borderWidth: 0.5,
  },
  loginContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  deviceInfo: {
    flexDirection: "row",
    flex: 1,
  },
  deviceIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  deviceIcon: {
    fontSize: 24,
  },
  deviceDetails: {
    flex: 1,
  },
  deviceHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  deviceName: {
    color: AppColors.SlateGray,
    marginRight: 8,
    maxWidth: 125,
  },
  currentBadge: {
    backgroundColor: AppColors.AquaGreen,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 4,
  },
  currentBadgeText: {
    color: AppColors.White,
  },
  suspiciousBadge: {
    backgroundColor: AppColors.SoftWhite,
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  suspiciousBadgeText: {
    fontSize: 12,
  },
  location: {
    color: AppColors.SlateGray + 80,
    marginBottom: 2,
  },
  ipAddress: {
    color: AppColors.SlateGray + 80,
    marginBottom: 8,
  },
  timeInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  relativeTime: {
    color: AppColors.SkyBlue,
  },
  exactTime: {
    color: AppColors.SlateGray + 80,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
    opacity: 0.5,
  },
  emptyTitle: {
    color: AppColors.Black,
    marginBottom: 8,
  },
  emptyDescription: {
    color: AppColors.SlateGray + 80,
    textAlign: "center",
  },
});

export default LoginHistoryScreen;
