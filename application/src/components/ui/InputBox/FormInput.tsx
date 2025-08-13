import { Ionicons } from "@expo/vector-icons";
import { useField } from "formik";
import React, { forwardRef, memo } from "react";
import { TextInput as RNTextInput, TextInputProps } from "react-native";
import InputBox from ".";

type IconType = {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  position?: "left" | "right";
};

interface FormInputBoxProps extends Omit<TextInputProps, 'value' | 'onChangeText' | 'onBlur'> {
  name: string; // Formik field name
  label: string;
  isPassword?: boolean;
  groupStyle?: any;
  extra?: React.ReactNode;
  icon?: IconType;
}

const FormInputBox = forwardRef<RNTextInput, FormInputBoxProps>(
  ({ name, label, isPassword = false, groupStyle, extra, icon, ...props }, ref) => {
    const [field, meta, helpers] = useField(name);

    return (
      <InputBox
        ref={ref}
        label={label}
        value={field.value}
        onChangeText={helpers.setValue}
        onBlur={() => helpers.setTouched(true)}
        error={meta.touched && meta.error ? meta.error : undefined}
        isPassword={isPassword}
        groupStyle={groupStyle}
        extra={extra}
        icon={icon}
        {...props}
      />
    );
  }
);

FormInputBox.displayName = 'FormInputBox';

export default memo(FormInputBox);