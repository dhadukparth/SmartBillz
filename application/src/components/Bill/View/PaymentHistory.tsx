import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../contexts/ThemeContext";
import { H6, Label, P } from "../../ui/Text";

interface Payment {
  amount: number;
  date: string;
  updatedBy: string;
  method: string;
}

interface PaymentHistoryProps {
  payments: Payment[];
}

export const ViewPaymentHistory: React.FC<PaymentHistoryProps> = ({
  payments,
}) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          shadowColor: theme.colors.shadow,
          borderColor: theme.colors.border + 40
        },
      ]}
    >
      <H6 style={{ color: theme.colors.text }}>
        Payment History
      </H6>
      {payments.map((payment, index) => {
        const isLast = payments.length - 1 !== index;
        return (
          <View
            key={index}
            style={[
              styles.paymentItem,
              {
                borderBottomWidth: isLast ? 1 : 0,
                borderBottomColor: theme.colors.border + 40,
              },
            ]}
          >
            <View style={styles.paymentHeader}>
              <P style={{ color: theme.colors.text }}>
                ${payment.amount.toLocaleString()}
              </P>
              <Label style={{ color: theme.colors.text + 80 }}>
                {payment.date}
              </Label>
            </View>
            <Label
              style={[styles.paymentDetails, { color: theme.colors.text + 80 }]}
            >
              Updated by: {payment.updatedBy}
            </Label>
            <Label
              style={[styles.paymentDetails, { color: theme.colors.text + 80 }]}
            >
              Payment method: {payment.method}
            </Label>
          </View>
        );
      })}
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
  paymentItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  paymentDetails: {
    marginBottom: 4,
  },
});
