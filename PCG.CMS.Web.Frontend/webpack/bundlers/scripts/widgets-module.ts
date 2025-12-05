import { Configuration, ProvidePlugin } from "webpack";
import { join, resolve } from "path";

/**
 * SCRIPTS BUNDLER for "widgets-module" that contains shared components and services
 * @param srcPath {String} Path to "src" folder
 * @param cachePath {String} Path to "node_modules/cache" folder
 * @returns {Configuration} Section of Webpack configuration
 */

export class WidgetsModuleBundler {
    public constructor(private _srcPath: string) {

    }

    public config(): Configuration {

        const tsModulePathForWidgets = join(this._srcPath, "scripts", "widgets-module");
        const tsConfigFileForWidgets = resolve(tsModulePathForWidgets, "tsconfig.json");

        const tsModulePathForCore = join(this._srcPath, "scripts", "core-library");
        const tsConfigFileForCore = resolve(tsModulePathForCore, "tsconfig.json");

        let moduleConfig = {
            entry: {
                "js/widgets-module": join(tsModulePathForWidgets, "entry")
            },
            module: {
                rules: [
                {
                    exclude: [/\.(spec|e2e)\.ts$/],
                    include: [tsModulePathForWidgets],
                    test: /\.(ts)$/,
                    use: [{
                        loader: "ts-loader",
                        options: {
                            configFile: tsConfigFileForWidgets,
                            transpileOnly: true
                        }
                    }]
                },
                {
                    exclude: [/\.(spec|e2e)\.ts$/],
                    include: [tsModulePathForCore],
                    test: /\.(ts)$/,
                    use: [{
                        loader: "ts-loader",
                        options: {
                            configFile: tsConfigFileForCore,
                            transpileOnly: true
                        }
                    }]
                }]
            },
            optimization: {
                splitChunks: {
                    cacheGroups: {
                        widgetsModuleVendors: {
                            enforce: true,
                            name: "js/widgets-module.vendors",
                            test: (module: any, { chunkGraph }: { chunkGraph: any }) => chunkGraph.getModuleChunks(module).every((chunk: any) => chunk.name.includes("js/widgets-module"))
                                && module.nameForCondition()
                                && module.nameForCondition().includes("node_modules")
                        }
                    }
                }
            },
            plugins: [
                new ProvidePlugin({
                    $: "jquery",
                    jQuery: "jquery"
                })
            ],
            resolve: {
                alias: {
                    "./jquery.validation": require.resolve("jquery-validation"),
                    "jquery.validation": require.resolve("jquery-validation")
                },
                extensions: [".ts"],
                modules: ["src/scripts"],
                symlinks: false
            }
        };

        return moduleConfig;
    }
}
