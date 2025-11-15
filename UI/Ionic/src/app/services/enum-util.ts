export class EnumUtil {
    static toArray(enumType: Record<string, any>): number[] {
        return Object.keys(enumType)
            .filter(t => isNaN(+t))
            .map(s => {
                return enumType[s];
            });
    }
}