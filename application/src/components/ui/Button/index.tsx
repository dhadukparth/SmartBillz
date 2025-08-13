import { Ionicons } from "@expo/vector-icons";
import React, { forwardRef } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";
import AppColors from "../../../constants/Colors";
import { Label } from "../Text";

export type BtnVariant =
  | "default"
  | "secondary"
  | "outline"
  | "destructive"
  | "ghost";

export type BtnSize = "xs" | "sm" | "md" | "lg" | "default";

type IconType = {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  position?: "left" | "right";
};

interface CommonButtonProps extends TouchableOpacityProps {
  children: string | React.ReactNode;
  variant?: BtnVariant;
  size?: BtnSize;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: IconType;
}

const Button = forwardRef<any, CommonButtonProps>(
  (
    {
      children,
      variant = "default",
      size = "default",
      loading = false,
      style,
      textStyle,
      disabled,
      icon,
      ...props
    },
    ref
  ) => {
    const variantStyles = getVariantStyles(variant);
    const sizeStyles = getSizeStyles(size);

    return (
      <TouchableOpacity
        ref={ref}
        style={[
          styles.baseButton,
          variantStyles.button,
          sizeStyles.button,
          disabled && styles.disabled,
          style,
        ]}
        activeOpacity={0.8}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <ActivityIndicator
            color={variantStyles.text.color}
            size={sizeStyles.activityIndicatorSize}
          />
        ) : null}
        {icon && !loading && icon.position !== "right" ? (
          <Ionicons
            name={icon.name}
            size={icon.size || sizeStyles.iconSize}
            color={icon.color || AppColors.White}
          />
        ) : null}
        <Label style={[variantStyles.text, sizeStyles.text, textStyle]}>
          {children}
        </Label>
        {icon && !loading && icon.position === "right" ? (
          <Ionicons
            name={icon.name}
            size={icon.size || sizeStyles.iconSize}
            color={icon.color || AppColors.White}
          />
        ) : null}
      </TouchableOpacity>
    );
  }
);

export default Button;

const styles = StyleSheet.create({
  baseButton: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    display: "flex",
    flexDirection: "row",
    gap: 4,
  },
  disabled: {
    opacity: 0.5,
  },
});

const getVariantStyles = (variant: BtnVariant) => {
  switch (variant) {
    case "secondary":
      return {
        button: { backgroundColor: "#e0e0e0" },
        text: { color: "#333" },
      };
    case "outline":
      return {
        button: {
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: "#007bff",
        },
        text: { color: "#007bff" },
      };
    case "destructive":
      return {
        button: { backgroundColor: "#ff4d4f" },
        text: { color: "#fff" },
      };
    case "ghost":
      return {
        button: { backgroundColor: "transparent" },
        text: { color: "#000" },
      };
    case "default":
    default:
      return {
        button: { backgroundColor: "#007bff" },
        text: { color: "#fff" },
      };
  }
};

const getSizeStyles = (size: BtnSize) => {
  switch (size) {
    case "xs":
      return {
        button: {
          paddingVertical: 4,
          paddingHorizontal: 6,
        },
        text: {
          fontSize: 10,
        },
        iconSize: 14,
        activityIndicatorSize: "small" as const,
      };
    case "sm":
      return {
        button: {
          paddingVertical: 6,
          paddingHorizontal: 10,
        },
        text: {
          fontSize: 12,
        },
        iconSize: 14,
        activityIndicatorSize: "small" as const,
      };
    case "md":
      return {
        button: {
          paddingVertical: 12,
          paddingHorizontal: 16,
        },
        text: {
          fontSize: 16,
        },
        iconSize: 20,
        activityIndicatorSize: "small" as const,
      };
    case "lg":
      return {
        button: {
          paddingVertical: 16,
          paddingHorizontal: 24,
        },
        text: {
          fontSize: 18,
        },
        iconSize: 24,
        activityIndicatorSize: "large" as const,
      };
    case "default":
    default:
      return {
        button: {
          paddingVertical: 10,
          paddingHorizontal: 12,
        },
        text: {
          fontSize: 14,
        },
        iconSize: 18,
        activityIndicatorSize: "small" as const,
      };
  }
};

// import { Ionicons } from "@expo/vector-icons";
// import React, { forwardRef } from "react";
// import {
//   ActivityIndicator,
//   StyleSheet,
//   TextStyle,
//   TouchableOpacity,
//   TouchableOpacityProps,
//   ViewStyle,
// } from "react-native";
// import { Label } from "../Text";
// import AppColors from "../../../constants/Colors";

// export type BtnVariant =
//   | "default"
//   | "secondary"
//   | "outline"
//   | "destructive"
//   | "ghost";

// type IconType = {
//   name: keyof typeof Ionicons.glyphMap;
//   size?: number;
//   color?: string;
//   position?: "left" | "right";
// };

// interface CommonButtonProps extends TouchableOpacityProps {
//   children: string | React.ReactNode;
//   variant?: BtnVariant;
//   loading?: boolean;
//   style?: ViewStyle;
//   textStyle?: TextStyle;
//   icon?: IconType;
// }

// const Button = forwardRef<any, CommonButtonProps>(
//   (
//     {
//       children,
//       variant = "default",
//       loading = false,
//       style,
//       textStyle,
//       disabled,
//       icon,
//       ...props
//     },
//     ref
//   ) => {
//     const variantStyles = getVariantStyles(variant);

//     return (
//       <TouchableOpacity
//         ref={ref}
//         style={[
//           styles.baseButton,
//           variantStyles.button,
//           disabled && styles.disabled,
//           style,
//         ]}
//         activeOpacity={0.8}
//         disabled={disabled || loading}
//         {...props}
//       >
//         {loading ? (
//           <ActivityIndicator color={variantStyles.text.color} />
//         ) : null}
//         {icon && !loading && icon.position !== "right" ? (
//           <Ionicons
//             name={icon.name}
//             size={icon.size || 18}
//             color={icon.color || AppColors.White}
//           />
//         ) : null}
//         <Label style={[variantStyles.text, textStyle]}>{children}</Label>
//         {icon && !loading && icon.position === "right" ? (
//           <Ionicons
//             name={icon.name}
//             size={icon.size || 18}
//             color={icon.color || AppColors.White}
//           />
//         ) : null}
//       </TouchableOpacity>
//     );
//   }
// );

// export default Button;

// const styles = StyleSheet.create({
//   baseButton: {
//     paddingVertical: 10,
//     paddingHorizontal: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     justifyContent: "center",
//     display: "flex",
//     flexDirection: "row",
//     gap: 4,
//   },
//   disabled: {
//     opacity: 0.5,
//   },
// });

// const getVariantStyles = (variant: BtnVariant) => {
//   switch (variant) {
//     case "secondary":
//       return {
//         button: { backgroundColor: "#e0e0e0" },
//         text: { color: "#333" },
//       };
//     case "outline":
//       return {
//         button: {
//           backgroundColor: "transparent",
//           borderWidth: 1,
//           borderColor: "#007bff",
//         },
//         text: { color: "#007bff" },
//       };
//     case "destructive":
//       return {
//         button: { backgroundColor: "#ff4d4f" },
//         text: { color: "#fff" },
//       };
//     case "ghost":
//       return {
//         button: { backgroundColor: "transparent" },
//         text: { color: "#000" },
//       };
//     case "default":
//     default:
//       return {
//         button: { backgroundColor: "#007bff" },
//         text: { color: "#fff" },
//       };
//   }
// };
