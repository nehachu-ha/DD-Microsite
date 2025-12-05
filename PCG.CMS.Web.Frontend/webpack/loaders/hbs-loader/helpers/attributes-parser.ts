/*
 MIT License http://www.opensource.org/licenses/mit-license.php
 Author Tobias Koppers @sokra
 */
import { ParseResult } from "../models/parse-result.model";

export class AttributesParser {
    public parse(html: string, isRelevantTagAttr: (tag: string, attribute: string) => boolean): Array<ParseResult> {
        const processMatch = function (match: unknown /*TBD*/, strUntilValue: string, name: string, value: string, index: number) {
            // @ts-ignore
            const parser = this;

            if (!parser.isRelevantTagAttr(parser.currentTag, name)) {
                return;
            }
            parser.results.push({
                start: index + strUntilValue.length,
                length: value.length,
                value: value
            } as ParseResult);
        };

        const FastParse = require("fastparse") as any;

        const fastParse = new FastParse({
            outside: {
                "<!--.*?-->": true,
                "<![CDATA[.*?]]>": true,
                "<[!\\?].*?>": true,
                "<\/[^>]+>": true,
                "<([a-zA-Z\\-:]+)\\s*": function (match: unknown /*TBD*/, tagName: string) {
                    // @ts-ignore
                    this.currentTag = tagName;
                    return "inside";
                }
            },
            inside: {
                "\\s+": true, // eat up whitespace
                ">": "outside", // end of attributes
                "(([0-9a-zA-Z\\-:]+)\\s*=\\s*\")([^\"]*)\"": processMatch,
                "(([0-9a-zA-Z\\-:]+)\\s*=\\s*\')([^\']*)\'": processMatch,
                "(([0-9a-zA-Z\\-:]+)\\s*=\\s*)([^\\s>]+)": processMatch
            }
        });

        return (fastParse.parse("outside", html, {
            currentTag: null,
            results: [],
            isRelevantTagAttr: isRelevantTagAttr
        }).results as Array<ParseResult>).reverse();
    }
}
