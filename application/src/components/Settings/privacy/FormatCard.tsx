import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Check } from "../../../assets/icons";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { Caption, H6, Label } from "../../ui/Text";

type DataFormat = "pdf" | "json" | "csv";

interface DownloadOption {
  format: DataFormat;
  title: string;
  description: string;
  icon: React.ReactNode;
  size: string;
}

interface FormatCardProps {
  option: DownloadOption;
  isSelected: boolean;
  onSelect: (format: string) => void;
}

export const FormatCard: React.FC<FormatCardProps> = ({
  option,
  isSelected,
  onSelect,
}) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        formatStyles.card,
        isSelected
          ? formatStyles.selectedCard
          : {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
              shadowColor: theme.colors.shadow,
            },
      ]}
      onPress={() => onSelect(option.format)}
      activeOpacity={0.7}
    >
      <View style={formatStyles.cardHeader}>
        {option.icon}
        <View style={formatStyles.cardInfo}>
          <H6
            style={[
              {
                color: theme.colors.text,
                fontSize: 14,
              },
            ]}
          >
            {option.title}
          </H6>
          <Caption
            style={{
              color: theme.colors.text + 90,
            }}
          >
            {option.size}
          </Caption>
        </View>
        {isSelected && (
          <View style={formatStyles.checkmark}>
            <Check color={AppColors.White} width={16} height={16} />
          </View>
        )}
      </View>
      <Label
        style={{
          color: theme.colors.text + 90,
        }}
      >
        {option.description}
      </Label>
    </TouchableOpacity>
  );
};

const formatStyles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedCard: {
    borderColor: AppColors.Indigo,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 8,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: AppColors.Indigo,
    justifyContent: "center",
    alignItems: "center",
  },
  checkmarkText: {
    color: AppColors.White,
  },
});
