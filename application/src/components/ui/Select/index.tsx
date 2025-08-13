import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import AppColors from "../../../constants/Colors";
import AppFonts from "../../../constants/Fonts";
import { useTheme } from "../../../contexts/ThemeContext";
import { Options } from "../../../types";
import { Caption, Label } from "../Text";

interface SelectBoxProps {
  value?: Options;
  optionList: Options[];
  name: string;
  label: string;
  disabled?: boolean;
  placeholder?: string;
  error?: string;
  dropdownStyle?: StyleProp<ViewStyle>;
  extra?: React.ReactNode;
  onChange?: (select: Options) => void;
  groupStyle?: StyleProp<ViewStyle>;
  handleClear?: () => void;
}

const SelectBox: React.FC<SelectBoxProps> = ({
  optionList,
  label,
  name,
  value,
  disabled = false,
  placeholder = "select option",
  dropdownStyle,
  extra,
  error,
  groupStyle,
  onChange = () => {},
  handleClear,
  ...reset
}) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.inputGroup, groupStyle]}>
      {label && <Caption style={{ color: theme.colors.text }}>{label}</Caption>}
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.background,
            borderColor: error ? AppColors.CoralRed : theme.colors.border + 60,
          },
        ]}
      >
        <Dropdown
          data={optionList}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={placeholder}
          style={[styles.dropdown, dropdownStyle]}
          containerStyle={{
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.border + 60,
            marginTop: 8,
          }}
          placeholderStyle={[styles.commonText, { color: theme.colors.text }]}
          inputSearchStyle={[
            styles.commonText,
            {
              color: theme.colors.text,
              backgroundColor: theme.colors.background,
            },
          ]}
          itemTextStyle={[styles.optionList, { color: theme.colors.text }]}
          selectedTextStyle={[
            styles.selectedText,
            { color: theme.colors.text },
          ]}
          activeColor={theme.colors.primary}
          searchPlaceholder="Search..."
          value={value}
          renderItem={(item: Options) => {
            const isDisabled = item.disabled || false;
            return (
              <Pressable
                style={[
                  { paddingVertical: 12, paddingHorizontal: 12 },
                  isDisabled && {
                    backgroundColor: theme.colors.border + 40,
                  },
                ]}
                disabled={!isDisabled}
              >
                <Label style={{ color: theme.colors.text }}>{item.label}</Label>
              </Pressable>
            );
          }}
          disable={disabled}
          onChange={onChange}
          {...reset}
        />
        {value?.label?.length && handleClear ? (
          <Pressable style={styles.clearBox} onPress={handleClear}>
            <Ionicons
              name="close"
              size={18}
              style={{ color: AppColors.SlateGray }}
            />
          </Pressable>
        ) : null}
        {extra && extra}
      </View>
      {error ? <Label style={styles.errorText}>{error}</Label> : null}
    </View>
  );
};

export default SelectBox;

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 24,
    position: "relative",
  },
  inputContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
  },
  dropdown: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    width: "100%",
  },
  commonText: {
    fontSize: 14,
    fontFamily: AppFonts.Poppins.Regular,
  },
  optionList: {
    fontSize: 14,
    fontFamily: AppFonts.Poppins.Regular,
  },
  selectedText: {
    fontSize: 14,
    fontFamily: AppFonts.Poppins.Regular,
    color: AppColors.Black,
  },
  clearBox: {
    position: "absolute",
    right: 40,
    top: 11,
  },
  errorText: {
    marginTop: 2,
    color: "#f00",
    fontSize: 12,
  },
});
