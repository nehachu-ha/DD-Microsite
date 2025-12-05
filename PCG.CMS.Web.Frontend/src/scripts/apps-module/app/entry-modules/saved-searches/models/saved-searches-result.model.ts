import { SavedSearchesItemModel } from "./saved-searches-item.model";

export interface SavedSearchesResultModel {
    pageNumber: number;
    pageSize: number;
    totalPages: number;
    totalItems: number;

    pageItems: Array<SavedSearchesItemModel>;
}
