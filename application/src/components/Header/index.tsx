import React from "react";
import { StyleSheet, View } from "react-native";
import BackButton from "../ui/Button/Back";
import { H6 } from "../ui/Text";
import AppColors from "../../constants/Colors";


interface EditHeaderProps {
  onBack?: () => void;
  title: string;
}

export const NormalHeader: React.FC<EditHeaderProps> = ({ onBack, title }) => {
  return (
    <View style={styles.container}>
      <View style={styles.backBox}>
      <BackButton onPress={onBack} />
      </View>
      <H6 style={styles.title}>{title}</H6>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    position: 'relative',
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: AppColors.White,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.SlateGray + 40
  },
  backBox: {
    position: 'absolute',
    left: 0,
    zIndex:99
  },
  backButton: {
    padding: 8,
  },
  title: {
    color: AppColors.Black,
    textAlign: "center",
    flex: 1
  }
});