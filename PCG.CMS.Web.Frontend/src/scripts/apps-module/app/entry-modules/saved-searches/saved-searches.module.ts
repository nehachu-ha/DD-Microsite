import { A11yModule } from "@angular/cdk/a11y";
import { OverlayModule } from "@angular/cdk/overlay";
import { PortalModule } from "@angular/cdk/portal";
import { CommonModule, DatePipe } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { SharedLibraryModule } from "apps-module/app/shared-library/shared-library.module";

import { SavedSearchesItemCardComponent } from "./components/saved-searches-item-card/saved-searches-item-card.component";
import { SavedSearchesComponent } from "./saved-searches.component";

@NgModule({
    imports: [
        CommonModule,
        SharedLibraryModule,
        FormsModule,
        ReactiveFormsModule,
        A11yModule,
        OverlayModule,
        PortalModule,
        NoopAnimationsModule
    ],
    declarations: [
        SavedSearchesComponent,
        SavedSearchesItemCardComponent
    ],
    providers: [
        DatePipe
    ]
})
export class SavedSearchesModule {
}
