import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import moment from "moment";
import React, { useMemo } from "react";
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { categoriesList } from "../../constants";
import AppColors from "../../constants/Colors";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { AppNavigationProps } from "../../types/navigation";
import { formatAmount } from "../../utils";
import { Caption, P, Span } from "../ui/Text";

interface TransactionItemProps {
  item: any;
  isLast: boolean;
  containerStyles?: StyleProp<ViewStyle>;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  item,
  isLast,
  containerStyles = {},
}) => {
  const { theme } = useTheme();
  const navigation = useNavigation<AppNavigationProps>();

  const handlePress = () => {
    navigation.navigate(AppRoutes.App.ViewBill, {
      billId: item?.billId,
    });
  };

  const categoryIcon = useMemo(()=>{
    const findCat = categoriesList.find((i)=> i.value === item?.category)
    return findCat?.icon
  },[item?.category])

  return (
    <TouchableOpacity
      style={[
        Styles.container,
        containerStyles,
        isLast && { borderBottomWidth: 0 },
      ]}
      onPress={handlePress}
    >
      <View
        style={[
          Styles.iconContainer,
          { backgroundColor: theme.colors.border + 50 },
        ]}
      >
        <Ionicons
          name={categoryIcon as any}
          size={20}
          color={theme.colors.icon}
        />
      </View>
      <View style={Styles.contentContainer}>
        <View style={Styles.leftContent}>
          <Caption style={[Styles.name, { color: theme.colors.text }]}>
            {item?.title || item?.category}
          </Caption>
          <Span style={[Styles.datetime, { color: theme.colors.text + 80 }]}>
            {moment.unix(item?.date).format("dddd, MMM DD YYYY HH:mm")}
          </Span>
        </View>
        <View style={Styles.rightContent}>
          <P
            style={[
              item?.paymentType === "credit"
                ? Styles.creditAmount
                : Styles.debitAmount,
            ]}
          >
            {formatAmount(item?.amount).formatted}
          </P>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const Styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.SlateGray + 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  contentContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftContent: {
    flex: 1,
  },
  rightContent: {
    alignItems: "flex-end",
  },
  name: {
    color: AppColors.Black,
    textTransform: "capitalize",
  },
  category: {
    color: AppColors.DarkGray + 80,
  },
  creditAmount: {
    color: AppColors.NeonGreen,
  },
  debitAmount: {
    color: AppColors.CoralRed,
  },
  datetime: {
    color: AppColors.SlateGray + 80,
  },
});
