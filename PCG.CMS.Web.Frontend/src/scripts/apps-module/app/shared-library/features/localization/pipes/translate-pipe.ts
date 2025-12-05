import { Pipe, PipeTransform } from "@angular/core";
import { TranslationService } from "apps-module/app/shared-library/features/localization/services/translation.service";

@Pipe({
    name: "translate"
})
export class TranslatePipe implements PipeTransform {
    public constructor(private readonly _translationSerivce: TranslationService) {
    }

    public transform(value: string): string {
        return this._translationSerivce.T(value);
    }
}
