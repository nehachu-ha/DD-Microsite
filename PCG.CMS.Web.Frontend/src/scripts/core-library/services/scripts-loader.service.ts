import { Observable } from "rxjs";
import { take, shareReplay } from "rxjs/operators";

class ScriptLoaderService {
    private _scriptsLoaders: Record<string, Observable<Event>> = {};

    private doLoadScript(url: string, onBeforeLoad: (() => void) | null = null): Observable<Event> {
        return new Observable<Event>((observer) => {
            if (onBeforeLoad) {
                onBeforeLoad();
            }

            const script = document.createElement("script");

            if (!script) {
                throw new Error("script html element was now found");
            }

            script.onload = (event: Event): void => {
                observer.next(event);
                observer.complete();
            };

            script.onerror = (err): void => {
                observer.error(err);
            };

            script.src = url;

            const targetElement = document.querySelector("head");

            if (!targetElement) {
                throw new Error("head html element was now found");
            }

            targetElement.appendChild(script);
        });
    }

    public loadScript(url: string, onBeforeLoad: (() => void) | null = null): Observable<Event> {
        let targetLoader = this._scriptsLoaders[url];

        if (!targetLoader) {
            targetLoader = this.doLoadScript(url, onBeforeLoad).pipe(take(1), shareReplay(1));
            this._scriptsLoaders[url] = targetLoader;
        }

        return targetLoader;
    }
}

export const scriptLoaderService = new ScriptLoaderService();
