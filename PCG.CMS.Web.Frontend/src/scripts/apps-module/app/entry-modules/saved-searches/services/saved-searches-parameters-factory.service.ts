import { Injectable } from "@angular/core";
import { QueryStringSerializationService } from "apps-module/app/shared-library/features/environment/services/query-string-serialization.service";
import { NumericUtils } from "apps-module/app/shared-library/utils/numeric.utils";
import { nameof } from "core-library/utils/common.utils";

import { QueryStringParametersModel } from "../models/query-string-parameters.model";
import { SavedSearchesParametersModel } from "../models/saved-searches-parameters.model";

@Injectable({
    providedIn: "root"
})
export class SavedSearchesParametersFactoryService {
    public constructor(
        private _serializationService: QueryStringSerializationService
    ) {
    }

    public createFromQueryString(queryString: string | null): SavedSearchesParametersModel {
        const rawValues = this._serializationService.deserialize(queryString);

        const parsedValues = {
            sortOption: rawValues[nameof<QueryStringParametersModel>("sortOption")] as string || "0",
            pageNumber: NumericUtils.parse(rawValues[nameof<QueryStringParametersModel>("pageNumber")] as string, 1),
            pageSize: NumericUtils.parse(rawValues[nameof<QueryStringParametersModel>("pageSize")] as string, 12)
        } as SavedSearchesParametersModel;

        return parsedValues;
    }

    public serialiseToQueryString(searchParams: SavedSearchesParametersModel): string {
        return this._serializationService.serialize({ ...searchParams });
    }
}
