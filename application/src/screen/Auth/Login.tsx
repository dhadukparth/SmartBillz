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
import LogoIcon from "../../assets/icons/logo-icon";
import Button from "../../components/ui/Button";
import FormWrapper from "../../components/ui/Formik/FormWrapper";
import FormInputBox from "../../components/ui/InputBox/FormInput";
import KeyboardView from "../../components/ui/KeyboardView";
import { H3, H6, Label, P } from "../../components/ui/Text";
import AppFonts from "../../constants/Fonts";
import AppRoutes from "../../constants/Route";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useDevice } from "../../hooks/useDevice";
import { AuthService } from "../../service/auth";
import { RootNavigationProps } from "../../types/navigation";
import { loginSchema } from "../../validation/auth";

const { height } = Dimensions.get("window");

const LoginScreen = () => {
  const navigation = useNavigation<RootNavigationProps>();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const { deviceInfo } = useDevice();
  const { login } = useAuth();

  const initialValues = {
    email: "parth@gmail.com",
    password: "Patel@123",
  };

  const handleSubmit = (values: typeof initialValues) => {
    AuthService.login({
      payload: {
        ...values,
        deviceName: deviceInfo?.deviceName || "unknown",
        deviceType: deviceInfo?.deviceType || "mobile",
      },
      setLoading,
      onSuccess(data) {
        login({
          access: data?.data?.token,
          refresh: data?.data?.refreshToken,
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
      <KeyboardView>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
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
                Welcome to SmartBillz
              </H3>

              <P style={[styles.subtitle, { color: theme.colors.text + 90 }]}>
                Record everything you need in one place in a few seconds and
                easily.
              </P>

              {/* Form Fields */}
              <FormWrapper
                initialValues={initialValues}
                validationSchema={loginSchema}
                onSubmit={handleSubmit}
              >
                {(form) => {
                  return (
                    <View>
                      <FormInputBox
                        name="email"
                        label="Email address"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        placeholder="example@gmail.com"
                      />
                      <View style={{ position: "relative" }}>
                        <FormInputBox
                          name="password"
                          label="Password"
                          placeholder="********"
                          isPassword={true}
                        />
                        <Pressable
                          style={styles.forgotPasswordButton}
                          onPress={() => {
                            navigation.navigate(AppRoutes.Auth.ForgotEmail);
                          }}
                        >
                          <H6
                            style={{
                              fontSize: 12,
                              color: theme.colors.primary,
                            }}
                          >
                            Forgot Password?
                          </H6>
                        </Pressable>
                      </View>
                      <Button
                        loading={loading}
                        onPress={() => form.handleSubmit()}
                      >
                        Login
                      </Button>
                    </View>
                  );
                }}
              </FormWrapper>
            </View>
            <View style={styles.linkContainer}>
              <Label
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  color: theme.colors.text,
                }}
              >
                Don't have an account?{" "}
              </Label>
              <Pressable
                onPress={() => {
                  navigation.navigate(AppRoutes.Auth.Register);
                }}
              >
                <Label
                  style={[styles.linkText, { color: theme.colors.primary }]}
                >
                  Sign Up
                </Label>
              </Pressable>
            </View>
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
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -25,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 32,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  forgotPasswordButton: {
    position: "absolute",
    right: 0,
    top: 0,
  },
  linkContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  linkText: {
    fontWeight: "500",
    fontFamily: AppFonts.Roboto.Bold,
  },
});

export default LoginScreen;
