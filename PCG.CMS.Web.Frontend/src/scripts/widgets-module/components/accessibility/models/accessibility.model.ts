export interface AccessibilityModel {
    fontSizes: Record<string, string>;
    cookie: Array<string> | null;
    styles: Record<string, string>;
    currentStyle: string | null;
    currentFontSize: string | null;
}
