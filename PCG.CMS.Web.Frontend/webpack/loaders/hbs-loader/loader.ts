import * as hbs from "handlebars";
import { HbsLoaderOptions } from "./models/options.model";
import { LoaderContext } from "webpack";

import { Partial } from "./models/partial.model";

import { stripComments } from "./helpers/hbs-utilities";
import { PartialsFinder} from "./helpers/partials-finder";
import { AssetsMap} from "./helpers/assets-map";

export const loader = function(this: LoaderContext<HbsLoaderOptions>, source: string): string {
    const self = this;

    const handlebars = hbs.create();

    const partialsFinder = new PartialsFinder();
    const assetsMap = new AssetsMap();

    // Config
    const options: HbsLoaderOptions = Object.assign({}, {
        helpers: [],
        partials: []
    }, self.getOptions());

    if (self.cacheable) {
        self.cacheable(true);
    }

    // Register helpers
    options.helpers.forEach(helper => handlebars.registerHelper(helper(handlebars)));

    const partials: Array<Partial> = [];

    source = stripComments(source);

    source = assetsMap.build(self.resource, source);

    // Find partials by source
    partialsFinder.findPartials(self.resource, source, partials);

    // Find partials by options
    options.partials.forEach(partial => partialsFinder.add(partial, partials));

    //Make alias unique
    source = partialsFinder.makeAliasUnique(self.resource, source, partials);
    partials.forEach(partial => {
        partial.content = partialsFinder.makeAliasUnique(partial.path, partial.content, partials);
    });

    //Register in handlebars as partial and loader as dependency
    partials.forEach(partial => {
        self.addDependency(partial.normalizedPath);
        var parsedPartial = assetsMap.build(partial.path, partial.content);
        handlebars.registerPartial(partial.id, parsedPartial);
    });

    //Compile template
    var template = handlebars.compile(source);
    var html = template(null);

    //Return result and require assets
    return "module.exports = " + assetsMap.release(JSON.stringify(html));
}
