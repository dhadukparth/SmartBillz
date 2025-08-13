import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import AppRoutes from "../constants/Route";
import { LoginScreen } from "../screen";
import ForgotPasswordScreen from "../screen/Auth/ForgotPassword";
import ForgotPasswordEmailScreen from "../screen/Auth/FPEmail";
import OTPScreen from "../screen/Auth/Otp";
import RegisterScreen from "../screen/Auth/Register";
import { AuthNavigationType } from "../types/navigation";

const Stack = createNativeStackNavigator<AuthNavigationType>();

export default function AuthNavigation() {
  return (
    <Stack.Navigator
      initialRouteName={AppRoutes.Auth.Login}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={AppRoutes.Auth.Login} component={LoginScreen} />
      <Stack.Screen name={AppRoutes.Auth.Register} component={RegisterScreen} />
      <Stack.Screen name={AppRoutes.Auth.ForgotEmail} component={ForgotPasswordEmailScreen} />
      <Stack.Screen name={AppRoutes.Auth.ForgotOtp} component={OTPScreen} />
      <Stack.Screen name={AppRoutes.Auth.ForgotPassword} component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}
