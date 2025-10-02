export const sortListByKey = <T>(
  array: T[],
  key: keyof T | string,
  order: SortingModeType = 'asc',
): T[] =>
  array.sort((a, b) => {
    const aValue = getValue(a, key)
    const bValue = getValue(b, key)

    return order === 'asc'
      ? `${aValue}`.localeCompare(`${bValue}`)
      : `${bValue}`.localeCompare(`${aValue}`)
  })

const getValue = <T, K extends keyof T>(obj: T, key: K | string): unknown =>
  typeof key === 'string' && key.includes('.')
    ? key
        .split('.')
        .reduce(
          (value, part) =>
            value && typeof value === 'object'
              ? (value as Record<string, unknown>)[part]
              : undefined,
          obj as unknown,
        )
    : obj[key as K]
