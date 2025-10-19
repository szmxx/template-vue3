import { PREFIX_KEY } from '@/utils/storage'

interface StorageData<T> {
  value: T
  expiry: number | null
}
export function useExpiringStorage<T>(
  key: string,
  defaultValue: T,
  ttl?: number, // 过期时间（毫秒）
) {
  const storageKey = `${PREFIX_KEY}_${key}`

  // 使用 VueUse 的 useStorage
  const storage = useStorage<StorageData<T> | null>(storageKey, null)

  // 获取有效值或默认值
  const getValue = (): T => {
    const data = storage.value
    if (!data)
      return defaultValue

    // 检查是否过期
    if (data.expiry && Date.now() > data.expiry) {
      storage.value = null // 清除过期数据
      return defaultValue
    }

    return data.value
  }

  // 设置值
  const setValue = (value: T) => {
    storage.value = {
      value,
      expiry: ttl ? Date.now() + ttl : null,
    }
  }

  // 创建响应式的当前值
  const currentValue = computed({
    get: () => getValue(),
    set: (value: T) => setValue(value),
  })

  return currentValue
}
