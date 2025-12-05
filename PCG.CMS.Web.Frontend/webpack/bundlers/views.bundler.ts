import { Configuration } from "webpack";
import  HtmlWebpackPlugin from "html-webpack-plugin";
import { basename, join } from "path";
import { globSync } from "glob";
import { HelperOptions } from "handlebars";
import Handlebars from "handlebars";

/**
 * VIEWS BUNDLER
 * @param srcPath {String} Path to "src" folder
 * @returns {Object} Section of Webpack configuration
 */

export class ViewsBundler {
    public constructor(private _srcPath: string) {

    }

    public config(): Configuration {
        const handlebarHelpers = function (handlebars: typeof Handlebars) {
            return require("handlebars-helpers")({
                handlebars: handlebars
            });
        };

        const layoutHelpers = function (handlebars: typeof Handlebars) {
            return require("handlebars-layouts")(handlebars);
        };

        const customHelpers = function (handlebars: typeof Handlebars) {
            return {
                "assignRoot": function (name: string, value: boolean | number | string) {
                    (this as unknown as {[key: string]: any})[name] = value;
                },
                "concat": function () {
                    var args = Array.from(arguments).splice(0, arguments.length - 1);
                    return "".concat(...args);
                },
                "define": function (name: string, value: string) {
                    // TODO: investigate an option to define a variable on a partial view ONLY within the current partial context (not in parent)
                    // this[name] = value; should not be used - see above
                },
                "ifEquals": function (a: any, b: any, options: HelperOptions) {
                    // noinspection EqualityComparisonWithCoercionJS
                    return (a == b) ? options.fn(this) : options.inverse(this);
                },
                "iif": function (a: any, b: any, eqResult: string, neResult: string) {
                    // noinspection EqualityComparisonWithCoercionJS
                    return a == b ? eqResult : neResult;
                },
                "raw": function (context: any, options: HelperOptions) {
                    return options.fn(context);
                },
                "repeat": function (count: number, options: HelperOptions) {
                    var result = "";
                    var data;
                    if (options.data) {
                        data = handlebars.createFrame(options.data);
                    }
                    for (var i = 0; i < count; ++i) {
                        if (data) {
                            data.index = i;
                        }
                        result += options.fn(i, { data: data });
                    }
                    return result;
                },
                "timestamp": function () {
                    return new Date().getTime();
                }
            };
        };

        return {
            module: {
                rules: [{
                    include: [join(this._srcPath, "views")],
                    test: /\.hbs$/,
                    use: [{
                        loader: "hbs-loader",
                        options: {
                            helpers: [handlebarHelpers, layoutHelpers, customHelpers], // the order is important, as "handlebars-helpers" overlaps with "handlebars-layout" (extend, content, etc.)
                            partials:  globSync("**/_*.hbs", { cwd: join(this._srcPath) })
                                .map(file => new Object({
                                    id: basename(file).replace(".hbs", ""),
                                    path: join(this._srcPath, file)
                                }))
                        }
                    }]
                }]
            },
            plugins: globSync("views/pages/**/*.hbs", { cwd: join(this._srcPath) })
                .filter(file => !basename(file).startsWith("_")) // exclude layouts
                .filter(file => file.split("\\").length === 4) // select page components only at "src\views\pages\**" level
                .map(file => new HtmlWebpackPlugin({
                        filename: basename(file).replace("hbs", "html"),
                        inject: false,
                        minify: false,
                        template: join(this._srcPath, file)
                    }))
        };
    }
}
