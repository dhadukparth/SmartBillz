import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CsvIcon, JsonIcon } from "../../../assets/icons";
import { NormalHeader } from "../../../components/Header/index";
import { DataPreview } from "../../../components/Settings/privacy/DataPreview";
import { FormatCard } from "../../../components/Settings/privacy/FormatCard";
import Button from "../../../components/ui/Button";
import { H4, Label } from "../../../components/ui/Text";
import { SAMPLE_USER_DATA } from "../../../constants";
import { useTheme } from "../../../contexts/ThemeContext";

const DownloadDataScreen: React.FC = () => {
  const DownloadOptionIconSize = 28;

  const DOWNLOAD_OPTIONS = [
    {
      format: "json",
      title: "JSON Data",
      description: "Raw data in JSON format",
      icon: (
        <JsonIcon
          width={DownloadOptionIconSize}
          height={DownloadOptionIconSize}
        />
      ),
      size: "~500 KB",
    },
    {
      format: "csv",
      title: "CSV Files",
      description: "Spreadsheet-compatible format",
      icon: (
        <CsvIcon
          width={DownloadOptionIconSize}
          height={DownloadOptionIconSize}
        />
      ),
      size: "~1 MB",
    },
  ];

  const { theme } = useTheme();
  const [selectedFormat, setSelectedFormat] = useState<any>("");
  const [selectedMethod, setSelectedMethod] = useState<any>("local");

  const handleFormatSelect = (format: string) => {
    setSelectedFormat(format);
  };

  const handleMethodChange = (method: any) => {
    setSelectedMethod(method);
  };

  const handleDownload = async () => {
    if (!selectedFormat) {
      Alert.alert("Selection Required", "Please select a data format first.");
      return;
    }

    // const success = await DownloadService.downloadData(
    //   SAMPLE_USER_DATA,
    //   selectedFormat,
    //   selectedMethod,
    //   (progress, step) => {
    //     setDownloadProgress({
    //       isDownloading: true,
    //       progress,
    //       currentStep: step
    //     });
    //   }
    // );

    // setDownloadProgress({
    //   isDownloading: false,
    //   progress: 0,
    //   currentStep: ''
    // });

    // if (success) {
    //   const methodText = selectedMethod === 'googledrive' ? 'Google Drive' : 'your device';
    //   Alert.alert(
    //     'Success! 🎉',
    //     `Your data has been successfully ${selectedMethod === 'googledrive' ? 'uploaded to' : 'downloaded to'} ${methodText} in ${selectedFormat.toUpperCase()} format.`,
    //     [{ text: 'OK' }]
    //   );
    // } else {
    //   Alert.alert(
    //     'Download Failed',
    //     'There was an error processing your request. Please try again.',
    //     [{ text: 'OK' }]
    //   );
    // }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <NormalHeader title="Download My Data" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      >
        <DataPreview userData={SAMPLE_USER_DATA} />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <H4 style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Choose Format
            </H4>
          </View>
          {DOWNLOAD_OPTIONS.map((option: any) => (
            <FormatCard
              key={option.format}
              option={option}
              isSelected={selectedFormat === option.format}
              onSelect={handleFormatSelect}
            />
          ))}
        </View>
        <Button>{`Download ${selectedFormat}`}</Button>
        <View style={styles.footer}>
          <Label style={styles.footerText}>
            🔒 Your data is processed securely and never shared with third
            parties
          </Label>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2c3e50",
    textAlign: "center",
  },
  footer: {
    paddingHorizontal: 16,
    marginTop: 16,
    paddingBottom: 30,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#7f8c8d",
    textAlign: "center",
    lineHeight: 20,
  },
});

export default DownloadDataScreen;
