import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import { formatAmount } from "../../utils";
import { TransactionItem } from "../Card/TransactionItem";
import { H6, Label } from "../ui/Text";

interface StatementListProps {
  statements: any[];
}

export const StatementList: React.FC<StatementListProps> = ({ statements }) => {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      {statements?.map((statement, index) => {
        const { formatted, isNegative } = formatAmount(statement?.total);
        return (
          <View key={index} style={styles.monthGroup}>
            <View
              style={[
                styles.monthHeader,
                {
                  borderBottomColor: theme.colors.border + 30,
                  backgroundColor: theme.colors.border + 30,
                },
              ]}
            >
              <H6 style={{ color: theme.colors.text }}>{statement?.month}</H6>
              <Label style={isNegative ? styles.positive : styles.negative}>
                {formatted}
              </Label>
            </View>

            {statement?.data?.map((item: any, index: number) => (
              <View key={index} style={{ paddingHorizontal: 8 }}>
                <TransactionItem
                  isLast={statement?.data.length - 1 === index}
                  item={item}
                  containerStyles={{
                    paddingHorizontal: 0,
                  }}
                />
              </View>
            ))}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  monthGroup: {
    marginBottom: 8,
  },
  monthHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  negative: {
    color: AppColors.CoralRed,
  },
  positive: {
    color: AppColors.AquaGreen,
  },
});
