import { merge } from "webpack-merge";
import { Configuration } from "webpack";

import { AppsModuleBundler } from "./scripts/apps-module";
import { RuntimeBundler } from "./scripts/runtime";
import { WidgetsModuleBundler } from "./scripts/widgets-module";

/**
 * SCRIPTS BUNDLER
 * @param srcPath {String} Path to "src" folder
 * @param cachePath {String} Path to "node_modules/.cache" folder
 * @returns {Configuration} Section of Webpack configuration
 */

export class ScriptsBundler {
    public constructor(private _srcPath: string, private _cachePath: string) {

    }

    public config(): Configuration {
        let moduleConfig: Configuration = {
            optimization: {
                splitChunks: {
                    cacheGroups: {
                        commonDependencies: {
                            enforce: true,
                            minChunks: 2,
                            name: "js/common"
                        },
                        default: false,
                        vendors: false
                    },
                    chunks: "all",
                    maxAsyncRequests: Infinity,
                    maxInitialRequests: Infinity,
                    minSize: 0
                }
            },
            plugins: [

            ]
        };

         // NOTE: the order of bundlers is significant and should not be changed
        moduleConfig = merge(moduleConfig, new RuntimeBundler().config());
        moduleConfig = merge(moduleConfig, new WidgetsModuleBundler(this._srcPath).config());
        moduleConfig = merge(moduleConfig, new AppsModuleBundler(this._srcPath, this._cachePath).config());

        return moduleConfig;
    }
}
