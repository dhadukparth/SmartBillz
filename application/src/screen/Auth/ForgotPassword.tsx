import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import LogoIcon from "../../assets/icons/logo-icon";
import Button from "../../components/ui/Button";
import FormWrapper from "../../components/ui/Formik/FormWrapper";
import FormInputBox from "../../components/ui/InputBox/FormInput";
import { H3, P } from "../../components/ui/Text";
import AppColors from "../../constants/Colors";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { AuthService } from "../../service/auth";
import { RootNavigationProps } from "../../types/navigation";
import { resetPasswordSchema } from "../../validation/auth";

const { height } = Dimensions.get("window");

const ForgotPasswordScreen = () => {
  const { theme } = useTheme();

  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<RootNavigationProps>();
  const routes = useRoute();
  const params: any = routes.params;

  const initialValues = {
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = (values: typeof initialValues) => {
    AuthService.resetPassword({
      payload: { ...values, email:params?.email, otp: params?.otp },
      setLoading,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
        animated={true}
        hidden={false}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Geometric Pattern Header */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/colorfulgeometric.png")}
            alt="not found"
          />
        </View>

        {/* Content */}
        <View style={[styles.content, { backgroundColor: theme.colors.body }]}>
          <View>
            <LogoIcon
              style={{ marginHorizontal: "auto", marginBottom: 10 }}
              width={50}
              height={50}
            />
            <H3 style={[styles.title, { color: theme.colors.text }]}>
              Reset Password
            </H3>
            <P style={[styles.subtitle, { color: theme.colors.text + 80 }]}>
              Create a new password for your account
            </P>

            <FormWrapper
              initialValues={initialValues}
              validationSchema={resetPasswordSchema}
              onSubmit={handleSubmit}
            >
              {(form) => {
                return (
                  <>
                    <View>
                      <FormInputBox
                        name="password"
                        label="New Password"
                        placeholder="enter new password"
                        isPassword={true}
                      />
                      <FormInputBox
                        name="confirmPassword"
                        label="Confirm Password"
                        placeholder="enter confirm password"
                        isPassword={true}
                      />
                    </View>

                    <Button
                      loading={loading}
                      onPress={() => form.handleSubmit()}
                    >
                      Update
                    </Button>
                    <Button
                      variant="ghost"
                      style={{ marginTop: 20 }}
                      textStyle={{ color: theme.colors.text }}
                      onPress={() => {
                        navigation.navigate(AppRoutes.Auth.Login);
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                );
              }}
            </FormWrapper>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FF",
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    height: height - 450,
    position: "relative",
    overflow: "hidden",
  },
  content: {
    flex: 1,
    backgroundColor: AppColors.White,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -25,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 32,
  },
  title: {
    color: AppColors.NavyBlue,
    textAlign: "center",
  },
  subtitle: {
    color: AppColors.SlateGray,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
});
