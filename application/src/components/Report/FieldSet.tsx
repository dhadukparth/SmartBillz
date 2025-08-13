import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import { H6 } from "../ui/Text";

interface FieldSetProps {
  title: string;
  children: React.ReactNode;
  icon?: string;
}

export const FieldSet: React.FC<FieldSetProps> = ({
  title,
  children,
  icon,
}) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        Styles.fieldSet,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <View
        style={[
          Styles.fieldSetHeader,
          { backgroundColor: theme.colors.border + 60, borderBottomColor: theme.colors.border + 80 },
        ]}
      >
        <H6 style={[Styles.fieldSetTitle, { color: theme.colors.text }]}>
          {icon} {title}
        </H6>
      </View>
      <View style={Styles.fieldSetContent}>{children}</View>
    </View>
  );
};

const Styles = StyleSheet.create({
  fieldSet: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 15,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  fieldSetHeader: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderBottomWidth: 1,
  },
  fieldSetTitle: {
    color: AppColors.SlateGray,
  },
  fieldSetContent: {
    padding: 16,
  },
});
