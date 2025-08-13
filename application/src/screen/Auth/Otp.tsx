import { useNavigation, useRoute } from "@react-navigation/native";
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
import { AuthNavigationProps } from "../../types/navigation";
import { forgotPasswordOtpSchema } from "../../validation/auth";

const { height } = Dimensions.get("window");

const OtpScreen = () => {
  const { theme } = useTheme();
  const routes = useRoute();
  const params: any = routes.params;

  const navigation = useNavigation<AuthNavigationProps>();
  const [loading, setLoading] = useState(false);

  const initialValues = {
    otp: "",
  };

  const handleSubmit = (values: typeof initialValues) => {
    navigation.navigate(AppRoutes.Auth.ForgotPassword, {
      email: params?.email,
      otp: values.otp,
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
              Enter OTP Code
            </H3>
            <P style={[styles.subtitle, { color: theme.colors.text + 80 }]}>
              Enter the 6-digit code sent to your email address to reset your
              password.
            </P>

            {/* Form Fields */}
            <FormWrapper
              initialValues={initialValues}
              validationSchema={forgotPasswordOtpSchema}
              onSubmit={handleSubmit}
            >
              {(form) => {
                return (
                  <>
                    <View>
                      <FormInputBox
                        name="otp"
                        label="Verification Code"
                        placeholder="enter verification code"
                      />
                    </View>

                    {/* Submit Button */}
                    <Button
                      loading={loading}
                      onPress={() => form.handleSubmit()}
                    >
                      Continue
                    </Button>
                  </>
                );
              }}
            </FormWrapper>
          </View>
          <View style={styles.linkContainer}>
            <Label style={{ color: theme.colors.text }}>
              Didn't you receive any code?{" "}
            </Label>
            <Pressable style={styles.forgotPasswordButton} onPress={() => {}}>
              <Label style={styles.linkText}>Resend Code</Label>
            </Pressable>
          </View>
          <Pressable
            style={[styles.forgotPasswordButton, { marginTop: 20 }]}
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

export default OtpScreen;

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
