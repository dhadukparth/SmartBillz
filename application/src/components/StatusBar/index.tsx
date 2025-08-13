import React from "react";
import { StatusBar } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

interface AppStatusBarProps {
  backgroundColor?: string;
}

const AppStatusBar: React.FC<AppStatusBarProps> = ({ backgroundColor }) => {
  const { theme } = useTheme();
  return (
    <StatusBar
      barStyle={theme.dark ? "light-content" : "dark-content"}
      backgroundColor={backgroundColor || theme.colors.background}
      translucent={true}
      animated={false}
      hidden={false}
    />
  );
};

export default AppStatusBar;
