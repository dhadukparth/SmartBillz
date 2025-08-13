import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";
import { Caption, H6, P } from "../../ui/Text";

interface PartiesInformationProps {
  sender: any;
  receiver: any;
  paymenType: any;
  loginUser: any;
}

const PartyCard: React.FC<{ title: string; party: any }> = ({
  title,
  party,
}) => {
  const { theme } = useTheme();
  return (
    <View style={styles.partyCard}>
      <P style={[styles.partyTitle, { color: theme.colors.text }]}>{title}</P>

      <View style={styles.partyRow}>
        <Ionicons name="person-outline" size={16} color={theme.colors.icon} />
        <Caption style={[styles.partyText, { color: theme.colors.text }]}>
          {party?.label}
        </Caption>
      </View>

      <View style={styles.partyRow}>
        <Ionicons name="card-outline" size={16} color={theme.colors.icon} />
        <Caption style={[styles.partyText, { color: theme.colors.text }]}>
          {party?.value}
        </Caption>
      </View>
    </View>
  );
};

export const ViewPartiesInformation: React.FC<PartiesInformationProps> = ({
  sender,
  receiver,
  paymenType,
  loginUser,
}) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
          borderColor: theme.colors.border + 40,
        },
      ]}
    >
      <H6 style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Parties Information
      </H6>
      <PartyCard title="Sender" party={sender || loginUser} />
      <PartyCard title="Receiver" party={receiver || loginUser} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 16,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    borderRadius: 8,
    shadowRadius: 8,
    shadowOpacity: 0.1,
    elevation: 5,
    borderWidth: 0.5,
  },
  sectionTitle: {
    marginBottom: 10,
  },
  partyCard: {
    marginBottom: 20,
  },
  partyTitle: {
    marginBottom: 6,
  },
  partyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  partyText: {
    marginLeft: 8,
  },
});
