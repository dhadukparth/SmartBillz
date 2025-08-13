import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppColors from "../../constants/Colors";

interface ProfileStatsProps {
  label: string;
  value: number;
  onPress?: () => void;
}

const ProfileStatItem: React.FC<ProfileStatsProps> = ({
  label,
  value,
  onPress,
}) => {
  const formatValue = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <TouchableOpacity style={styles.statItem} onPress={onPress}>
      <Text style={styles.statValue}>{formatValue(value)}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

interface ProfileStatsContainerProps {
  followersCount: number;
  followingCount: number;
  postsCount: number;
  onFollowersPress: () => void;
  onFollowingPress: () => void;
  onPostsPress: () => void;
}

export const ProfileStats: React.FC<ProfileStatsContainerProps> = ({
  followersCount,
  followingCount,
  postsCount,
  onFollowersPress,
  onFollowingPress,
  onPostsPress,
}) => {
  return (
    <View style={styles.container}>
      <ProfileStatItem
        label="Posts"
        value={postsCount}
        onPress={onPostsPress}
      />
      <View style={styles.divider} />
      <ProfileStatItem
        label="Followers"
        value={followersCount}
        onPress={onFollowersPress}
      />
      <View style={styles.divider} />
      <ProfileStatItem
        label="Following"
        value={followingCount}
        onPress={onFollowingPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: AppColors.White,
    marginHorizontal: 16,
    borderRadius: 16,
    paddingVertical: 20,
    shadowColor: AppColors.Black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: AppColors.NavyBlue,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: AppColors.SlateGray,
    fontWeight: "500",
  },
  divider: {
    width: 1,
    backgroundColor: AppColors.LightGray,
    marginVertical: 8,
  },
});
