import { platformBrowser } from "@angular/platform-browser";
import { AppModule } from "apps-module/app/app.module";

export class ApplicationLoaderService {
    private static _instance: ApplicationLoaderService;

    public static instance(): ApplicationLoaderService {
        if (!this._instance) {
            this._instance = new ApplicationLoaderService();
        }

        return this._instance;
    }

    public boot(): void {
        // eslint-disable-next-line no-console
        platformBrowser().bootstrapModule(AppModule).catch(error => console.error(error));
    }
}
