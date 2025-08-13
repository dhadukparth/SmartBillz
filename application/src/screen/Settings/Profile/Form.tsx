import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import AppStatusBar from "../../../components/StatusBar";
import Button from "../../../components/ui/Button";
import InputBox from "../../../components/ui/InputBox";
import { H1 } from "../../../components/ui/Text";
import { UserProfileData } from "../../../constants";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { getNameFirstLetter } from "../../../utils";

const UserProfileFormScreen: React.FC = () => {
  const { theme } = useTheme();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <AppStatusBar />
      <NormalHeader title="Your Profile" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.avatarSection}>
          <View style={styles.profileContainer}>
            <H1 style={styles.profileText}>
              {getNameFirstLetter(UserProfileData.name)}
            </H1>
          </View>
        </View>
        <View style={styles.formContainer}>
          <InputBox label="First Name" placeholder="Enter first name" />
          <InputBox label="Last Name" placeholder="Enter last name" />
          <InputBox
            label="Email"
            placeholder="Enter email address"
            keyboardType="email-address"
          />
          <InputBox label="Username" placeholder="Enter username" />
          <InputBox
            label="Mobile"
            placeholder="Enter mobile number"
            keyboardType="phone-pad"
          />

          <View style={{ flexDirection: "row", columnGap: 20 }}>
            <Button variant="secondary" style={{ flex: 1 }}>
              Cancel
            </Button>
            <Button style={{ flex: 1 }}>Update</Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  avatarSection: {
    alignItems: "center",
    marginTop: 20,
  },
  contentContainer: {
    marginTop: -40,
  },
  profileContainer: {
    alignItems: "center",
    width: 100,
    height: 100,
    borderRadius: 60,
    backgroundColor: AppColors.Primary,
    justifyContent: "center",
  },
  profileText: {
    color: AppColors.White,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
});

export default UserProfileFormScreen;
