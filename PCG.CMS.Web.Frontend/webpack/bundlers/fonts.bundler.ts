import { Configuration } from "webpack";
import { join } from "path";

/**
 * FONTS BUNDLER
 * @param srcPath {String} Path to "src" folder
 * @param isProductionMode {Boolean} Build mode: "development" or "production"
 * @returns {Object} Section of Webpack configuration
 */

export class FontsBundler {
    public constructor(private _srcPath: string, private _isProductionMode: boolean) {

    }

    public config(): Configuration {
        const REG_FONTS = /\.(eot|svg|ttf|woff(2)?)(\?[a-z0-9=&.]+)?$/;

        return {
            module: {
                rules: [{
                    generator: {
                        filename: (module: any) => `content/${module.filename.replace("fonts/", "fonts/website/")}${this._isProductionMode ? "?v=[hash]" : ""}`
                    },
                    include: [join(this._srcPath, "fonts")],
                    test: REG_FONTS,
                    type: "asset/resource"
                }, {
                    exclude: [/(image(s)?)/],
                    generator: {
                        filename: (module: any) => `content/${module.filename.replace(/.*\/node_modules\//, "fonts/vendors/")}${this._isProductionMode ? "?v=[hash]" : ""}`
                    },
                    include: [join(this._srcPath, "../node_modules")],
                    test: REG_FONTS,
                    type: "asset/resource"
                }]
            }
        };
    }
}
