import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { TranslateComponent } from "apps-module/app/shared-library/features/localization/components/translate/translate.component";
import { TranslatePipe } from "apps-module/app/shared-library/features/localization/pipes/translate-pipe";
import { SafeHtmlPipe } from "apps-module/app/shared-library/pipes/safe-html.pipe";

@NgModule({
    imports: [
        CommonModule,
        HttpClientModule,
        ReactiveFormsModule
    ],
    declarations: [
        SafeHtmlPipe,
        TranslatePipe,
        TranslateComponent
    ],
    exports: [
        CommonModule,
        HttpClientModule,
        ReactiveFormsModule,
        TranslateComponent,
        SafeHtmlPipe,
        TranslatePipe
    ]
})
export class SharedLibraryModule {
}
