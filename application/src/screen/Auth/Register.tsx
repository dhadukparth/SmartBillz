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
import { H3, Label, P } from "../../components/ui/Text";
import AppColors from "../../constants/Colors";
import AppFonts from "../../constants/Fonts";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { useDevice } from "../../hooks/useDevice";
import { AuthService } from "../../service/auth";
import { RootNavigationProps } from "../../types/navigation";
import { registerSchema } from "../../validation/auth";

const { height } = Dimensions.get("window");

const RegisterScreen = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<RootNavigationProps>();

  const initialValues = {
    email: "",
    firstName: "",
    lastName: "",
    password: "",
    username: "",
  };
  const { deviceInfo } = useDevice();

  const handleSubmit = (values: typeof initialValues) => {
    AuthService.register({
      payload: {
        ...values,
        deviceName: deviceInfo?.deviceName || "unknown",
        deviceType: deviceInfo?.deviceType || "mobile",
      },
      setLoading,
    });
  };

  return (
    <SafeAreaView style={[styles.container]}>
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
              source={require("../../assets/colorful-geometric-background.png")}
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
                Create SmartBillz Account
              </H3>
              <P style={[styles.subtitle, { color: theme.colors.text + 80 }]}>
                Sign up to manage your bills all in one place.
              </P>

              <FormWrapper
                initialValues={initialValues}
                validationSchema={registerSchema}
                onSubmit={handleSubmit}
              >
                {(form) => {
                  return (
                    <>
                      <View>
                        <FormInputBox
                          name="firstName"
                          label="Firstname"
                          placeholder="enter firstname"
                        />
                        <FormInputBox
                          name="lastName"
                          label="Lastname"
                          placeholder="enter lastname"
                        />
                        <FormInputBox
                          name="email"
                          label="Email Address"
                          keyboardType="email-address"
                          autoCapitalize="none"
                          placeholder="enter email address"
                        />
                        <FormInputBox
                          name="username"
                          label="Username"
                          autoCapitalize="none"
                          placeholder="username"
                        />
                        <FormInputBox
                          name="password"
                          label="Password"
                          placeholder="password"
                          isPassword={true}
                        />
                      </View>

                      <Button
                        loading={loading}
                        onPress={() => form.handleSubmit()}
                      >
                        Sign Up
                      </Button>
                    </>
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
                Already have an account?{" "}
              </Label>
              <Pressable
                onPress={() => {
                  navigation.navigate(AppRoutes.Auth.Login);
                }}
              >
                <Label style={styles.linkText}>Sign In</Label>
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
  formContainer: {
    flex: 1,
  },
  title: {
    color: AppColors.NavyBlue,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    color: AppColors.SlateGray,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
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

export default RegisterScreen;
