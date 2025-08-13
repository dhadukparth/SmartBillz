import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../components/Header/index";
import { FieldSet } from "../../components/Report/FieldSet";
import AppStatusBar from "../../components/StatusBar";
import Button from "../../components/ui/Button";
import FormWrapper from "../../components/ui/Formik/FormWrapper";
import FormInputBox from "../../components/ui/InputBox/FormInput";
import FormSelectBox from "../../components/ui/Select/FormSelectBox";
import { Caption } from "../../components/ui/Text";
import { CATEGORIES, PRIORITIES, REPORT_TYPES } from "../../constants";
import AppRoutes from "../../constants/Route";
import { useTheme } from "../../contexts/ThemeContext";
import { ExtraService } from "../../service/extra";
import { RootNavigationProps } from "../../types/navigation";
import { createReportSchema } from "../../validation/report";

const ReportScreen: React.FC = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<RootNavigationProps>();

  const initialValues = {
    reportType: "",
    reportLevel: "",
    category: "",
    title: "",
    description: "",
    systemInfo: "",
    email: "",
  };

  const handleSubmit = async (value: any) => {
    await ExtraService.createReport({
      setLoading,
      payload: {
        category: value?.category?.value,
        description: value.description,
        email: value.email,
        reportLevel: value?.reportLevel?.value,
        reportType: value?.reportType?.value,
        systemInfo: value?.systemInfo,
        title: value?.title,
      },
      onSuccess() {
        navigation.navigate(AppRoutes.App.Dashboard);
      },
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <AppStatusBar />
      <NormalHeader title="Report an Issue" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16 }}
      >
        <FormWrapper
          initialValues={initialValues}
          validationSchema={createReportSchema}
          onSubmit={handleSubmit}
        >
          {(form) => {
            return (
              <>
                <FieldSet title="Report Type" icon="🔧">
                  <FormSelectBox
                    label="Type of Report"
                    name="reportType"
                    optionList={REPORT_TYPES}
                  />

                  <FormSelectBox
                    label="Priority Level"
                    name="reportLevel"
                    optionList={PRIORITIES}
                  />
                </FieldSet>

                <FieldSet title="Issue Details" icon="📋">
                  <FormSelectBox
                    label="Category"
                    name="category"
                    optionList={CATEGORIES}
                  />

                  <FormInputBox
                    label="Issue Title"
                    name="title"
                    placeholder="Brief description of the issue"
                  />

                  <FormInputBox
                    label="Detailed Description"
                    name="description"
                    placeholder="Please provide as much detail as possible about the issue, including steps to reproduce..."
                    numberOfLines={8}
                  />
                </FieldSet>

                <FieldSet title="System Information" icon="⚙️">
                  <FormInputBox
                    label="Device/System Info"
                    name="systemInfo"
                    placeholder="e.g., iPhone 13, iOS 15.6, App version 2.1.0"
                  />
                </FieldSet>

                <FieldSet title="Contact Information" icon="📞">
                  <FormInputBox
                    label="Email Address"
                    name="email"
                    placeholder="your.email@example.com"
                    keyboardType="email-address"
                  />
                </FieldSet>

                <View style={styles.submitSection}>
                  <Button loading={loading} onPress={() => form.handleSubmit()}>
                    Submit Report
                  </Button>
                </View>
              </>
            );
          }}
        </FormWrapper>

        <View style={styles.footer}>
          <Caption
            style={[styles.footerText, { color: theme.colors.text + 80 }]}
          >
            Thank you for helping us improve! 🙏
          </Caption>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  submitSection: {
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
    alignItems: "center",
  },
  footerText: {
    textAlign: "center",
  },
});

export default ReportScreen;
