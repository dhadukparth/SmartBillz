export type Options = {
  label: string;
  value: number | string;
  disabled?: boolean;
};

export type PaymentType = "credit" | "debit";


export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  status?: number;
}

export interface ApiError {
  message: string;
  status?: number;
}

export interface BaseServiceParams<T = any> {
  payload?: T;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccess?: (data: any) => void;
  onError?: (error: ApiError) => void;
}