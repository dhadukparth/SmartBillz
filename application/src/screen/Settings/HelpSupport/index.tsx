import React from "react";
import { Alert, Linking, Platform, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import SettingsRow from "../../../components/Settings/ScreenRow";
import SettingsSection from "../../../components/Settings/ScreenSection";
import AppStatusBar from "../../../components/StatusBar";
import { PersonalInformation } from "../../../constants";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";

const HelpSupportScreen: React.FC = () => {
  const { theme } = useTheme();

  const openWhatsApp = () => {
    const phoneNumber = PersonalInformation.mobile;
    const whatsappURL = `whatsapp://send?phone=${phoneNumber}`;

    Linking.canOpenURL(whatsappURL)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(whatsappURL);
        } else {
          const webWhatsappURL = `https://wa.me/${phoneNumber}`;
          return Linking.openURL(webWhatsappURL);
        }
      })
      .catch((err) => {
        Alert.alert("Error", "Unable to open WhatsApp");
        console.error("WhatsApp error:", err);
      });
  };

  // Function to make a phone call
  const makePhoneCall = () => {
    const phoneNumber = PersonalInformation.mobile;
    const phoneURL = `tel:${phoneNumber}`;

    Linking.canOpenURL(phoneURL)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(phoneURL);
        } else {
          Alert.alert("Error", "Phone calls are not supported on this device");
        }
      })
      .catch((err) => {
        Alert.alert("Error", "Unable to make phone call");
        console.error("Phone call error:", err);
      });
  };

  // Function to open email client
  const openEmail = () => {
    const sender = "parth@gmail.com";
    const receiver = PersonalInformation.email;
    const subject = "Support Request";
    const body = "Hello, I need assistance with...";

    const emailURL = `mailto:${receiver}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}&from=${sender}`;

    Linking.canOpenURL(emailURL)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(emailURL);
        } else {
          Alert.alert("Error", "No email client available");
        }
      })
      .catch((err) => {
        Alert.alert("Error", "Unable to open email client");
        console.error("Email error:", err);
      });
  };

  // Function to handle location access
  const openOfficeLocation = () => {
    const { address, latitude, longitude, name } = PersonalInformation.location;

    const scheme = Platform.select({
      ios: "maps:0,0?q=",
      android: "geo:0,0?q=",
    });

    const latLng = `${latitude},${longitude}`;
    const url: any = Platform.select({
      ios: `${scheme}${name}@${latLng}`,
      android: `${scheme}${latLng}(${name})`,
    });

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          const webUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
          return Linking.openURL(webUrl);
        }
      })
      .catch((err) => {
        const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(
          address
        )}`;
        Linking.openURL(searchUrl).catch(() => {
          Alert.alert("Error", "Unable to open maps application");
        });
        console.error("Maps error:", err);
      });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.body }}>
      <AppStatusBar />
      <NormalHeader title="Help & Support" />
      <ScrollView style={styles.container}>
        <SettingsSection title="Quick Help">
          <SettingsRow
            icon="chatbubble-ellipses"
            iconColor={AppColors.SkyBlue}
            title="Live Chat"
            subtitle="Chat with our support team"
            onPress={openWhatsApp}
          />
          <SettingsRow
            icon="call"
            iconColor={AppColors.NeonGreen}
            title="Call Support"
            subtitle="Speak with a representative"
            onPress={makePhoneCall}
          />
          <SettingsRow
            icon="mail"
            iconColor={AppColors.LightOrange}
            title="Email Support"
            subtitle="Send us an email"
            onPress={openEmail}
          />
          <SettingsRow
            icon="location"
            iconColor={AppColors.Indigo}
            title="Office Location"
            subtitle="Find our office on the map"
            onPress={openOfficeLocation}
          />
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formContainer: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.NavyBlue,
    marginBottom: 8,
    marginTop: 16,
  },
  categorySelector: {
    backgroundColor: AppColors.LightGray,
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: AppColors.SlateGray,
  },
  categoryText: {
    fontSize: 16,
    color: AppColors.NavyBlue,
  },
  textInput: {
    backgroundColor: AppColors.LightGray,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: AppColors.NavyBlue,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: AppColors.SlateGray,
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: AppColors.AquaGreen,
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginTop: 16,
  },
  submitButtonDisabled: {
    backgroundColor: AppColors.SlateGray,
  },
  submitButtonText: {
    color: AppColors.White,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default HelpSupportScreen;
