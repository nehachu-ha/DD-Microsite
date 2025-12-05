import { Configuration } from "webpack";
import { join } from "path";

/**
 * IMAGES BUNDLER
 * @param srcPath {String} Path to "src" folder
 * @param isProductionMode {Boolean} Build mode: "development" or "production"
 * @returns {Object} Section of Webpack configuration
 */

export class ImagesBundler {
    public constructor(private _srcPath: string, private _isProductionMode: boolean) {
    }

    public config(): Configuration {

        const REG_IMAGES = /\.(bmp|gif|ico|jpeg|jpg|png|svg)(\?[a-z0-9=&.]+)?$/;

        return {
            module: {
                rules: [{
                    generator: {
                        filename: (module: any) => `content/${module.filename.replace("images/", "images/website/")}${this._isProductionMode ? "?v=[hash]" : ""}`
                    },
                    include: [join(this._srcPath, "images")],
                    test: REG_IMAGES,
                    type: "asset/resource"
                }, {
                    generator: {
                        filename: () => `[path][name][ext]${this._isProductionMode ? "?v=[hash]" : ""}`
                    },
                    include: [join(this._srcPath, "media")],
                    test: REG_IMAGES,
                    type: "asset/resource"
                }, {
                    exclude: [/(font(s)?)/],
                    generator: {
                        filename: (module: any) => `content/${module.filename.replace(/.*\/node_modules\//, "images/vendors/")}${this._isProductionMode ? "?v=[hash]" : ""}`
                    },
                    include: [join(this._srcPath, "../node_modules")],
                    test: REG_IMAGES,
                    type: "asset/resource"
                }]
            }
        };
    }
}
