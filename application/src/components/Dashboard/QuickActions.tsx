import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  History,
  Plus,
  ReceiptText,
} from "../../assets/icons";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { RootNavigationProps } from "../../types/navigation";
import { Label } from "../ui/Text";

interface ActionButtonType {
  title: string;
  icon: (color: string) => React.ReactNode;
  onPress: (navigation: RootNavigationProps) => void;
}

const actions: ActionButtonType[] = [
  {
    title: "Add Bill",
    icon: (color) => <Plus color={color} />,
    onPress: (navigation) => {
      navigation.navigate(AppRoutes.App.NewBill);
    },
  },
  {
    title: "History",
    icon: (color) => <History color={color} />,
    onPress: (navigation) => {
      navigation.navigate(AppRoutes.App.History);
    },
  },
  {
    title: "Statement",
    icon: (color) => <ReceiptText color={color} />,
    onPress: (navigation) => {
      navigation.navigate(AppRoutes.App.Statement);
    },
  },
  {
    title: "Reports",
    icon: (color) => <FileText color={color} />,
    onPress: (navigation) => {
      navigation.navigate(AppRoutes.App.Report);
    },
  },
];

const ITEMS_PER_ROW = 4;
const MAX_ITEMS_WITHOUT_MORE = 4;

export const DashboardQuickActions: React.FC = () => {
  const { theme } = useTheme();
  const navigation = useNavigation<RootNavigationProps>();
  const [showAll, setShowAll] = useState(false);

  const showMore = useCallback(() => setShowAll(true), []);
  const showLess = useCallback(() => setShowAll(false), []);

  const moreAction = useMemo(
    () => ({
      title: "More",
      icon: (color: string) => <ChevronDown color={color} />,
      onPress: showMore,
    }),
    [showMore]
  );

  const lessAction = useMemo(
    () => ({
      title: "Less",
      icon: (color: string) => <ChevronUp color={color} />,
      onPress: showLess,
    }),
    [showLess]
  );

  const rows = useMemo(() => {
    if (actions.length <= MAX_ITEMS_WITHOUT_MORE) {
      return [actions];
    }

    if (!showAll) {
      return [[...actions.slice(0, 3), moreAction]];
    }

    const actionRows = [];
    for (let i = 0; i < actions.length; i += ITEMS_PER_ROW) {
      actionRows.push(actions.slice(i, i + ITEMS_PER_ROW));
    }

    const lastRow = actionRows[actionRows.length - 1];
    if (lastRow.length === ITEMS_PER_ROW) {
      actionRows.push([lessAction]);
    } else {
      lastRow.push(lessAction);
    }

    return actionRows;
  }, [showAll, moreAction, lessAction]);

  const renderRow = useCallback(
    (rowItems: ActionButtonType[], rowIndex: number) => (
      <View key={rowIndex} style={styles.row}>
        {rowItems.map((action, index) => {
          return (
            <TouchableOpacity
              key={`${action.title.toLowerCase()}-${index}`}
              style={styles.actionButton}
              onPress={() => action.onPress(navigation)}
              activeOpacity={1}
            >
              <View
                style={[
                  styles.iconContainer,
                  {
                    backgroundColor: theme.colors.background,
                    shadowColor: theme.colors.shadow,
                    borderColor: theme.colors.border + 50,
                  },
                ]}
              >
                {action.icon(theme.colors.icon)}
              </View>
              <Label style={[styles.actionTitle, { color: theme.colors.text }]}>
                {action.title}
              </Label>
            </TouchableOpacity>
          );
        })}
      </View>
    ),
    [navigation, theme.colors]
  );

  return <View style={styles.container}>{rows.map(renderRow)}</View>;
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
  },
  actionButton: {
    width: "25%",
    alignItems: "center",
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 0.5,
  },
  actionTitle: {
    textAlign: "center",
    fontSize: 12,
  },
});