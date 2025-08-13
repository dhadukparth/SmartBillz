import { useNavigation, useRoute } from "@react-navigation/native";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import { NewBillBillStatus } from "../../../components/Bill/New/BillStatusSelector";
import { NewBillCategory } from "../../../components/Bill/New/CategorySelector";
import { NewBillPaymentType } from "../../../components/Bill/New/PaymentTypeSelector";
import AppStatusBar from "../../../components/StatusBar";
import Button from "../../../components/ui/Button";
import FormikDatePicker from "../../../components/ui/DatePicker/FormDatePicker";
import FormWrapper from "../../../components/ui/Formik/FormWrapper";
import FormInputBox from "../../../components/ui/InputBox/FormInput";
import FormSelectBox from "../../../components/ui/Select/FormSelectBox";
import { useTheme } from "../../../contexts/ThemeContext";
import { BillService } from "../../../service/bill";
import { newBillSchema } from "../../../validation/bill";
import { buildQueryString } from "../../../utils";
import {
    categoriesList,
    paymentStatusList,
    paymentTypes,
} from "../../../constants";
import Loader from "../../../components/ui/Loader";
import KeyboardView from "../../../components/ui/KeyboardView";

const NewBillScreen = () => {
    const { theme } = useTheme();
    const [loading, setLoading] = useState(false);
    const navigation = useNavigation();
    const { params }: any = useRoute();

    const isEdit = !!params?.billId;

    const [initialValues, setInitialValues] = useState({
        title: "",
        date: "",
        username: "",
        paymentType: paymentTypes[0],
        amount: null,
        description: "",
        category: null,
        status: null,
        transactionId: "",
        senderReceiverInfo: "",
        attachment: null,
        sender: params?.user
            ? {
                  label: params?.user?.label,
                  value: params?.user?.value,
              }
            : null,
        receiver: params?.user
            ? {
                  label: params?.user?.label,
                  value: params?.user?.value,
              }
            : null,
    });

    const [users, setUsers] = useState([]);
    const doGetUsers = async () => {
        await BillService.peoples({
            setLoading,
            onSuccess(data) {
                const convertToOptions = data?.data?.map((item: any) => ({
                    label: item?.label,
                    value: item?.value,
                }));
                const list = convertToOptions ?? [];
                list?.push({
                    label: "Other",
                    value: "other",
                });
                setUsers(list);
            },
        });
    };

    const doFetchHistory = async () => {
        await BillService.singleBill({
            payload: {
                query: buildQueryString({
                    bill_id: params?.billId,
                }),
            },
            setLoading,
            onSuccess(data) {
                setInitialValues((prev: any) => ({
                    ...prev,
                    title: data?.data?.title,
                    amount: data?.data?.amount?.toString(),
                    paymentType: paymentTypes.find(
                        (i) => i.value === data?.data?.paymentType
                    ),
                    sender: data?.data?.sender,
                    receiver: data?.data?.receiver,
                    date: moment.unix(data?.data?.date).toDate(),
                    description: data?.data?.note,
                    category: categoriesList.find(
                        (i) => i.value === data?.data?.category
                    ),
                    status: paymentStatusList?.find(
                        (i) => i.value === data?.data?.status
                    ),
                }));
            },
        });
    };

    useEffect(() => {
        doGetUsers();
    }, []);

    useEffect(() => {
        if (isEdit) {
            doFetchHistory();
        }
    }, [params?.billId]);

    const handleSubmit = async (values: any) => {
        const payload = {
            amount: values?.amount,
            category: values?.category?.value,
            paymentType: values?.paymentType?.value,
            date: moment(values?.date).format("YYYY-MM-DD HH:mm"),
            receiver:
                values?.paymentType?.value === "credit"
                    ? null
                    : values?.receiver?.value === "other"
                    ? {
                          label: values?.username,
                          value: "other",
                      }
                    : values?.receiver || null,

            sender:
                values?.paymentType?.value === "debit"
                    ? null
                    : values?.sender?.value === "other"
                    ? {
                          label: values?.username,
                          value: "other",
                      }
                    : values?.sender || null,

            status: values?.status?.value,
            note: values?.note,
            title: values?.title,
        };

        if (isEdit) {
            await BillService.update({
                payload,
                billId: params?.billId,
                setLoading,
                onSuccess() {
                    navigation.goBack();
                },
            });
        } else {
            await BillService.create({
                payload,
                setLoading,
                onSuccess() {
                    navigation.goBack();
                },
            });
        }
    };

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
            <NormalHeader title={isEdit ? "Edit Bill" : "Add New Bill"} />
            <KeyboardView>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={{ paddingVertical: 20 }}
                    showsVerticalScrollIndicator={false}
                >
                    <FormWrapper
                        initialValues={initialValues}
                        onSubmit={handleSubmit}
                        validationSchema={newBillSchema}
                    >
                        {(form) => {
                            return (
                                <>
                                    <NewBillPaymentType
                                        themes={theme}
                                        selected={form.values.paymentType}
                                        error={
                                            form.touched.paymentType
                                                ? (form.errors
                                                      .paymentType as any)
                                                : ""
                                        }
                                        onChange={(option) =>
                                            form.setFieldValue(
                                                "paymentType",
                                                option
                                            )
                                        }
                                    />

                                    {(form.values?.paymentType as any)
                                        ?.value === "credit" ? (
                                        <FormSelectBox
                                            label="Sender"
                                            name="sender"
                                            placeholder="Select sender"
                                            optionList={users}
                                        />
                                    ) : null}

                                    {(form.values?.paymentType as any)
                                        ?.value === "debit" ? (
                                        <FormSelectBox
                                            label="Receiver"
                                            name="receiver"
                                            placeholder="Select receiver"
                                            optionList={users}
                                        />
                                    ) : null}

                                    {(form.values?.sender as any)?.value ===
                                        "other" ||
                                    (form.values?.receiver as any)?.value ===
                                        "other" ? (
                                        <FormInputBox
                                            label="Name"
                                            name="username"
                                            placeholder="enter name"
                                        />
                                    ) : null}

                                    <FormInputBox
                                        label="Title"
                                        name="title"
                                        placeholder="write title"
                                    />

                                    <FormInputBox
                                        label="Amount"
                                        name="amount"
                                        placeholder="enter amount"
                                        keyboardType="numeric"
                                    />

                                    <FormikDatePicker
                                        label="Date"
                                        name="date"
                                        maximumDate={moment().toDate()}
                                    />

                                    <FormInputBox
                                        label="Note/Description"
                                        name="note"
                                        placeholder="Add description here"
                                        multiline
                                        numberOfLines={4}
                                        style={{
                                            minHeight: 80,
                                            textAlignVertical: "top",
                                        }}
                                    />

                                    <NewBillCategory
                                        selected={form.values.category}
                                        error={
                                            form.touched.category
                                                ? form.errors.category
                                                : ""
                                        }
                                        onChange={(select) => {
                                            form.setFieldValue(
                                                "category",
                                                select
                                            );
                                        }}
                                    />

                                    <NewBillBillStatus
                                        selected={form.values.status}
                                        error={
                                            form.touched.status
                                                ? form.errors.status
                                                : ""
                                        }
                                        onChange={(select) => {
                                            form.setFieldValue(
                                                "status",
                                                select
                                            );
                                        }}
                                    />

                                    <Button
                                        loading={loading}
                                        onPress={() => form.handleSubmit()}
                                    >
                                        Save
                                    </Button>
                                </>
                            );
                        }}
                    </FormWrapper>
                </ScrollView>
            </KeyboardView>
        </SafeAreaView>
    );
};

export default NewBillScreen;

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
    },
});
