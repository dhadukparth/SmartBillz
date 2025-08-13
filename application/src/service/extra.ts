import API from "../lib/Axios";
import { BaseServiceParams } from "../types";
import { apiUserAction } from "../utils/apiFun";
import { CreateReportValidation } from "../validation/report";
import { ApiUrls } from "./route";

export class ExtraService {
  private static async handleRequest<T = any>(
    request: () => Promise<any>,
    params: Omit<BaseServiceParams<T>, "payload">,
    operation: string,
    toast: boolean = true
  ): Promise<void> {
    return apiUserAction(request, params, operation, toast);
  }

  static async dashboard(params: BaseServiceParams) {
    return this.handleRequest(
      () => API.get(ApiUrls.Dashboard, params.payload),
      params,
      "Dashboard",
      false
    );
  }

  static async createReport(params: BaseServiceParams<CreateReportValidation>) {
    return this.handleRequest(
      () => API.post(ApiUrls.Report, params.payload),
      params,
      "Report send"
    );
  }
}
