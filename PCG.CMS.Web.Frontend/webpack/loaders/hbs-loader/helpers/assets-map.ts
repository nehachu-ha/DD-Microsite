import { resolve, dirname } from "path";
import { parse } from "url";

import { AttributesParser } from "./attributes-parser";
import { ParseResult } from "../models/parse-result.model";

export class AssetsMap {
    private _assetsMap: { [id: string]: string }  = {}; //<id, url> storage for assets

    public buildByAttributes(contentPath: string, content: string): string {
        const attributesParser = new AttributesParser();
        const attributes = ["img:src", "div:style", "span:style", "a:style", "p:style", "header:style", "section:style", "ul:style", "article:style", "source:srcset", "use:xlink:href", "image:xlink:href"];

        const attrs = attributesParser.parse(content, (tag, attr) => attributes.indexOf(tag + ":" + attr) >= 0);

        attrs.forEach(attr => {
            //handling inline styles (background-image: url('xxx'))
            const urlMatch = /url\('(.*)'\)/gi.exec(attr.value);
            if (urlMatch) {
                attr.start = attr.start + urlMatch.index + 5/*<- 'url(' length*/;
                attr.value = urlMatch[1];
                attr.length = attr.value.length;
            }

            const loaderUtils = require("loader-utils") as any;

            //be safe
            if (!loaderUtils.isUrlRequest(attr.value, contentPath)) {
                return;
            }
            if (attr.value.indexOf(":") > 0) {
                return;
            }

            //handling assets with hash
            const uri = parse(attr.value, true) as any;
            if (uri.hash !== null && uri.hash !== undefined) {
                uri.hash = null;
                attr.value = uri.format();
                attr.length = attr.value.length;
            }

            //set place holder for assets and save it to map
            const requireId = this.getRequireId();
            content = this.replacePathByRequireId(content, requireId, attr.start, attr.length);
            this._assetsMap[requireId] = this.resolvePath(contentPath, attr.value);
        });

        return content;
    }

    public buildByReqInterpolation(contentPath: string, content: string): string {
        //Handle inline require statements: ${require('relative/path')}
        const reguireRegEx = /\$\{require\([^)]*\)\}/g;
        let regExResult: RegExpExecArray | null;

        while (regExResult = reguireRegEx.exec(content)) {
            const parseResult = {
                length: regExResult[0].length,
                start: regExResult.index,
                value: regExResult[0]
            };

            const requireId = this.getRequireId();

            content = this.replacePathByRequireId(content, requireId, parseResult.start, parseResult.length);
            this._assetsMap[requireId] = this.resolvePath(contentPath, parseResult.value.substring(11, parseResult.length - 3));
        }

        return content;
    }

    public build(contentPath: string, content: string): string {
        content = this.buildByAttributes(contentPath, content);
        content = this.buildByReqInterpolation(contentPath, content);

        return content;
    }

    public release(content: string) {
        const requireIdRegEx = /asset_[0-9]+/g;

        //unwrap place holder by requiring the asset
        var result = content.replace(requireIdRegEx, (match) => {
            if (!this._assetsMap[match]) {
                return match;
            }
            return '" + require(' + JSON.stringify(this._assetsMap[match]) + ') + "';
        }) + ";";

        this._assetsMap = {};

        return result;
    }

    private getRequireId(): string {
        return `asset_${ Math.random() }${ Math.random() }`.replace(/\./g, "");
    }

    private resolvePath(contentPath: string, reqPath: string): string {
        return resolve(dirname(contentPath), reqPath).split("\\").join("/");
    }

    private replacePathByRequireId(source: string, reqId: string, start: number, length: number): string {
        return  source.substr(0, start) + reqId + source.substr(start + length);
    }
}
