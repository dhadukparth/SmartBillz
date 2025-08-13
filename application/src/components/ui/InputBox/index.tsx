import { Ionicons } from "@expo/vector-icons"; // Make sure this is installed
import React, { forwardRef, memo, useState } from "react";
import {
  Pressable,
  TextInput as RNTextInput,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import AppColors from "../../../constants/Colors";
import AppFonts from "../../../constants/Fonts";
import { useTheme } from "../../../contexts/ThemeContext";
import { Caption, Label } from "../Text";

type IconType = {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  position?: "left" | "right";
};

interface InputBoxProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
  groupStyle?: StyleProp<ViewStyle>;
  extra?: React.ReactNode;
  icon?: IconType;
}

const InputBox = forwardRef<RNTextInput, InputBoxProps>(
  (
    {
      label,
      error,
      style,
      extra,
      isPassword = false,
      groupStyle,
      icon,
      ...props
    },
    ref
  ) => {
    const [secureText, setSecureText] = useState(isPassword);
    const { theme } = useTheme();

    return (
      <View style={[styles.inputGroup, groupStyle]}>
        {label && (
          <Caption style={{ color: theme.colors.text }}>{label}</Caption>
        )}
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.colors.background,
              borderColor: error ? AppColors.CoralRed : theme.colors.border + 60,
            },
          ]}
        >
          {icon && icon?.position !== "right" && (
            <Ionicons name={icon?.name} size={icon?.size} color={icon?.color} />
          )}
          <TextInput
            ref={ref}
            style={[styles.input, { color: theme.colors.text }, style]}
            placeholderTextColor={theme.colors.text + 80}
            secureTextEntry={secureText}
            {...props}
          />
          {icon && icon?.position === "right" && !isPassword && (
            <Ionicons name={icon?.name} size={icon?.size} color={icon?.color} />
          )}
          {isPassword && (
            <Pressable onPress={() => setSecureText((prev) => !prev)}>
              <Ionicons
                name={secureText ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#666"
              />
            </Pressable>
          )}
        </View>
        {error ? <Label style={styles.errorText}>{error}</Label> : null}
        {extra && extra}
      </View>
    );
  }
);

export default memo(InputBox);

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 20,
    position: "relative",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: AppColors.Black,
    fontFamily: AppFonts.Inter.Regular,
  },
  errorText: {
    marginTop: 4,
    color: AppColors.CoralRed,
  },
});
