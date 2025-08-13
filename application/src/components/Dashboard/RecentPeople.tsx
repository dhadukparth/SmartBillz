import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ChevronDown, ChevronUp } from "../../assets/icons";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { BillService } from "../../service/bill";
import { AppNavigationProps } from "../../types/navigation";
import { getNameFirstLetter, randomColor } from "../../utils";
import { H4, H5, Label } from "../ui/Text";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = (width - 60) / 4;

const VIEW_MORE_ID = "view-more";
const VIEW_LESS_ID = "view-less";

export const RecentPeoples = () => {
  const { theme } = useTheme();
  const maxVisibleItems = 8;
  const navigation = useNavigation<AppNavigationProps>()
  const [showAll, setShowAll] = useState(false);
  const [users, setUsers] = useState<any[]>([]);

  const fetchUsers = async () => {
    await BillService.peoples({
      setLoading: () => {},
      onSuccess(data) {
        const rawList = data?.data ?? [];
        const formattedList = rawList.map((item: any, index:number) => ({
          id: index,
          label: item?.label,
          value: item?.value,
          backgroundColor: randomColor(),
        }));

        setUsers(formattedList);
      },
    });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const shouldShowToggle = users.length > maxVisibleItems;

  const visibleUsers = useMemo(() => {
    if (!shouldShowToggle) return users;
    if (showAll) return users;
    return users.slice(0, maxVisibleItems - 1);
  }, [users, showAll, shouldShowToggle]);

  const finalList = useMemo(() => {
    if (!shouldShowToggle) return visibleUsers;

    const viewItem = {
      id: showAll ? VIEW_LESS_ID : VIEW_MORE_ID,
      label: showAll ? "View Less" : "View More",
      backgroundColor: theme.colors.border,
    };

    return [...visibleUsers, viewItem];
  }, [visibleUsers, showAll, shouldShowToggle, theme.colors.border]);

  const toggleShowAll = useCallback(() => {
    setShowAll((prev) => !prev);
  }, []);

  const renderUserItem = useCallback(
    ({ item }: { item: any }) => (
      <TouchableOpacity
        style={styles.gridItem}
        activeOpacity={0.8}
        onPress={() => {
          navigation.navigate(AppRoutes.App.NewBill, {
            user: item
          })
        }}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: item.backgroundColor },
          ]}
        >
          <H4 style={{ color: theme.colors.white }}>
            {getNameFirstLetter(item?.label, 1)}
          </H4>
        </View>
        <Label
          style={[styles.itemName, { color: theme.colors.text }]}
          numberOfLines={1}
        >
          {item.label}
        </Label>
      </TouchableOpacity>
    ),
    [theme]
  );

  const renderToggleButton = useCallback(
    (label: string) => (
      <TouchableOpacity
        style={styles.gridItem}
        onPress={toggleShowAll}
        activeOpacity={0.8}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: theme.colors.border },
          ]}
        >
          {showAll ? (
            <ChevronUp style={styles.chevronIcon} color={theme.colors.white} />
          ) : (
            <ChevronDown
              style={styles.chevronIcon}
              color={theme.colors.white}
            />
          )}
        </View>
        <Label
          style={[styles.itemName, { color: theme.colors.text }]}
          numberOfLines={1}
        >
          {label}
        </Label>
      </TouchableOpacity>
    ),
    [showAll, toggleShowAll, theme]
  );

  const renderItem = useCallback(
    ({ item }: { item: any }) => {
      if (item.id === VIEW_MORE_ID || item.id === VIEW_LESS_ID) {
        return renderToggleButton(item.label);
      }
      return renderUserItem({ item });
    },
    [renderUserItem, renderToggleButton]
  );

  const keyExtractor = useCallback((item: any) => item.id, []);

  return (
    <View style={styles.container}>
      <H5 style={[styles.title, { color: theme.colors.text }]}>Peoples</H5>
      <FlatList
        data={finalList}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={4}
        contentContainerStyle={styles.gridContainer}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        maxToRenderPerBatch={16}
        windowSize={10}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  title: {
    marginBottom: 8,
  },
  gridContainer: {
    alignItems: "flex-start",
    paddingBottom: 16,
  },
  gridItem: {
    width: ITEM_WIDTH,
    alignItems: "center",
    marginBottom: 24,
    marginHorizontal: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  chevronIcon: {
    width: 20,
    height: 20,
  },
  itemName: {
    textAlign: "center",
    fontSize: 12,
  },
});
