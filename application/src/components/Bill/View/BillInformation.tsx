import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";
import { Caption, H6 } from "../../ui/Text";

interface BillInformationProps {
  referenceNumber: string;
  dueDate: string;
  category: string;
  note: string;
}

export const ViewBillInformation: React.FC<BillInformationProps> = ({
  referenceNumber,
  dueDate,
  category,
  note,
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
        Bill Information
      </H6>

      <View style={styles.row}>
        <Caption style={[styles.label, { color: theme.colors.text }]}>
          Reference Number
        </Caption>
        <Caption style={[styles.value, { color: theme.colors.text }]}>
          {referenceNumber}
        </Caption>
      </View>

      <View style={styles.row}>
        <Caption style={[styles.label, { color: theme.colors.text }]}>
          Due Date
        </Caption>
        <Caption style={[styles.value, { color: theme.colors.text }]}>
          {dueDate}
        </Caption>
      </View>

      <View style={styles.row}>
        <Caption style={[styles.label, { color: theme.colors.text }]}>
          Category
        </Caption>
        <Caption style={[styles.value, { color: theme.colors.text }]}>
          {category}
        </Caption>
      </View>
      {note?.length ? (
        <View style={styles.row}>
          <Caption style={[styles.label, { color: theme.colors.text }]}>
            Note
          </Caption>
          <Caption style={[styles.value, { color: theme.colors.text }]}>
            {note}
          </Caption>
        </View>
      ) : (
        null
      )}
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  label: {
    flex: 1,
  },
  value: {
    flex: 1,
    textAlign: "right",
  },
});
