import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { H6 } from "../ui/Text";

const SettingsSection: React.FC<any> = ({ title, children }) => {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <H6
        style={[
          styles.title,
          {
            color: theme.colors.text,
          },
        ]}
      >
        {title}
      </H6>
      <View
        style={[
          styles.content,
          {
            backgroundColor: theme.colors.background,
            shadowColor: theme.colors.shadow,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 12,
    marginBottom: 6,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  content: {
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    overflow: "hidden",
  },
});

export default SettingsSection;
