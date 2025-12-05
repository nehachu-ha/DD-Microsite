export const nameof = <T>(name: keyof T): string => name as string;

export const guid = (): string => crypto.randomUUID();

export const shortKey = (): string => crypto.randomUUID().substring(0, 6);
