import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppColors from "../../../constants/Colors";
import { useTheme } from "../../../contexts/ThemeContext";
import { Caption, Label } from "../Text";

export interface DatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
  mode?: "date" | "time" | "datetime";
  minimumDate?: Date;
  maximumDate?: Date;
  placeholder?: string;
  label: string;
  error?: string;
}

const formatDate = (date: Date, mode: "date" | "time" | "datetime") => {
  if (mode === "date") return date.toDateString();
  if (mode === "time") return date.toLocaleTimeString();
  return date.toLocaleString();
};

const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  mode = "date",
  minimumDate,
  maximumDate,
  placeholder = "Select Date",
  label,
  error
}) => {
  const { theme } = useTheme();
  const [show, setShow] = useState(false);

  const onDateChange = (_: any, selectedDate?: Date) => {
    setShow(Platform.OS === "ios");
    if (selectedDate) {
      onChange(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      {label && <Caption style={{ color: theme.colors.text }}>{label}</Caption>}

      <Pressable
        style={[
          styles.inputBox,
          {
            backgroundColor: theme.colors.background,
            borderColor: error ? AppColors.CoralRed : theme.colors.border + 60,
          },
        ]}
        onPress={() => setShow(true)}
      >
        <Label style={{ color: theme.colors.text }}>
          {value ? formatDate(value, mode) : placeholder}
        </Label>
      </Pressable>
      {error ? <Label style={styles.errorText}>{error}</Label> : null}

      {Platform.OS === "ios" ? (
        <Modal visible={show} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <DateTimePicker
                value={value || new Date()}
                mode={mode}
                display="default"
                onChange={onDateChange}
                minimumDate={minimumDate}
                maximumDate={maximumDate}
                style={{ width: "100%" }}
              />
              <Pressable
                style={styles.doneButton}
                onPress={() => setShow(false)}
              >
                <Text style={styles.doneText}>Done</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      ) : (
        show && (
          <DateTimePicker
            value={value || new Date()}
            mode={mode}
            display="default"
            onChange={onDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
          />
        )
      )}
    </View>
  );
};

export default DatePicker;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    position: "relative",
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000080",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  doneButton: {
    marginTop: 10,
    alignSelf: "flex-end",
  },
  doneText: {
    color: "#007AFF",
    fontSize: 16,
  },
  errorText: {
    marginTop: 4,
    color: AppColors.CoralRed,
  },
});
