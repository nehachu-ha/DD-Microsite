import { Component, Input } from "@angular/core";
import { TranslationService } from "apps-module/app/shared-library/features/localization/services/translation.service";

// TODO-TD: replace it with pipe implementation

@Component({
    selector: "ina-ng-translate",
    templateUrl: "./translate.component.html"
})
export class TranslateComponent {
    public translation!: string;

    @Input("key")
    public set keySetter(value: string) {
        this.translation = this._translationService.T(value);
    }

    public constructor(private _translationService: TranslationService) {

    }
}
