import { Type } from "@angular/core";
import { ApplicationRef, NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import _get from "lodash/get";

import { SavedSearchesComponent } from "./entry-modules/saved-searches/saved-searches.component";
import { SavedSearchesModule } from "./entry-modules/saved-searches/saved-searches.module";

const entryComponents: Array<Type<unknown>> = [
    SavedSearchesComponent
];

@NgModule({
    imports: [
        BrowserModule,
        SavedSearchesModule
    ]
})
export class AppModule {
    public ngDoBootstrap(applicationRef: ApplicationRef): void {
        entryComponents
            .map(component => ({
                component: component,
                nodes: [...document.querySelectorAll(_get<Type<unknown>, string>(component, "SELECTOR"))] as Array<Node>
            }))
            .forEach((relation) => {
                relation.nodes.forEach((node) => {
                    applicationRef.bootstrap(relation.component, node);
                });
            });
    }
}
