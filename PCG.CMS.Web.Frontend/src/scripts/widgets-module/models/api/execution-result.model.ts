import { ErrorInfoModel } from "./error-info.model";

export interface ExecutionResultModel<TValue> {
    value: TValue;
    success: boolean;
    errors: Array<ErrorInfoModel>;
}
