import { Configuration } from "webpack";

/**
 * SCRIPTS BUNDLER for webpack runtime
 * @returns {Configuration} Section of Webpack configuration
 */

export class RuntimeBundler {
    public config(): Configuration {
        let moduleConfig = {
            optimization: {
                runtimeChunk: {
                    name: "js/runtime"
                }
            }
        };

        return moduleConfig;
    }
}
