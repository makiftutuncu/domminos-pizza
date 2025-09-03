export const notEmpty = <T>(v: T | undefined | null): v is T =>
  Boolean(v)
