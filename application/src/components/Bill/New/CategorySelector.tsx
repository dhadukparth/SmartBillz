import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { categoriesList } from "../../../constants";
import AppColors from "../../../constants/Colors";
import AppFonts from "../../../constants/Fonts";
import { useTheme } from "../../../contexts/ThemeContext";
import { Options } from "../../../types";
import { Caption, Span } from "../../ui/Text";

interface CategorySelectorProps {
  selected: Options | null;
  onChange: (select: Options) => void;
  error?: string;
}

export const NewBillCategory: React.FC<CategorySelectorProps> = ({
  selected,
  onChange,
  error,
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Caption style={[styles.label, { color: theme.colors.text }]}>
        Category
      </Caption>
      <ScrollView horizontal style={styles.grid}>
        {categoriesList?.map((item, index) => {
          const isSelected = selected?.value === item.value;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryOption,
                {
                  backgroundColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.background,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.border + 60,
                },
                index === 0 && { marginLeft: 0 },
                index === categoriesList.length - 1 && { marginRight: 0 },
              ]}
              onPress={() =>
                onChange({
                  label: item.label,
                  value: item.value,
                })
              }
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={isSelected ? theme.colors.white : theme.colors.icon}
              />
              <Caption
                style={[
                  styles.categoryText,
                  {
                    color: isSelected ? theme.colors.white : theme.colors.text,
                  },
                ]}
              >
                {item.label}
              </Caption>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {error && <Span style={{color: AppColors.CoralRed}}>{error}</Span>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 6,
  },
  grid: {
    flexDirection: "row",
    gap: 12,
  },
  categoryOption: {
    flexDirection: "row",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    marginHorizontal: 4,
  },
  categoryText: {
    marginLeft: 8,
    marginTop: 2,
  },
  selectedCategoryText: {
    fontFamily: AppFonts.Poppins.Medium,
    fontWeight: "500",
  },
});
