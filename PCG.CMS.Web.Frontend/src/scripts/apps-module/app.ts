/**
 * The script launches the application by bootstrapping its root module via "ApplicationLoaderService".
 * Because the application runs directly in the browser, "ApplicationLoaderService" imports the "platformBrowserDynamic" function.
 * It initializes the platform and then uses it to bootstrap "AppModule".
 */

import { enableProdMode } from "@angular/core";
import { ApplicationLoaderService } from "apps-module/app/shared-library/features/environment/services/application-loader.service";

if (process.env.NAME === "prod") {
    enableProdMode();
}

ApplicationLoaderService.instance().boot();
