import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { GestureResponderEvent, StyleSheet, View } from "react-native";
import Button from ".";
import { useTheme } from "../../../contexts/ThemeContext";
import { Label } from "../Text";

interface BackButtonProps {
  title?: string;
  onPress?: (event: GestureResponderEvent) => void;
}

const BackButton: React.FC<BackButtonProps> = ({ title, onPress }) => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const handleBack = (event: GestureResponderEvent) => {
    if (onPress) {
      onPress(event);
    } else {
      navigation.goBack();
    }
  };

  return (
    <Button onPress={handleBack} variant="ghost" style={styles.button}>
      <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
      {title && (
        <View>
          <Label>{title}</Label>
        </View>
      )}
    </Button>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "flex-start",
    alignItems: "center",
    paddingHorizontal: 10,
  },
});
