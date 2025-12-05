import { ElementRef, Injectable } from "@angular/core";
import { ConfigurationError } from "apps-module/app/shared-library/features/configuration/errors/configuration.error";
import { decode } from "he";
import _cloneDeep from "lodash/cloneDeep";
import moment from "moment";

@Injectable()
export class ConfigurationService<TConfig> {
    private readonly DEFAULT_DATA_ATTRIBUTE_NAME = "config";
    private _config?: TConfig;

    public getConfiguration(): TConfig {
        const config = _cloneDeep(this._config);
        if (config) {
            return config;
        }

        throw new Error("Configuration was undefined");
    }

    public initialize(domElement: ElementRef, domAttribute?: string): void {
        domAttribute = domAttribute ?? this.DEFAULT_DATA_ATTRIBUTE_NAME;
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        const json = domElement.nativeElement.dataset[domAttribute] as string;

        if (!json) {
            throw new ConfigurationError(`Mandatory 'data-${domAttribute}' attribute is not set or empty.`);
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this._config = JSON.parse(decode(json), (key: string, value: any) => {
            if (typeof value !== "string") {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-return
                return value;
            }

            // We have to detect date values and create Date objects to prevent cases like "date.getDate() is not a function"
            if (moment(value, true).isValid()) {
                return new Date(value);
            }

            return value;
        }) as TConfig;
    }
}

