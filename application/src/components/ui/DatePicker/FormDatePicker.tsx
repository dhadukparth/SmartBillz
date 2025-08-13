import { useField, useFormikContext } from "formik";
import React from "react";
import { StyleSheet, View } from "react-native";
import DatePicker, { DatePickerProps } from ".";

interface FormikDatePickerProps
  extends Omit<DatePickerProps, "value" | "onChange"> {
  name: string;
}

const FormikDatePicker: React.FC<FormikDatePickerProps> = ({
  name,
  label,
  ...rest
}) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const hasError = meta.touched && meta.error;

  return (
    <View style={styles.container}>
      <DatePicker
        value={field.value}
        onChange={(date: Date) => setFieldValue(name, date)}
        label={label}
        error={hasError ? meta.error : ""}
        {...rest}
      />
    </View>
  );
};

export default FormikDatePicker;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
});
