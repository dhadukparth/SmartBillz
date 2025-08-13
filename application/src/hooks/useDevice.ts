import { useEffect, useState } from "react";
import { getDeviceInfo, SimpleDeviceInfo } from "../utils/device";

export const useDevice = () => {
  const [deviceInfo, setDeviceInfo] = useState<SimpleDeviceInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeviceInfo = async () => {
      try {
        setLoading(true);
        setError(null);

        const info = await getDeviceInfo();

        setDeviceInfo(info);
      } catch (err) {
        // setError(
        //   err instanceof Error ? err.message : "Failed to get device info"
        // );
      } finally {
        setLoading(false);
      }
    };

    fetchDeviceInfo();
  }, []);

  return { deviceInfo, loading, error };
};
