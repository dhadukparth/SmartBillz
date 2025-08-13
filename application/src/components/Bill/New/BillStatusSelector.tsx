import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { Options } from "../../../types";
import { Caption, Span } from "../../ui/Text";
import { paymentStatusList } from "../../../constants";

interface BillStatusSelectorProps {
  selected: Options | null;
  onChange: (select: Options) => void;
  error?: string;
}

export const NewBillBillStatus: React.FC<BillStatusSelectorProps> = ({
  selected,
  onChange,
  error,
}) => {
  const { theme } = useTheme();
  
  return (
    <View style={styles.container}>
      <Caption style={[styles.label, { color: theme.colors.text }]}>
        Bill Status
      </Caption>
      <View style={styles.statusGrid}>
        {paymentStatusList.map((status, index) => {
          const isSelected = selected?.value === status.value;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.statusOption,
                {
                  backgroundColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.background,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.border + 60,
                },
              ]}
              onPress={() => onChange(status)}
            >
              <Caption
                style={{
                  color: isSelected ? theme.colors.white : theme.colors.text,
                }}
              >
                {status.label}
              </Caption>
            </TouchableOpacity>
          );
        })}
      </View>
      {error && <Span style={{color: AppColors.CoralRed}}>{error}</Span>}
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 6,
  },
  statusGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statusOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: "47%",
  },
});
