import { Configuration, DefinePlugin, SourceMapDevToolPlugin } from "webpack";
import { ServerConfiguration } from "webpack-dev-server";
import { HelperOptions } from "handlebars";
import Handlebars from "handlebars";
import { basename, join } from "path";

import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import ESLintPlugin from "eslint-webpack-plugin";
import StylelintPlugin from "stylelint-webpack-plugin";
import { globSync } from "glob";

/**
 * TBD
 * @param srcPath {String} TBD
 * @returns {Object} TBD
 */

export class DevEnvConfig  {
    public static ENV_NAME: string = "dev-server";

    public constructor(private _srcPath: string) {

    }

    public value(): ({ devServer: ServerConfiguration } & Configuration) {
        const pages = (handlebars: typeof Handlebars) => {
            handlebars.registerHelper("pages", (context: any, options: HelperOptions) => {
                const pages = globSync("views/pages/**/*.hbs", { cwd: join(this._srcPath) })
                    .filter(file => !basename(file).startsWith("_")) // exclude layouts
                    .filter(file => file.split("\\").length === 4) // select page components only at "views/pages/*/*.hbs" level
                    .map(file => basename(file))
                    .map(file => file.replace("hbs", "html"))
                    .sort();

                let list = "";

                pages.forEach((view) => {
                    list += options.fn(view);
                });

                return list;
            });
        };

        const hbsLoaderOptions = {
            helpers: [pages]
        };

        return {
            devServer: {
                devMiddleware: {
                    publicPath: "/"
                },
                liveReload: true,
                open: false,
                port: 8080,
                proxy: [{
                    context: ["/api/"],
                    target: "http://ppl.digital-platform.localhost",
                    changeOrigin: true,
                    logLevel: 'debug'
                },
                {
                    context: ["/media"],
                    target: "http://ppl.digital-platform.localhost",
                    changeOrigin: true
                }],
                watchFiles: ["src/**/*.*"]
            },
            devtool: false,
            entry: {
                "dev-server/styles": join(this._srcPath, "../webpack/views", "index.css")
            },
            mode: "development",
            module: {
                rules: [{
                    test: /index\.hbs$/,
                    use: [{
                        loader: "hbs-loader",
                        options: hbsLoaderOptions
                    }]
                }, {
                    include: [join(this._srcPath, "../webpack/views")],
                    test: /index\.css$/,
                    use: [{
                        loader: MiniCssExtractPlugin.loader
                    }, {
                        loader: "css-loader"
                    }]
                }]
            },
            plugins: [
                new SourceMapDevToolPlugin({
                    filename: "[file].map[query]"
                }),
                new DefinePlugin({
                    "process.env": {
                        "NAME": JSON.stringify(DevEnvConfig.ENV_NAME)
                    }
                }),
                new HtmlWebpackPlugin({
                    filename: "index.html",
                    inject: false,
                    template: join(this._srcPath, "../webpack/views", "index.hbs")
                }),
                new ESLintPlugin({
                    cache: false,
                    extensions: ["ts"]
                }),
                new StylelintPlugin()
            ],
            stats: {
                colors: true,
                errorDetails: true
            }
        };
    }
}
