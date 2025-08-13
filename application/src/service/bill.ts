import API from "../lib/Axios";
import { BaseServiceParams } from "../types";
import { apiUserAction } from "../utils/apiFun";
import { NewBillValidation } from "../validation/bill";
import { ApiUrls } from "./route";

export class BillService {
    private static async handleRequest<T = any>(
        request: () => Promise<any>,
        params: Omit<BaseServiceParams<T>, "payload">,
        operation: string,
        toast: boolean = true
    ): Promise<void> {
        return apiUserAction(request, params, operation, toast);
    }

    static async create(params: BaseServiceParams<NewBillValidation>) {
        return this.handleRequest(
            () => API.post(ApiUrls.NewBill, params.payload),
            params,
            "New Bill"
        );
    }

    static async update(
        params: BaseServiceParams<NewBillValidation> & {
            billId: string;
        }
    ) {
        return this.handleRequest(
            () => API.patch(`${ApiUrls.EditBill}?bill_id=${params.billId}`, params.payload),
            params,
            "Update Bill"
        );
    }

    static async peoples(params: BaseServiceParams) {
        return this.handleRequest(
            () => API.get(ApiUrls.PreviousPeople),
            params,
            "Users",
            false
        );
    }

    static async history(params: BaseServiceParams) {
        return this.handleRequest(
            () => API.get(`${ApiUrls.History}?${params?.payload?.query}`),
            params,
            "History",
            false
        );
    }
    static async singleBill(params: BaseServiceParams) {
        return this.handleRequest(
            () => API.get(`${ApiUrls.SingleBill}?${params?.payload?.query}`),
            params,
            "Single bill",
            false
        );
    }

    static async statements(params: BaseServiceParams) {
        return this.handleRequest(
            () => API.get(`${ApiUrls.Statements}?${params?.payload?.query}`),
            params,
            "Statements",
            false
        );
    }
}
