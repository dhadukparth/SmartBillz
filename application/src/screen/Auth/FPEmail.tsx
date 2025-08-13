import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { ChevronLeft } from "../../assets/icons";
import LogoIcon from "../../assets/icons/logo-icon";
import Button from "../../components/ui/Button";
import FormWrapper from "../../components/ui/Formik/FormWrapper";
import FormInputBox from "../../components/ui/InputBox/FormInput";
import { H3, Label, P } from "../../components/ui/Text";
import AppColors from "../../constants/Colors";
import AppFonts from "../../constants/Fonts";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { AuthService } from "../../service/auth";
import { AuthNavigationProps } from "../../types/navigation";
import { forgotPasswordEmailSchema } from "../../validation/auth";

const { height } = Dimensions.get("window");

const ForgotPasswordEmailScreen = () => {
  const { theme } = useTheme();

  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<AuthNavigationProps>();

  const initialValues = {
    email: "",
  };

  const handleSubmit = (values: typeof initialValues) => {
    AuthService.forgotPasswordEmail({
      payload: values,
      setLoading,
      onSuccess(data) {
        navigation.navigate(AppRoutes.Auth.ForgotOtp, {
          email: values.email,
        });
      },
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
          <View
            style={[styles.content, { backgroundColor: theme.colors.body }]}
          >
            <View>
              <LogoIcon
                style={{ marginHorizontal: "auto", marginBottom: 10 }}
                width={50}
                height={50}
              />
              <H3 style={[styles.title, { color: theme.colors.text }]}>
                Forgot Password
              </H3>
              <P style={[styles.subtitle, { color: theme.colors.text + 80 }]}>
                Don't worry! Enter your email address and we'll send you a reset
                code.
              </P>

              {/* Form Fields */}
              <FormWrapper
                initialValues={initialValues}
                validationSchema={forgotPasswordEmailSchema}
                onSubmit={handleSubmit}
              >
                {(form) => {
                  return (
                    <>
                      <View>
                        <FormInputBox
                          name="email"
                          label="Email address"
                          autoCapitalize="none"
                          keyboardType="email-address"
                          placeholder="email address"
                        />
                      </View>

                      {/* Submit Button */}
                      <Button
                        loading={loading}
                        onPress={() => form.handleSubmit()}
                      >
                        Send Reset Code
                      </Button>
                    </>
                  );
                }}
              </FormWrapper>
            </View>

            <Pressable
              style={styles.forgotPasswordButton}
              onPress={() => {
                navigation.navigate(AppRoutes.Auth.Login);
              }}
            >
              <ChevronLeft color={AppColors.Indigo} />
              <Label style={styles.linkText}>Back to login</Label>
            </Pressable>
          </View>
        </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPasswordEmailScreen;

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
  forgotPasswordButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  forgotPasswordText: {
    color: AppColors.Indigo,
  },
  linkContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  linkText: {
    color: AppColors.Indigo,
    fontWeight: "500",
    fontFamily: AppFonts.Roboto.Bold,
  },
});
