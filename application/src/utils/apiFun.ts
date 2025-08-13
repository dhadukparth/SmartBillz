import { ApiError, ApiResponse, BaseServiceParams } from "../types";
import { showToast } from "./toast";

export const apiUserAction = async <T = any>(
  apiCall: () => Promise<any>,
  { setLoading, onSuccess, onError }: Omit<BaseServiceParams<T>, "payload">,
  operationName: string = "Operation",
  toast: boolean = true
): Promise<void> => {
  try {
    setLoading(true);

    const response: { data: ApiResponse } = await apiCall();    

    if (response?.data?.success) {
      if(toast) showToast("success", response.data?.message!);
      onSuccess?.(response.data);
    } else {
      const error = {
        message: response.data.message || `${operationName} failed`,
        status: response.data.status,
      };
      onError?.(error);
    }
  } catch (error: any) {
    console.log("ERROR", error);
    
    const apiError: ApiError = {
      message: "An unexpected error occurred",
      status: error.response?.status,
    };
    showToast("error", error.message);

    if (error.response?.data?.message) {
      apiError.message = error.response.data.message;
    } else if (error.request) {
      apiError.message = "Network error. Please check your connection.";
    } else if (error.message) {
      apiError.message = error.message;
    }

    onError?.(apiError);
  } finally {
    setLoading(false);
  }
};
