import { Configuration } from "webpack";
import CopyWebpackPlugin from "copy-webpack-plugin";

/**
 * STATIC BUNDLER
 * @returns {Configuration} Section of Webpack configuration
 */

export class StaticBundler {
    public constructor() {

    }

    public config(): Configuration {
        return {
            plugins: [
                new CopyWebpackPlugin({
                    patterns: [
                        {
                            from: "static",
                            to: "content/static"
                        }
                    ]
                })
            ]
        };
    }
}
