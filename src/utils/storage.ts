export interface StorageData<T> {
  value: T
  expiry: number | null
}

export const PREFIX_KEY = ''
export function setExpiringStorage<T>(key: string, value: T, ttl?: number): void {
  const storageKey = `${PREFIX_KEY}_${key}`
  const data: StorageData<T> = {
    value,
    expiry: ttl ? Date.now() + ttl : null,
  }
  localStorage.setItem(storageKey, JSON.stringify(data))
}

export function getExpiringStorage<T>(key: string, defaultValue: T): T {
  const storageKey = `${PREFIX_KEY}_${key}`
  const item = localStorage.getItem(storageKey)

  if (!item)
    return defaultValue

  try {
    const data: StorageData<T> = JSON.parse(item)
    // 检查是否过期
    if (data.expiry && Date.now() > data.expiry) {
      localStorage.removeItem(storageKey)
      return defaultValue
    }
    return data.value
  }
  catch {
    return defaultValue
  }
}

export function removeExpiringStorage(key: string): void {
  const storageKey = `${PREFIX_KEY}_${key}`
  localStorage.removeItem(storageKey)
}
