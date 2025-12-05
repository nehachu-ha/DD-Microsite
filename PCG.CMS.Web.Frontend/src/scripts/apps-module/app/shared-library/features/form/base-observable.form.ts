import { FormGroup } from "@angular/forms";
import { DestroyableMixin } from "apps-module/app/shared-library/mixins/destroyable.mixin";
import { EmptyInstance } from "core-library/mixins/empty-instance";
import _cloneDeep from "lodash/cloneDeep";
import { debounceTime, Observable, Subject, takeUntil } from "rxjs";

export abstract class BaseObservableForm<TFormModel> extends DestroyableMixin(EmptyInstance) {
    private _onFormSubmitted = new Subject<TFormModel>();

    public get onFormSubmitted(): Observable<TFormModel> {
        return this._onFormSubmitted.pipe(
            debounceTime(250)
        );
    }

    protected constructor(
        protected formInstance: FormGroup,
        protected lastSubmittedValue: TFormModel
    ) {
        super();

        // NOTE: sync form state & external params update on submit (e.g. search by text should reset page number, click on the page number should submit the form with the latest submitted search text, not current, etc.)
        this.onFormSubmitted
            .pipe(takeUntil(this.onDestroy))
            .subscribe((model) => {
                this.formInstance.patchValue(model as Record<string, unknown>, { emitEvent: false });
                this.lastSubmittedValue = model;
            });
    }

    public submit(partialFormModel: object = {}): void {
        this.formInstance.markAllAsTouched();
        if (this.isFormValid()) {
            this._onFormSubmitted.next(this.getFormModel(partialFormModel));
        }
    }

    public getCurrentValue(): TFormModel {
        return this.getFormModel();
    }

    public getLastSubmittedValue(): TFormModel {
        return _cloneDeep(this.lastSubmittedValue);
    }

    protected getFormModel(partialFormModel: object = {}): TFormModel {
        const model = _cloneDeep(this.formInstance.value) as TFormModel;
        return _cloneDeep({ ...model, ...partialFormModel });
    }

    protected isFormValid(): boolean {
        return this.formInstance.valid;
    }
}
