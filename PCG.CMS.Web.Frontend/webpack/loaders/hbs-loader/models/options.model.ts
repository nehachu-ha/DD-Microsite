import Handlebars from "handlebars";
import { HelperDeclareSpec } from "handlebars";
import { Partial } from "./partial.model";

export interface HbsLoaderOptions {
    helpers: Array<(hbs: typeof Handlebars) => HelperDeclareSpec>,
    partials: Array<Partial>
};
