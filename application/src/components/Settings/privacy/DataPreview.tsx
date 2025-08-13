import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";
import { H6, Label, P } from "../../ui/Text";

interface UserData {
  profile: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    createdAt: string;
    lastLoginAt: string;
  };
  preferences: {
    notifications: boolean;
    theme: string;
    language: string;
  };
  activity: Array<{
    id: string;
    action: string;
    timestamp: string;
    details?: string;
  }>;
  usage: {
    totalSessions: number;
    totalTimeSpent: number;
    featuresUsed: string[];
  };
}

interface DataPreviewProps {
  userData: UserData;
}

export const DataPreview: React.FC<DataPreviewProps> = ({ userData }) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <H6
        style={[
          styles.title,
          {
            color: theme.colors.text,
          },
        ]}
      >
        Data Preview
      </H6>
      <ScrollView
        style={styles.previewContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <H6
            style={{
              color: theme.colors.text,
              fontSize: 14,
            }}
          >
            Profile Information
          </H6>
          <Label style={[styles.item, { color: theme.colors.text + 90 }]}>
            • Name: {userData.profile.name}
          </Label>
          <Label style={[styles.item, { color: theme.colors.text + 90 }]}>
            • Email: {userData.profile.email}
          </Label>
          <Label style={[styles.item, { color: theme.colors.text + 90 }]}>
            • Member since:{" "}
            {new Date(userData.profile.createdAt).toLocaleDateString()}
          </Label>
        </View>

        <View style={styles.section}>
          <P
            style={{
              color: theme.colors.text,
              fontSize: 14,
            }}
          >
            Usage Statistics
          </P>
          <Label style={[styles.item, { color: theme.colors.text + 90 }]}>
            • Total sessions: {userData.usage.totalSessions}
          </Label>
          <Label style={[styles.item, { color: theme.colors.text + 90 }]}>
            • Time spent: {Math.round(userData.usage.totalTimeSpent / 3600)}{" "}
            hours
          </Label>
          <Label style={[styles.item, { color: theme.colors.text + 90 }]}>
            • Features used: {userData.usage.featuresUsed.length}
          </Label>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    borderRadius: 15,
    padding: 16,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    marginBottom: 16,
    textAlign: "center",
  },
  previewContent: {
    maxHeight: 200,
  },
  section: {
    marginBottom: 16,
  },
  item: {
    marginBottom: 4,
  },
});
