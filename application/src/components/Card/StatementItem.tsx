import { Ionicons } from "@expo/vector-icons";
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { categoriesList } from "../../constants";
import AppColors from "../../constants/Colors";
import { PaymentType } from "../../types";
import { formatAmount } from "../../utils";
import { Label, P } from "../ui/Text";

interface StatementItemProps {
  item: {
    name: string;
    date: string;
    time: string;
    amount: number;
    type: PaymentType;
    category: string;
  };
  isLast: boolean;
}

export const StatementItem: React.FC<StatementItemProps> = ({
  item,
  isLast,
}) => {
  const categoryIcon = useMemo(() => {
    const findCat = categoriesList.find((i) => i.value === item?.category);
    return findCat?.icon;
  }, [item?.category]);

  const { formatted: amount, isNegative } = formatAmount(item.amount);
  return (
    <View style={[styles.container, isLast && { borderBottomWidth: 0 }]}>
      <View style={styles.left}>
        <View style={styles.iconContainer}>
          <Ionicons
            name={categoryIcon as any}
            size={20}
            color={AppColors.SlateGray}
          />
        </View>
        <View style={styles.info}>
          <P style={styles.title}>{item.name}</P>
          <Label style={styles.date}>{`${item.date} ${item.time}`}</Label>
        </View>
      </View>

      <View style={styles.right}>
        <P style={[isNegative ? styles.unpaidText : styles.paidText]}>
          {amount}
        </P>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.SlateGray + 20,
    marginHorizontal: 16,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: AppColors.SlateGray + 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    color: AppColors.Black,
  },
  date: {
    color: AppColors.SlateGray + 80,
  },
  right: {
    alignItems: "flex-end",
  },
  paidText: {
    color: AppColors.NeonGreen,
  },
  unpaidText: {
    color: AppColors.CoralRed,
  },
});
