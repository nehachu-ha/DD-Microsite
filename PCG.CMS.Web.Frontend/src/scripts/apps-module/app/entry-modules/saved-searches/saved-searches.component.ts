import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit } from "@angular/core";
import { ConfigurationService } from "apps-module/app/shared-library/features/configuration/services/configuration.service";
import { BrowserWindowService } from "apps-module/app/shared-library/features/environment/services/browser-window.service";
import { QueryStringSerializationService } from "apps-module/app/shared-library/features/environment/services/query-string-serialization.service";
import { DestroyableMixin } from "apps-module/app/shared-library/mixins/destroyable.mixin";
import { EmptyInstance } from "core-library/mixins/empty-instance";
import { Subscription } from "rxjs";

import { SavedSearchesForm } from "./forms/saved-searches.form";
import { SavedSearchesParametersModel } from "./models/saved-searches-parameters.model";
import { SavedSearchesResultModel } from "./models/saved-searches-result.model";
import { SavedSearchesParametersFactoryService } from "./services/saved-searches-parameters-factory.service";
import { SavedSearchesService } from "./services/saved-searches.service";

@Component({
    selector: "pcg-ng-saved-searches",
    templateUrl: "./saved-searches.component.html"
})
export class SavedSearchesComponent extends DestroyableMixin(EmptyInstance) implements OnInit, OnDestroy, AfterViewInit {
    public savedSearchesForm!: SavedSearchesForm;
    public savedSearchResults!: SavedSearchesResultModel;

    private _formSubmittedSubscription!: Subscription;

    public constructor(
        private _domElement: ElementRef,
        private _configurationService: ConfigurationService<SavedSearchesComponent>,
        private _searchParametersFactory: SavedSearchesParametersFactoryService,
        private _browserWindowService: BrowserWindowService,
        private _serializationService: QueryStringSerializationService,
        private _searchService: SavedSearchesService
    ) {
        super();
    }

    public ngOnInit(): void {
        const queryString = this._browserWindowService.getQueryString();

        const initialSearchParams = this._searchParametersFactory.createFromQueryString(queryString);
        const emptySearchParams = this._searchParametersFactory.createFromQueryString("");

        this.savedSearchesForm = SavedSearchesForm.createForm(initialSearchParams, emptySearchParams);

        this.savedSearchesForm.nativeForm.valueChanges.subscribe((searchParams: SavedSearchesParametersModel) => {
            return this.invokeSearch(searchParams);
        });

        this._formSubmittedSubscription = this.savedSearchesForm.onFormSubmitted.subscribe(
            (searchParams: SavedSearchesParametersModel) => {
                return this.invokeSearch(searchParams);
            }
        );

        this._searchService.savedSearchesChanged.subscribe(
            () => {
                this.savedSearchesForm.submit();
            }
        );
        this.invokeSearch(initialSearchParams);
    }

    public ngOnDestroy(): void {
        this.destroy();
    }

    private invokeSearch(searchParams: SavedSearchesParametersModel): void {
        this._browserWindowService.setQueryString(this._searchParametersFactory.serialiseToQueryString(searchParams));

        this.savedSearchResults = this._searchService.getSearchResults(searchParams);
        window.scrollTo(0, 0);
    }

    public ngAfterViewInit(): void {
        this.savedSearchesForm.submit();
    }
}
