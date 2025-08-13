import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AppColors from "../../constants/Colors";

interface ProfileHeaderProps {
  title: string;
  onBackPress: () => void;
  onEditPress: () => void;
  onMenuPress: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  title,
  onBackPress,
  onEditPress,
  onMenuPress,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={onBackPress}>
          <Ionicons name="chevron-back" size={24} color={AppColors.White} />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <View style={styles.rightContainer}>
          <TouchableOpacity style={styles.iconButton} onPress={onEditPress}>
            <Ionicons name="create-outline" size={22} color={AppColors.White} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={onMenuPress}>
            <Ionicons
              name="ellipsis-horizontal"
              size={22}
              color={AppColors.White}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.NavyBlue,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 56,
  },
  iconButton: {
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.White,
    textAlign: "center",
    marginHorizontal: 16,
  },
  rightContainer: {
    flexDirection: "row",
  },
});
