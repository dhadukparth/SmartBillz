import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import AppStatusBar from "../../../components/StatusBar";
import Button from "../../../components/ui/Button";
import FormWrapper from "../../../components/ui/Formik/FormWrapper";
import FormInputBox from "../../../components/ui/InputBox/FormInput";
import KeyboardView from "../../../components/ui/KeyboardView";
import { H6, P } from "../../../components/ui/Text";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { AuthService } from "../../../service/auth";
import { RootNavigationProps } from "../../../types/navigation";
import { changePasswordSchema } from "../../../validation/auth";

const ChangePasswordScreen: React.FC = () => {
  const { theme } = useTheme();

  const navigation = useNavigation<RootNavigationProps>();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const handleSubmit = async (values: typeof initialValues) => {
    await AuthService.changePassword({
      payload: values,
      setLoading,
      onSuccess() {
        navigation.goBack();
      },
    });
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.body,
        },
      ]}
    >
      <AppStatusBar />

      <NormalHeader title="Change Password" />
      <KeyboardView>
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            <View
              style={[styles.iconContainer, { backgroundColor: "transparent" }]}
            >
              <View style={styles.securityIcon}>
                <Ionicons name="shield-checkmark" size={40} color="#667eea" />
              </View>
            </View>

            <H6 style={[styles.title, { color: theme.colors.text }]}>
              Secure Your Account
            </H6>
            <P style={[styles.subtitle, { color: theme.colors.text + 80 }]}>
              Create a strong password to keep your account safe
            </P>

            <FormWrapper
              initialValues={initialValues}
              validationSchema={changePasswordSchema}
              onSubmit={handleSubmit}
            >
              {(form) => {
                return (
                  <>
                    {/* Current Password */}
                    <FormInputBox
                      label="Current Password"
                      name="oldPassword"
                      placeholder="Enter current password"
                      isPassword={true}
                      icon={{
                        name: "lock-closed-outline",
                        size: 20,
                        color: theme.colors.icon,
                      }}
                    />
                    <FormInputBox
                      label="New Password"
                      name="newPassword"
                      placeholder="Enter new password"
                      isPassword={true}
                      icon={{
                        name: "key-outline",
                        size: 20,
                        color: theme.colors.icon,
                      }}
                    />
                    <FormInputBox
                      name="confirmPassword"
                      label="Confirm New Password"
                      placeholder="Confirm new password"
                      isPassword={true}
                      icon={{
                        name: "checkmark-circle-outline",
                        size: 20,
                        color: theme.colors.icon,
                      }}
                    />

                    {/* Change Password Button */}
                    <Button
                      loading={loading}
                      icon={{ name: "shield-checkmark" }}
                      onPress={() => form.handleSubmit()}
                    >
                      Update
                    </Button>
                  </>
                );
              }}
            </FormWrapper>
          </View>
        </ScrollView>
      </KeyboardView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  formContainer: {
    padding: 20,
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  securityIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: AppColors.Indigo,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 30,
  },
});

export default ChangePasswordScreen;
