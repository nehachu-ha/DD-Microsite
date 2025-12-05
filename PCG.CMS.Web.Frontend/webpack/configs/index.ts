import { join } from "path";
import { Configuration } from "webpack";
import { merge } from "webpack-merge";

import { ScriptsBundler} from "../bundlers/scripts.bundler";
import { ViewsBundler} from "../bundlers/views.bundler";
import { StylesBundler} from "../bundlers/styles.bundler";
import { ImagesBundler } from "../bundlers/images.bundler";
import { FontsBundler } from "../bundlers/fonts.bundler";
import { StaticBundler } from "../bundlers/static.bundler";

import { DevEnvConfig } from "./environment/development-server.config";
import { ProdEnvConfig } from "./environment/production.config";

/**
 * WEBPACK CONFIGURATION
 * @param env {Object} Current work environment
 * @returns {Configuration} Webpack configuration
 */

const WebpackConfig = (env: { name: "prod" | "dev-server" | "ci", mode: "production" | "development" }): Configuration => {

    console.debug("================================================================================");
    console.debug(env);
    console.debug("================================================================================");

    const srcPath = join(__dirname, "../../src");
    const distPath = join(__dirname, "../../dist");
    const cachePath = join(__dirname, "../../node_modules", ".cache");

    const isProductionMode = (env) && (env.mode === "production");

    let webpackConfig: Configuration = {
        context: srcPath,
        output: {
            filename: "./content/[name].js",
            path: distPath,
            pathinfo: true,
            publicPath: ""
        },
        resolve: {
            extensions: [".js"],
            modules: ["node_modules"]
        },
        resolveLoader: {
            modules: [
                "node_modules",
                "webpack/loaders"
            ]
        },
        target: "browserslist"
    };

    // NOTE: the order of bundlers is significant and should not be changed
    webpackConfig = merge(webpackConfig, new ScriptsBundler(srcPath, cachePath).config());
    webpackConfig = merge(webpackConfig, new ViewsBundler(srcPath).config());
    webpackConfig = merge(webpackConfig, new StylesBundler(srcPath, isProductionMode).config());
    webpackConfig = merge(webpackConfig, new ImagesBundler(srcPath, isProductionMode).config());
    webpackConfig = merge(webpackConfig, new FontsBundler(srcPath, isProductionMode).config());
    //webpackConfig = merge(webpackConfig, new StaticBundler().config());

    let envConfig: Configuration;

    switch (env.name) {
        case ProdEnvConfig.ENV_NAME: {
            envConfig = new ProdEnvConfig().value();
            break;
        }
        case DevEnvConfig.ENV_NAME: {
            envConfig = new DevEnvConfig(srcPath).value();
            break;
        }
        default:
        throw new Error(`Unknown environment: ${env.name}.`);
    }

    webpackConfig = merge(webpackConfig, envConfig);

    console.debug("================================================================================");
    console.debug(webpackConfig);
    console.debug("================================================================================");

    return webpackConfig;
}

export default WebpackConfig;
