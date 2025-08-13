import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DashboardBalanceCard } from "../../components/Dashboard/BalanceCard";
import { DashboardHeader } from "../../components/Dashboard/Header";
import { DashboardQuickActions } from "../../components/Dashboard/QuickActions";
import { RecentPeoples } from "../../components/Dashboard/RecentPeople";
import { DashboardRecentTransactions } from "../../components/Dashboard/RecentTransactions";
import AppStatusBar from "../../components/StatusBar";
import Loader from "../../components/ui/Loader";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { ExtraService } from "../../service/extra";
import { useFocusEffect } from "@react-navigation/native";

const DashboardScreen = () => {
    const { theme } = useTheme();
    const { loginUser } = useAuth();

    const [loading, setLoading] = useState(false);
    const [dashData, setDashData] = useState<any>(null);

    const doGetDashboard = async () => {
        await ExtraService.dashboard({
            setLoading,
            onSuccess(data) {
                setDashData(data?.data);
            },
        });
    };

    useFocusEffect(
        useCallback(() => {
            doGetDashboard();
        }, [])
    );

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Loader />
            </View>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.body }}>
            <AppStatusBar backgroundColor={theme.colors.body} />

            <DashboardHeader
                welcomeText="Welcome Back"
                userName={`${loginUser?.firstName} ${loginUser?.lastName}`}
            />

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingVertical: 10 }}
            >
                <DashboardBalanceCard
                    totalBalance={dashData?.totals?.totalBalance}
                    income={dashData?.totals?.totalCredit}
                    expenses={dashData?.totals?.totalDebit}
                />

                <DashboardQuickActions />

                <RecentPeoples />

                <DashboardRecentTransactions
                    transactions={dashData?.recentTransactions}
                />
                {/* <DashboardRecentNotifications
          notifications={dashboardData.recentNotifications}
        /> */}
            </ScrollView>
        </SafeAreaView>
    );
};

export default DashboardScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
    },
});
