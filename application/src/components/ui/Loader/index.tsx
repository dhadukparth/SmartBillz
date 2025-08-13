import React, { memo, useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View, ViewStyle } from "react-native";

interface LoaderProps {
  size?: number;
  colors?: string[];
  speed?: number;
  strokeWidth?: number;
  style?: ViewStyle;
}

const Loader: React.FC<LoaderProps> = ({
  size = 24,
  colors = ["#F59E0B", "#EF4444", "#10B981", "#3B82F6", "#8B5CF6"],
  speed = 1000,
  strokeWidth = 3,
  style,
}) => {
  const [currentColorIndex, setCurrentColorIndex] = useState(0);

  useEffect(() => {
    // Color change interval
    const colorChangeInterval = setInterval(() => {
      setCurrentColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
    }, speed);

    return () => {
      clearInterval(colorChangeInterval);
    };
  }, [colors.length, speed]);

  const currentColor = colors[currentColorIndex];

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={currentColor} />
    </View>
  );
};

export default memo(Loader);

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
});
