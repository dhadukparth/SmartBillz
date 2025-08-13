import axios, {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { LocalKeys } from "../constants";
import AsyncStorageService from "./AsyncStorage";

const BackendUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

// Type definitions
interface RefreshTokenResponse {
  data: {
    token: string;
    refreshToken: string;
  };
}

interface CustomInternalAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface FailedRequest {
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
  originalRequest: CustomInternalAxiosRequestConfig;
}

interface ApiError extends Error {
  status?: number;
  data?: any;
}

// Global state for managing refresh process
let isRefreshing: boolean = false;
let failedQueue: FailedRequest[] = [];

// Queue management functions
const addToFailedQueue = (
  originalRequest: CustomInternalAxiosRequestConfig
): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    failedQueue.push({ resolve, reject, originalRequest });
  });
};

const processFailedQueue = (error: any, token: string | null = null): void => {
  failedQueue.forEach(({ resolve, reject, originalRequest }) => {
    if (error) {
      reject(error);
    } else {
      if (token && originalRequest.headers) {
        originalRequest.headers.Cookie = `access_token=${token}`;
      }
      resolve(axiosInstance(originalRequest));
    }
  });

  failedQueue = [];
};

// Authentication failure handler
const handleAuthFailure = async (): Promise<void> => {
  try {
    // Clear all authentication data
    await Promise.all([
      AsyncStorageService.removeItem(LocalKeys.accessToken),
      AsyncStorageService.removeItem(LocalKeys.refreshToken),
    ]);

    // Reset global state
    isRefreshing = false;
    failedQueue = [];
  } catch (error) {
    console.error("Error clearing user data:", error);
  }
};

// Create axios instance with proper typing
const axiosInstance: AxiosInstance = axios.create({
  baseURL: BackendUrl,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor with proper typing
axiosInstance.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig
  ): Promise<InternalAxiosRequestConfig> => {
    try {
      
      const token = await AsyncStorageService.getItem(LocalKeys.accessToken);

      if (token && config.headers && typeof config.headers.set === "function") {
        config.headers.set("Authorization", `Bearer ${token}`);
      }

      if (config.headers && typeof config.headers.set === "function") {
        if (!config.headers.has("Content-Type")) {
          config.headers.set("Content-Type", "application/json");
        }
      }

      return config;
    } catch (error) {
      console.error("Request interceptor error:", error);
      return config;
    }
  },
  (error: AxiosError): Promise<AxiosError> => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor with proper error handling
axiosInstance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => response,
  async (error: AxiosError): Promise<any> => {
    const originalRequest = error.config as CustomInternalAxiosRequestConfig;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    // Handle refresh token endpoint 401 - redirect to login
    // if (
    //   error.response?.status === 401 &&
    //   originalRequest.url?.includes("/auth/refresh-token")
    // ) {
    //   await handleAuthFailure();
    //   return Promise.reject(
    //     createApiError("Refresh token expired", 401, error.response.data)
    //   );
    // }

    // Handle other 401 errors - attempt token refresh
    // if (error.response?.status === 401 && !originalRequest._retry) {
    //   if (isRefreshing) {
    //     return addToFailedQueue(originalRequest);
    //   }

    //   originalRequest._retry = true;
    //   isRefreshing = true;

    //   try {
    //     const refreshToken = await getStorageItem(CONSTANT_KEYS.REFRESH_TOKEN);

    //     if (!refreshToken) {
    //       await handleAuthFailure();
    //       return Promise.reject(
    //         createApiError("No refresh token available", 401)
    //       );
    //     }

    //     const response = await axios.post<RefreshTokenResponse>(
    //       `${ENVIRONMENT_API_BASE_URL}/auth/refresh-token`,
    //       { refreshToken },
    //       {
    //         timeout: 10000,
    //         headers: {
    //           "Content-Type": "application/json",
    //           "User-Agent": CONSTANT_DEFAULT_VALUES.USER_AGENT,
    //         },
    //       }
    //     );

    //     if (response.status === 200 && response.data?.data) {
    //       const newAccessToken = response.data.data.token;
    //       const newRefreshToken = response.data.data.refreshToken;

    //       if (!newAccessToken || !newRefreshToken) {
    //         throw new Error("Invalid token response structure");
    //       }

    //       await Promise.all([
    //         setStorageItem(CONSTANT_KEYS.ACCESS_TOKEN, newAccessToken),
    //         setStorageItem(CONSTANT_KEYS.REFRESH_TOKEN, newRefreshToken),
    //       ]);

    //       // Update the original request with new token as cookie
    //       if (originalRequest.headers) {
    //         originalRequest.headers.Cookie = `access_token=${newAccessToken}`;
    //       }

    //       processFailedQueue(null, newAccessToken);
    //       return axiosInstance(originalRequest);
    //     } else {
    //       throw new Error("Invalid response from refresh token endpoint");
    //     }
    //   } catch (refreshError) {
    //     processFailedQueue(refreshError, null);
    //     await handleAuthFailure();
    //     return Promise.reject(
    //       createApiError("Token refresh failed", 401, refreshError)
    //     );
    //   } finally {
    //     isRefreshing = false;
    //   }
    // }

    return Promise.reject(error?.response?.data);
  }
);

// Helper function to create consistent API errors
const createApiError = (
  message: string,
  status?: number,
  data?: any
): ApiError => {
  const error = new Error(message) as ApiError;
  error.status = status;
  error.data = data;
  return error;
};

// Type guard to check if data has message property
const hasMessage = (data: any): data is { message: string } => {
  return (
    data &&
    typeof data === "object" &&
    "message" in data &&
    typeof data.message === "string"
  );
};

// Helper function to handle different HTTP errors
const handleHttpErrors = (error: AxiosError): ApiError => {
  const status = error.response?.status;
  const data = error.response?.data;

  switch (status) {
    case 500:
      console.error("Server error (500):", data);
      return createApiError(
        hasMessage(data) ? data.message : "Internal server error occurred",
        500,
        data
      );

    case 403:
      console.error("Access forbidden (403)");
      return createApiError(
        "Access forbidden. You don't have permission to perform this action.",
        403,
        data
      );

    case 404:
      console.error("Resource not found (404)");
      return createApiError("The requested resource was not found.", 404, data);

    case 400:
      console.error("Bad request (400):", data);
      return createApiError(
        hasMessage(data)
          ? data.message
          : "Bad request. Please check your input.",
        400,
        data
      );

    case 429:
      console.error("Too many requests (429)");
      return createApiError(
        "Too many requests. Please try again later.",
        429,
        data
      );

    default:
      // Handle network errors
      if (!error.response) {
        console.error("Network error:", error.message);
        return createApiError(
          "Network error. Please check your internet connection.",
          0
        );
      }

      return createApiError(
        error.message || "An unexpected error occurred",
        status,
        data
      );
  }
};

// Public API
const getInstance = (): AxiosInstance => {
  return axiosInstance;
};

// Export types for use in other files
export type { ApiError, RefreshTokenResponse };

const API = getInstance();

export default API;
