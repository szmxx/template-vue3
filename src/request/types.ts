// Alova 实例配置类型
export interface AlovaConfig {
  baseURL: string
  timeout?: number
  beforeRequest?: (method: any) => void
  responded?: any
}
