import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { View } from "react-native";
import Loader from "../components/ui/Loader";
import AppRoutes from "../constants/Route";
import { useAuth } from "../contexts/AuthContext";
import { RootNavigationType } from "../types/navigation";
import AuthNavigation from "./Auth";
import StackNavigation from "./Stack";

const Stack = createNativeStackNavigator<RootNavigationType>();

export default function Navigation() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Loader size={35} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {isAuthenticated ? (
        <Stack.Screen name={AppRoutes.App.Root} component={StackNavigation} />
      ) : (
        <Stack.Screen name={AppRoutes.Auth.Root} component={AuthNavigation} />
      )}
    </Stack.Navigator>
  );
}
