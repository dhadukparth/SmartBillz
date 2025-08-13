import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleProp,
  ViewStyle,
} from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from "react-native-keyboard-aware-scroll-view";

interface CommonKeyboardViewProps extends KeyboardAwareScrollViewProps {
  children: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

const KeyboardView: React.FC<CommonKeyboardViewProps> = ({
  children,
  containerStyle,
  ...props
}) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <KeyboardAwareScrollView
        contentContainerStyle={[{ flexGrow: 1 }, containerStyle]}
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        {...props}
      >
        {children}
      </KeyboardAwareScrollView>
    </KeyboardAvoidingView>
  );
};

export default KeyboardView;
