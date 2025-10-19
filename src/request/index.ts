import { createAlovaInstance, RequestHelper } from './utils'

const mainInstance = createAlovaInstance({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
})

export const mainRequest = new RequestHelper(mainInstance)

export const request = mainRequest
