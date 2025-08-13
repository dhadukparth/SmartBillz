import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { formatAmount } from "../../../utils";
import { H3, Label, P } from "../../ui/Text";

interface ViewBillAmountProps {
  amount: number;
  date: string;
  status: "PAID" | "PENDING" | "OVERDUE";
}

export const ViewBillAmount: React.FC<ViewBillAmountProps> = ({
  amount,
  date,
  status,
}) => {
  const { theme } = useTheme();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PAID":
        return AppColors.NeonGreen;
      case "PENDING":
        return AppColors.LightOrange;
      case "OVERDUE":
        return AppColors.CoralRed;
      default:
        return AppColors.DarkGray;
    }
  };
  const { formatted } = formatAmount(amount);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <P style={{ color: theme.colors.text }}>Amount</P>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(status) },
          ]}
        >
          <Label style={styles.statusText}>{status}</Label>
        </View>
      </View>
      <H3 style={[styles.amount, { color: theme.colors.text }]}>{formatted}</H3>
      <View style={styles.dateContainer}>
        <Ionicons name="time-outline" size={16} color={theme.colors.text} />
        <Label style={[styles.date, { color: theme.colors.text }]}>
          {date}
        </Label>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: AppColors.White,
  },
  amount: {
    marginBottom: 8,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  date: {
    marginLeft: 6,
  },
});
