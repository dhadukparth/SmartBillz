import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, View } from "react-native";
import AppColors from "../../constants/Colors";
import { formatAmount } from "../../utils";
import { H3, H6, P } from "../ui/Text";

interface BalanceCardProps {
  totalBalance: number;
  income: number;
  expenses: number;
}

export const DashboardBalanceCard: React.FC<BalanceCardProps> = ({
  totalBalance,
  income,
  expenses,
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#3B82F6", "#1D4ED8"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <H6 style={styles.balanceLabel}>Total Balance</H6>
        <H3 style={styles.balanceAmount}>
          {formatAmount(totalBalance).formatted}
        </H3>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <View style={styles.statHeader}>
              <Ionicons name="arrow-up" size={16} color="#10B981" />
              <H6 style={styles.statLabel}>Income</H6>
            </View>
            <P style={styles.statAmount}>
              {formatAmount(income).formatted}
            </P>
          </View>

          <View style={styles.statItem}>
            <View style={styles.statHeader}>
              <Ionicons name="arrow-down" size={16} color="#EF4444" />
              <H6 style={styles.statLabel}>Expenses</H6>
            </View>
            <P style={styles.statAmount}>
              {formatAmount(expenses).formatted}
            </P>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical:6
  },
  card: {
    padding: 24,
    borderRadius: 20,
    shadowColor: "#3B82F6",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  balanceLabel: {
    color: AppColors.White,
  },
  balanceAmount: {
    color: AppColors.White,
    marginBottom: 20
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    flex: 1,
  },
  statHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  statLabel: {
    color: AppColors.White,
  },
  statAmount: {
    color: AppColors.White,
    marginLeft: 15
  },
});
