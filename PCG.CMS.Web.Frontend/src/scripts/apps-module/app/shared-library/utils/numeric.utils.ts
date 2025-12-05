export class NumericUtils {
    public static parse(value: string, defaultValue: number | null): number | null {
        return !isNaN(+value) ? +value : defaultValue;
    }

    public static parseMany(values: Array<string>, defaultValue: number | null): Array<number | null> {
        if (!values) {
            return [];
        }

        const result = values.map(x => NumericUtils.parse(x, defaultValue));

        return result;
    }
}
