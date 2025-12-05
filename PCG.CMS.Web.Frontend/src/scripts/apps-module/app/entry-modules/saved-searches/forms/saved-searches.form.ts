
import { FormControl, FormGroup } from "@angular/forms";
import { BaseObservableForm } from "apps-module/app/shared-library/features/form/base-observable.form";
import { nameof } from "core-library/utils/common.utils";
import { merge } from "lodash";
import _merge from "lodash/merge";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

import { SavedSearchesParametersModel } from "../models/saved-searches-parameters.model";

export class SavedSearchesForm extends BaseObservableForm<SavedSearchesParametersModel> {
    public static createForm(initialSearchParams: SavedSearchesParametersModel, emptySearchParams: SavedSearchesParametersModel): SavedSearchesForm {
        const formGroup = new FormGroup({
            sortOption: new FormControl(initialSearchParams.sortOption),
            pageNumber: new FormControl(initialSearchParams.pageNumber),
            pageSize: new FormControl(initialSearchParams.pageSize)
        });

        return new SavedSearchesForm(formGroup, initialSearchParams, emptySearchParams);
    }

    public get nativeForm(): FormGroup { return this.formInstance; }

    public get sortOption(): FormControl<string> { return this.formInstance.get(nameof<SavedSearchesParametersModel>("sortOption")) as FormControl<string>; }
    public get pageNumber(): FormControl<number> { return this.formInstance.get(nameof<SavedSearchesParametersModel>("pageNumber")) as FormControl<number>; }
    public get pageSize(): FormControl<number> { return this.formInstance.get(nameof<SavedSearchesParametersModel>("pageSize")) as FormControl<number>; }

    protected constructor(
        formInstance: FormGroup,
        initialSearchParams: SavedSearchesParametersModel,
        private emptySearchParams: SavedSearchesParametersModel
    ) {
        super(formInstance, initialSearchParams);
    }

    protected bindOnChangeSubscription(): Observable<SavedSearchesParametersModel> {
        return merge(
            this.sortOption.valueChanges.pipe(map((sortOption: string) => ({
                sortOption: sortOption,
                pageNumber: 1
            }))),
            this.pageNumber.valueChanges.pipe(map((pageNumber: number) => ({
                pageNumber: pageNumber
            }))),
            this.pageSize.valueChanges.pipe(map((pageSize: number) => ({
                pageNumber: 1,
                pageSize: pageSize
            })))
        ).pipe(
            map(partialModel => this.getFormModel(partialModel))
        );
    }

    protected getFormModel(partialFormModel: object = {}): SavedSearchesParametersModel {
        return _merge({} as SavedSearchesParametersModel, super.getFormModel(partialFormModel));
    }

    public reset(): void {
        this.formInstance.patchValue(this.emptySearchParams, { emitEvent: false });
    }
}
