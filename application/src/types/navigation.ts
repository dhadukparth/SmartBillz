import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AppRoutes from "../constants/Route";

export type AppNavigationType = {
    [AppRoutes.App.Dashboard]: undefined;
    [AppRoutes.App.History]: undefined;
    [AppRoutes.App.NewBill]: {
        user: any;
        billId?: any;
    };
    [AppRoutes.App.ProfileSettings]: undefined;
    [AppRoutes.App.ViewBill]: {
        billId: string;
    };
    [AppRoutes.App.Statement]: undefined;
    [AppRoutes.App.Settings]: undefined;
};

export type AuthNavigationType = {
    [AppRoutes.Auth.Login]: undefined;
    [AppRoutes.Auth.Register]: undefined;
    [AppRoutes.Auth.ForgotEmail]: undefined;
    [AppRoutes.Auth.ForgotOtp]: any;
    [AppRoutes.Auth.ForgotPassword]: undefined;
};

export type RootNavigationType = {
    [AppRoutes.App.Root]: undefined;
    [AppRoutes.Auth.Root]: undefined;
};

export type RootNavigationProps = NativeStackNavigationProp<RootNavigationType>;
export type AuthNavigationProps = NativeStackNavigationProp<AuthNavigationType>;
export type AppNavigationProps = NativeStackNavigationProp<AppNavigationType>;
