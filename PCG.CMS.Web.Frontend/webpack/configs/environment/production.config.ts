import ESLintPlugin from "eslint-webpack-plugin";
import StylelintPlugin from "stylelint-webpack-plugin";
import { Configuration, DefinePlugin, SourceMapDevToolPlugin } from "webpack";

/**
 * TBD
 * @returns {Object} TBD
 */

export class ProdEnvConfig {
    public static ENV_NAME: string = "prod";

    public value(): Configuration {
        return {
            devtool: false,
            mode: "production",
            optimization: {
                minimize: true
            },
            output: {
                clean: true
            },
            performance: {
                maxAssetSize: 512000,
                maxEntrypointSize: 512000
            },
            plugins: [
                new SourceMapDevToolPlugin({
                    exclude: [/(vendors)/],
                    filename: "[file].map[query]"
                }),
                new DefinePlugin({
                    "process.env": {
                        "NAME": JSON.stringify(ProdEnvConfig.ENV_NAME)
                    }
                }),
                new ESLintPlugin({
                    cache: false,
                    extensions: ["ts"]
                }),
                new StylelintPlugin()
            ],
            stats: {
                colors: true,
                errorDetails: true,
                excludeModules: /.*/
            }
        };
    }
}
