export type ClassValue = string | number | null | false | undefined

export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
