import React from "react";
import { StyleSheet, Text, TextProps } from "react-native";
import AppFonts from "../../../constants/Fonts";

interface BaseTextProps extends TextProps {
  children: React.ReactNode;
}

const BaseText: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <Text style={[styles.base, style]} {...props}>
      {children}
    </Text>
  );
};

export const H1: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.h1, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const H2: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.h2, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const H3: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.h3, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const H4: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.h4, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const H5: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.h5, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const H6: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.h6, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const P: React.FC<BaseTextProps> = ({ style, children, ...props }) => {
  return (
    <BaseText style={[styles.p, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const Caption: React.FC<BaseTextProps> = ({
  style,
  children,
  ...props
}) => {
  return (
    <BaseText style={[styles.caption, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const Span: React.FC<BaseTextProps> = ({
  style,
  children,
  ...props
}) => {
  return (
    <BaseText style={[styles.span, style]} {...props}>
      {children}
    </BaseText>
  );
};

export const Label: React.FC<BaseTextProps> = ({
  style,
  children,
  ...props
}) => {
  return (
    <BaseText style={[styles.label, style]} {...props}>
      {children}
    </BaseText>
  );
};

const styles = StyleSheet.create({
  base: {
    letterSpacing: 0.5,
  },
  h1: {
    fontSize: 32,
    fontFamily: AppFonts.Inter.Bold,
    fontWeight: "600",
    // lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontFamily: AppFonts.Inter.SemiBold,
    fontWeight: "500",
    // lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontFamily: AppFonts.Inter.Medium,
    fontWeight: "500",
    // lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontFamily: AppFonts.Roboto.Bold,
    fontWeight: "600",
    // lineHeight: 18,
  },
  h5: {
    fontSize: 18,
    fontFamily: AppFonts.Roboto.SemiBold,
    fontWeight: "600",
    // lineHeight: 16,
  },
  h6: {
    fontSize: 16,
    fontFamily: AppFonts.Inter.Medium,
    fontWeight: "500",
    // lineHeight: 14,
  },
  p: {
    fontSize: 14,
    fontFamily: AppFonts.Poppins.Regular,
    fontWeight: "400",
    // lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontFamily: AppFonts.Poppins.Regular,
    fontWeight: "400",
    // lineHeight: 18,
  },
  span: {
    fontSize: 10,
    fontFamily: AppFonts.Roboto.Regular,
    fontWeight: "500",
    // lineHeight: 20,
  },
  label: {
    fontSize: 12,
    fontFamily: AppFonts.Inter.Regular,
    fontWeight: "600",
    // lineHeight: 16,
  },
});
