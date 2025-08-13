import { useField } from "formik";
import React, { memo } from "react";
import { StyleProp, ViewStyle } from "react-native";
import SelectBox from ".";
import { Options } from "../../../types";

interface FormSelectBoxProps {
  name: string; // Formik field name
  optionList: Options[];
  label: string;
  disabled?: boolean;
  placeholder?: string;
  dropdownStyle?: StyleProp<ViewStyle>;
  extra?: React.ReactNode;
  groupStyle?: StyleProp<ViewStyle>;
  isClearable?: boolean;
}

const FormSelectBox: React.FC<FormSelectBoxProps> = ({
  name,
  optionList,
  label,
  disabled = false,
  placeholder = "Select option",
  dropdownStyle,
  extra,
  groupStyle,
  isClearable = true,
  ...props
}) => {
  const [field, meta, helpers] = useField(name);

  const handleChange = (selectedOption: Options) => {
    helpers.setValue(selectedOption);
    helpers.setTouched(true);
  };

  const handleClear = () => {
    helpers.setValue(null);
    helpers.setTouched(true);
  };

  return (
    <SelectBox
      name={name}
      optionList={optionList}
      label={label}
      value={field.value}
      onChange={handleChange}
      error={meta.touched && meta.error ? meta.error : undefined}
      disabled={disabled}
      placeholder={placeholder}
      dropdownStyle={dropdownStyle}
      extra={extra}
      groupStyle={groupStyle}
      handleClear={handleClear}
      {...props}
    />
  );
};

FormSelectBox.displayName = 'FormSelectBox';

export default memo(FormSelectBox);