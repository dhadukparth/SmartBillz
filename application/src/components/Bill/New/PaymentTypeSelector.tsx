import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppColors from "../../../constants/Colors";
import { Options } from "../../../types";
import { THEME } from "../../../types/theme";
import { Caption, Label } from "../../ui/Text";
import { paymentTypes } from "../../../constants";

interface PaymentTypeSelectorProps {
  themes: THEME;
  selected: Options | null;
  onChange: (type: Options) => void;
  error?: string;
}

export const NewBillPaymentType: React.FC<PaymentTypeSelectorProps> = ({
  themes,
  selected,
  onChange,
  error,
}) => {
  
  return (
    <View style={styles.container}>
      <Caption style={[styles.label, { color: themes.colors.text }]}>
        Payment Type
      </Caption>
      <View style={styles.optionsContainer}>
        {paymentTypes?.map((item, index) => {
          const isSelected = selected && selected.value === item.value;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                isSelected
                  ? styles.selectedOption
                  : {
                      backgroundColor: themes.colors.background,
                      borderColor: themes.colors.border + 60,
                    },
              ]}
              onPress={() =>
                onChange({
                  label: item.label,
                  value: item.value,
                })
              }
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={isSelected ? themes.colors.white : themes.colors.icon}
              />
              <Caption
                style={[
                  styles.optionText,
                  isSelected
                    ? {
                        color: themes.colors.white,
                      }
                    : {
                        color: themes.colors.text,
                      },
                ]}
              >
                {item.label}
              </Caption>
            </TouchableOpacity>
          );
        })}
      </View>
      {error && <Label style={{ color: AppColors.CoralRed }}>{error}</Label>}
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    color: AppColors.Black,
    marginBottom: 6,
  },
  optionsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  option: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  selectedOption: {
    backgroundColor: AppColors.Primary,
    borderColor: AppColors.Primary,
  },
  optionText: {
    color: AppColors.SlateGray,
    marginLeft: 8,
  },
});
