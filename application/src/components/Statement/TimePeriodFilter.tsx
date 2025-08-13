import moment from "moment";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { Label } from "../ui/Text";

interface TimePeriodFilterProps {
  selectPeriod: any;
  onPeriodSelect: (select: any) => void;
}

export const timePeriods = [
  {
    id: "all",
    label: "All",
    start: "",
    end: "",
  },
  {
    id: "1month",
    label: "1 Month",
    start: moment().startOf("month").toISOString(),
    end: moment().endOf("month").toISOString(),
  },
  {
    id: "6months",
    label: "6 Months",
    start: moment().subtract(6, "months").startOf("month").toISOString(),
    end: moment().endOf("month").toISOString(),
  },
  {
    id: "1year",
    label: "1 Year",
    start: moment().subtract(1, "year").startOf("month").toISOString(),
    end: moment().endOf("month").toISOString(),
  },
  {
    id: "custom",
    label: "Custom",
    start: "",
    end: "",
  },
];

export const TimePeriodFilter: React.FC<TimePeriodFilterProps> = ({
  selectPeriod,
  onPeriodSelect,
}) => {
  const { theme } = useTheme();
  const renderPeriodButton = (period: any) => {
    const isSeleted = period?.id === selectPeriod?.id;
    return (
      <TouchableOpacity
        key={period.id}
        style={[
          styles.periodButton,
          isSeleted
            ? {
                backgroundColor: theme.colors.primary,
                borderColor: theme.colors.primary,
              }
            : {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
              },
        ]}
        onPress={() => onPeriodSelect(period)}
      >
        <Label
          style={[
            isSeleted
              ? {
                  color: theme.colors.white,
                }
              : {
                  color: theme.colors.text,
                },
          ]}
        >
          {period.label}
        </Label>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.periodContainer}
      contentContainerStyle={styles.periodContent}
    >
      {timePeriods.map(renderPeriodButton)}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  periodContainer: {
    paddingVertical: 16,
  },
  periodContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  periodButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 60,
    alignItems: "center",
    borderWidth: 0.5,
  },
});
