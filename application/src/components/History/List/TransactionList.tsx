import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { formatAmount } from "../../../utils";
import { TransactionItem } from "../../Card/TransactionItem";
import { Label, Span } from "../../ui/Text";

interface TransactionListProps {
  transactions: any[];
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
}) => {
  const { theme } = useTheme();

  const calculateDateTotal = (items: any[]) => {
    return items.reduce((total, item) => {
      return total + (item.type === "credit" ? item.amount : -item.amount);
    }, 0);
  };

  return (
    <View style={Styles.container}>
      {transactions?.map((item, index) => {
        const totalAmount = calculateDateTotal(item?.data);
        const { formatted, isNegative } = formatAmount(totalAmount);
        const transactionCount = item?.data?.length;

        return (
          <View key={index}>
            <View
              style={[
                Styles.dateBox,
                { backgroundColor: theme.colors.border + 10 },
              ]}
            >
              <View style={Styles.leftSection}>
                <Label style={[Styles.dateText, { color: theme.colors.text }]}>
                  {item?.date}
                </Label>
                <Span
                  style={[Styles.countText, { color: theme.colors.text + 80 }]}
                >
                  {transactionCount} transaction
                  {transactionCount !== 1 ? "s" : ""}
                </Span>
              </View>

              <View style={Styles.rightSection}>
                <Label
                  style={[
                    isNegative ? Styles.negativeAmount : Styles.positiveAmount,
                  ]}
                >
                  {formatted}
                </Label>
              </View>
            </View>

            {item?.data.map((item: any, index: number) => (
              <TransactionItem
                key={index}
                item={item}
                isLast={transactionCount - 1 === index}
              />
            ))}
          </View>
        );
      })}
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  dateBox: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: AppColors.SlateGray + 10,
    marginVertical: 4,
  },
  leftSection: {
    flex: 1,
  },
  rightSection: {
    alignItems: "flex-end",
  },
  dateText: {
    color: AppColors.SlateGray,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  countText: {
    color: AppColors.SlateGray + 90,
  },
  totalAmount: {
    fontWeight: "600",
  },
  positiveAmount: {
    color: AppColors.NeonGreen,
  },
  negativeAmount: {
    color: AppColors.CoralRed,
  },
});
