import { Configuration } from "webpack";
import { join } from "path";
import { AngularWebpackPlugin } from "@ngtools/webpack";

const linkerPlugin = "@angular/compiler-cli/linker/babel";

/**
 * SCRIPTS BUNDLER for "apps-module" that contains stand-alone Angular apps
 * @param srcPath {String} Path to "src" folder
 * @param cachePath {String} Path to "node_modules/cache" folder
 * @returns {Configuration} Section of Webpack configuration
 */

export class AppsModuleBundler {
    public constructor(private _srcPath: string, private _cachePath: string) {

    }

    public config(): Configuration {
        const tsModulePath = join(this._srcPath, "scripts", "apps-module");
        const tsConfigFile = join(tsModulePath, "tsconfig.json");

        let moduleConfig = {
            entry: {
                "js/apps-module": join(tsModulePath, "entry")
            },
            module: {
                rules: [{
                    exclude: [/\.(spec|e2e)\.ts$/],
                    include: [tsModulePath],
                    test: /\.(ts)$/,
                    use: [{
                        loader: "@ngtools/webpack",
                        options: {
                            configFile: tsConfigFile
                        }
                    }]
                }, {
                    include: [/(@angular)/, /zone.js/],
                    test: /.(js)$/,
                    use: [{
                        loader: "babel-loader",
                        options: {
                            cacheDirectory: join(this._cachePath, "babel-loader"),
                            ignore: [/\/core-js/],
                            presets: [["@babel/preset-env", {
                                corejs: 3,
                                useBuiltIns: "usage"
                            }]],
                            sourceType: "unambiguous",
                            plugins: [linkerPlugin]
                        }
                    }]
                }, {
                    include: [join(tsModulePath)],
                    test: /\.html$/,
                    type: "asset/source"
                }]
            },
            optimization: {
                splitChunks: {
                    cacheGroups: {
                        appsModuleVendors: {
                            enforce: true,
                            name: "js/apps-module.vendors",
                            test: (module: any, { chunkGraph }:{ chunkGraph : any }) => chunkGraph.getModuleChunks(module).every((chunk: any) => chunk.name.includes("js/apps-module"))
                                && module.nameForCondition()
                                && module.nameForCondition().includes("node_modules")
                        }
                    }
                }
            },
            plugins: [new AngularWebpackPlugin({
                jitMode: false,
                tsconfig: tsConfigFile
            })],
            resolve: {
                extensions: [".ts"]
            }
        };

        return moduleConfig;
    }
}
