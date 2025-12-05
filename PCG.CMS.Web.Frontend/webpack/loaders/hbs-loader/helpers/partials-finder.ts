import { readFileSync } from "fs";
import { resolve, dirname } from "path";

import { stripComments } from "./hbs-utilities";
import { Partial } from "./../models/partial.model";

export class PartialsFinder {
    public add(partial: Partial, partials: Array<Partial>): void {
        partial.content = this.readPartial(partial.path);
        partial.normalizedPath = partial.path;
        partials.push(partial);
        this.findPartials(partial.path, partial.content, partials);
    }

    public findPartials(contentPath: string, content: string, partials: Array<Partial>): Array<Partial> {
        partials = partials || [];

        this.getPartials(content).forEach(partialAlias => {
            const partialPath = this.resolvePath(contentPath, partialAlias);
            const partialContent = this.readPartial(partialPath);

            const partial = {
                id: `partial_${ Math.random() }${ Math.random() }`.replace(/\./g, ""), //partial aliases must be unique as relative path may be not unique
                alias: partialAlias,
                path: partialPath,
                normalizedPath: partialPath.split("/").join("\\"),
                content: partialContent,
                parent: contentPath
            };
            partials.push(partial);

            this.findPartials(partial.path, partial.content, partials);
        });

        return partials;
    }

    public makeAliasUnique(contentPath: string, content: string, partials: Array<Partial>): string {
        const partialRegEx = /(\{\{>\s?)(\.{1,2}[^\s}]+)/g;

        const nestedPartials = partials.filter(p => p.parent === contentPath);

        return content.replace(partialRegEx, (match) => {
            const index = nestedPartials.map(p => `{{> ${ p.alias }`).indexOf(match);
            if (index < 0) {
                return match;
            }
            return `{{> ${ nestedPartials[index].id }`;
        });
    }

    private readPartial(partialPath: string): string {
        const content = readFileSync(partialPath, "utf8").replace(/^\uFEFF/, ""); // fix for UTF-8 with Bom encoding
        const stripped = stripComments(content);
        return stripped;
    }

    private getPartials(content: string): Array<string> {
        const partialRegEx = /(\{\{>\s?)(\.{1,2}[^\s}]+)/g;

        const partials: Array<string> = [];
        let partialMatch: RegExpExecArray | null;

        while (partialMatch = partialRegEx.exec(content)) {
            var partial = partialMatch[2]; //path relative to template
            partials.push(partial);
        }

        return partials;
    }

    private resolvePath(contentPath: string, partialAlias: string): string {
        return resolve(dirname(contentPath), `${ partialAlias }.hbs`);
    }
}
