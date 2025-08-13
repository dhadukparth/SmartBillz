import { ToastAndroid } from "react-native";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastOptions {
  duration?: "SHORT" | "LONG";
  log?: boolean;
}

const getAndroidDuration = (duration?: "SHORT" | "LONG") => {
  return duration === "LONG"
    ? ToastAndroid.LONG
    : ToastAndroid.SHORT;
};

export const showToast = (
  type: ToastType,
  message: string,
  options?: ToastOptions
) => {
  ToastAndroid.show(message, getAndroidDuration(options?.duration));
};
