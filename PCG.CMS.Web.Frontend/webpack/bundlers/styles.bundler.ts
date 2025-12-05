import { merge } from "webpack-merge";

import IgnoreEmitPlugin from "ignore-emit-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import autoprefixer from "autoprefixer";
import { join } from "path";
import { Configuration } from "webpack";

/**
 * STYLES BUNDLER
 * @param srcPath {String} Path to "src" folder
 * @param isProductionMode {Boolean} Build mode: "development" or "production"
 * @returns {Object} Section of Webpack configuration
 */

export class StylesBundler {
    public constructor(private _srcPath: string, private _isProductionMode: boolean)  {

    }

    public config(): Configuration {
        const stylesheets: Array<StyleSheet> = [
            { fileName: "styles" },
            { fileName: "styles.backoffice" },
            { fileName: "contrast" }
        ];

        const getEntriesList = (stylesheets: Array<StyleSheet>) => {
            return stylesheets.reduce((entry, stylesheet) => {
                entry[`css/${stylesheet.fileName}`] = join(this._srcPath, "styles", stylesheet.fileName);
                return entry;
            }, {} as { [key: string]: string });
        };

        const getRulesList = (stylesheets: Array<StyleSheet>) => {
            return stylesheets.map(stylesheet => ({
                test: new RegExp(`${stylesheet.fileName}\.scss$`),
                use: [{
                    loader: MiniCssExtractPlugin.loader,
                    options: {
                        publicPath: "../../" // path from compiled styles to dist
                    }
                }, {
                    loader: "css-loader",
                    options: {
                        sourceMap: true
                    }
                }, {
                    loader: "postcss-loader",
                    options: {
                        postcssOptions: {
                            plugins: [autoprefixer()],
                            sourceMap: true
                        }
                    }
                }, {
                    loader: "resolve-url-loader"
                }, {
                    loader: "sass-loader",
                    options: {
                        sassOptions: {
                            outputStyle: this._isProductionMode ? "compressed" : "expanded"
                        },
                        sourceMap: true
                    }
                }]
            }));
        };

        const getIgnoresList = (stylesheets: Array<StyleSheet>) => {
            return stylesheets.map(stylesheet => new IgnoreEmitPlugin([
                new RegExp(`${stylesheet.fileName}\.js$`),
                new RegExp(`${stylesheet.fileName}\.js\.map$`)
            ], { debug: true }));
        };

        let config: Configuration = {
            entry: getEntriesList(stylesheets),
            module: {
                rules: getRulesList(stylesheets)
            },
            plugins: [...[
                new MiniCssExtractPlugin({
                    filename: "./content/[name].css"
                }),
            ], ...getIgnoresList(stylesheets)],
            resolve: {
                extensions: [".scss"]
            }
        };

        if(!this._isProductionMode) {
            config = merge(config, {
                ignoreWarnings: [
                    // TODO-TD: update to the latest bootstrap
                    {
                        message: /Passing percentage units to the global abs\(\) function is deprecated./
                    }
                ]
            });
        }

        return config;
    }
}

type  StyleSheet = { fileName: string };
