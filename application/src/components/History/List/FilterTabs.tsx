import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";
import { Label } from "../../ui/Text";

interface FilterTabsProps {
  activeFilter: any;
  onFilterChange: (filter: any) => void;
}

export const historyFilters = [
  { name: "Newest", key: "date", order: "desc", icon: "arrow-down" },
  { name: "Oldest", key: "date", order: "asc", icon: "arrow-up" },
  { name: "Amount: High to Low", key: "amount", order: "desc", icon: "arrow-down" },
  { name: "Amount: Low to High", key: "amount", order: "asc", icon: "arrow-up" },
];
export const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  onFilterChange,
}) => {
  const { theme } = useTheme();

  return (
    <View style={Styles.container}>
      <ScrollView horizontal>
        {historyFilters.map((filter) => {
          const isSelected = activeFilter?.name === filter.name;
          return (
            <TouchableOpacity
              key={filter.name}
              style={[
                Styles.tab,
                isSelected
                  ? {
                      backgroundColor: theme.colors.primary,
                      borderColor: theme.colors.primary,
                      shadowColor: theme.colors.shadow
                    }
                    : {
                      backgroundColor: theme.colors.background,
                      borderColor: theme.colors.border + 60,
                      shadowColor: theme.colors.shadow + 80
                    },
              ]}
              onPress={() => onFilterChange(filter)}
            >
              <Ionicons
                name={filter.icon as any}
                size={16}
                color={isSelected ? theme.colors.white : theme.colors.icon}
              />
              <Label
                style={[
                  Styles.tabText,
                  {
                    color: isSelected ? theme.colors.white : theme.colors.text,
                  },
                ]}
              >
                {filter.name}
              </Label>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 10,
    marginVertical: 6,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 0.5,
    marginVertical: 4
  },
  activeTab: {
    backgroundColor: "#EEF2FF",
  },
  tabText: {
    color: "#6B7280",
    marginLeft: 6,
  },
  activeTabText: {
    color: "#6366F1",
  },
});
