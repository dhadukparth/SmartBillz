import * as Device from "expo-device";
import * as Location from "expo-location";
import * as Network from "expo-network";
import { Platform } from "react-native";

export interface SimpleDeviceInfo {
  ipAddress: string | null;
  deviceName: string;
  deviceType: "android" | "ios" | "web" | "unknown";
  location: {
    latitude: number | null;
    longitude: number | null;
    address: string | null;
    city: string | null;
    country: string | null;
  } | null;
}

export const getDeviceInfo = async (): Promise<SimpleDeviceInfo> => {
  try {
    // Get IP address
    const ipAddress = await Network.getIpAddressAsync().catch(() => null);

    // Get device name with fallback
    const deviceName =
      Device.deviceName ||
      Device.modelName ||
      `${Device.brand} ${Device.modelName}`.trim() ||
      `${Platform.OS.charAt(0).toUpperCase() + Platform.OS.slice(1)} Device`;

    // Get device type
    const getDeviceType = (): "android" | "ios" | "web" | "unknown" => {
      switch (Platform.OS) {
        case "android":
          return "android";
        case "ios":
          return "ios";
        case "web":
          return "web";
        default:
          return "unknown";
      }
    };

    // Get location
    const getLocation = async () => {
      try {
        // Request location permissions
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          const { status: newStatus } =
            await Location.requestForegroundPermissionsAsync();

          if (newStatus !== "granted") {
            console.log("Location permission denied again");
            return null;
          }
        }

        // Get current position
        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        // Get address from coordinates
        const addressInfo = await Location.reverseGeocodeAsync({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
        });

        const address = addressInfo[0];

        return {
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
          address: address
            ? `${address.street}, ${address.name}`
                .replace(", undefined", "")
                .replace("undefined, ", "")
            : null,
          city: address?.city || null,
          country: address?.country || null,
        };
      } catch (error) {
        // console.error('Error getting location:', error);
        return null;
      }
    };

    const location = await getLocation();

    return {
      ipAddress,
      deviceName,
      deviceType: getDeviceType(),
      location,
    };
  } catch (error) {
    console.error("Error getting device info:", error);

    // Return fallback data
    return {
      ipAddress: null,
      deviceName: "Unknown Device",
      deviceType: (Platform.OS as any) || "unknown",
      location: null,
    };
  }
};
