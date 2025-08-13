import { Ionicons } from "@expo/vector-icons";
import {
    useFocusEffect,
    useNavigation,
    useRoute,
} from "@react-navigation/native";
import moment from "moment";
import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ViewBillAmount } from "../../../components/Bill/View/Amount";
import { ViewBillInformation } from "../../../components/Bill/View/BillInformation";
import { ViewPartiesInformation } from "../../../components/Bill/View/PartiesInformation";
import AppStatusBar from "../../../components/StatusBar";
import BackButton from "../../../components/ui/Button/Back";
import Loader from "../../../components/ui/Loader";
import { H6 } from "../../../components/ui/Text";
import { useTheme } from "../../../contexts/ThemeContext";
import { BillService } from "../../../service/bill";
import { buildQueryString } from "../../../utils";
import {
    AppNavigationProps,
    RootNavigationProps,
} from "../../../types/navigation";
import AppRoutes from "../../../constants/Route";

const ViewBillScreen = () => {
    const { theme } = useTheme();

    const navigation = useNavigation<AppNavigationProps>();
    const route = useRoute();
    const { params }: any = route;

    const [loading, setLoading] = useState(false);
    const [billData, setBillData] = useState<any>(null);

    const doFetchHistory = async () => {
        await BillService.singleBill({
            payload: {
                query: buildQueryString({
                    bill_id: params?.billId,
                }),
            },
            setLoading,
            onSuccess(data) {
                setBillData(data?.data);
            },
        });
    };

    useFocusEffect(
        useCallback(() => {
            doFetchHistory();
        }, [params?.billId])
    );

    if (loading) {
        return (
            <View
                style={{
                    justifyContent: "center",
                    alignItems: "center",
                    flex: 1,
                }}
            >
                <Loader />
            </View>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.body }}>
            <AppStatusBar />
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: theme.colors.background,
                        borderBottomColor: theme.colors.border,
                    },
                ]}
            >
                <BackButton />
                <H6 style={{ color: theme.colors.text }}>Bill Details</H6>
                <View style={{ flexDirection: "row", rowGap: 10 }}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() =>
                            navigation.navigate(AppRoutes.App.NewBill, {
                                billId: params?.billId,
                            })
                        }
                    >
                        <Ionicons
                            name="pencil"
                            size={24}
                            color={theme.colors.icon}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Ionicons
                            name="share-outline"
                            size={24}
                            color={theme.colors.icon}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{
                    paddingHorizontal: 10,
                    paddingBottom: 30,
                }}
                showsVerticalScrollIndicator={false}
            >
                <ViewBillAmount
                    amount={billData?.amount}
                    date={moment
                        .unix(billData?.date)
                        .format("dddd, MMM DD YYYY HH:mm")}
                    status={billData?.status?.toUpperCase()}
                />
                <ViewBillInformation
                    referenceNumber={billData?.refId}
                    dueDate={moment
                        .unix(billData?.date)
                        .format("dddd, MMM DD YYYY HH:mm")}
                    category={billData?.category}
                    note={billData?.note}
                />
                <ViewPartiesInformation
                    sender={billData?.sender}
                    receiver={billData?.receiver}
                    paymenType={billData?.paymenType}
                    loginUser={billData?.login}
                />
                {/* <ViewPaymentHistory payments={billInfo.paymentHistory} /> */}
            </ScrollView>
        </SafeAreaView>
    );
};

export default ViewBillScreen;

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
    },
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 0.5,
    },
    iconButton: {
        padding: 8,
    },
});
