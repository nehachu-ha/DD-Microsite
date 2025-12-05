import { Injectable } from "@angular/core";
import { ConfigurationService } from "apps-module/app/shared-library/features/configuration/services/configuration.service";
import { TranslationConfiguration } from "apps-module/app/shared-library/features/localization/models/translation-configuration.model";

@Injectable()
export class TranslationService {
    private _dictionary: Record<string, string> = null!;

    public constructor(private readonly _configurationService: ConfigurationService<TranslationConfiguration>) {

    }

    // NOTE: ExternalConfigurationService must be initialized before calling this method, usually the initialization is done at the root component.
    public T(key: string): string {
        if (!key || key === "") {
            throw new Error("Translation key is empty, null or undefined");
        }

        if (!this._dictionary) {
            const translations = this._configurationService.getConfiguration()?.translations ?? {};
            this._dictionary = translations;
        }

        const value = this._dictionary.hasOwnProperty(key) ? this._dictionary[key] : key;
        return value;
    }
}
