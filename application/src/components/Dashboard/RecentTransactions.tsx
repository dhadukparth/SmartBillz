import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { TransactionItem } from "../Card/TransactionItem";
import { H5 } from "../ui/Text";

interface RecentTransactionsProps {
  transactions: any[];
}

export const DashboardRecentTransactions: React.FC<RecentTransactionsProps> = ({
  transactions,
}) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
          borderColor: theme.colors.border + 80,
        },
      ]}
    >
      <H5 style={[styles.title, { color: theme.colors.text }]}>
        Recent Transactions
      </H5>

      {transactions?.map((transaction, index) => (
        <TransactionItem
          key={index}
          isLast={transactions.length - 1 === index}
          item={transaction}
          containerStyles={{
            paddingHorizontal: 0,
          }}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    borderRadius: 16,
    padding: 20,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 0.5
  },
  title: {
    marginBottom: 8,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
});
