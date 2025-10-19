import type { Alova } from 'alova'
import type { AlovaConfig } from './types'
import { createAlova } from 'alova'
import adapterFetch from 'alova/fetch'

import VueHook from 'alova/vue'
import { onError, onRequest, onResponse } from './interceptors'

export function createAlovaInstance(config: AlovaConfig) {
  return createAlova({
    baseURL: config.baseURL,
    statesHook: VueHook,
    requestAdapter: adapterFetch(),
    timeout: config.timeout || 10000,
    beforeRequest(method) {
      // 自定义拦截器或使用默认
      if (config.beforeRequest) {
        config.beforeRequest(method)
      }
      else {
        onRequest(method)
      }
    },

    responded: config.responded || {
      onSuccess: async (response: Response) => {
        // 自定义拦截器或使用默认
        onResponse(response)
      },
      onError: (error, method) => {
        onError(error, method)
        return Promise.reject(error)
      },
    },
  })
}

export class RequestHelper {
  constructor(private instance: Alova<any>) {}

  get<T>(url: string, params = {}, config = {}) {
    return this.instance.Get<T>(url, { params, ...config })
  }

  post<T>(url: string, data = {}, config = {}) {
    return this.instance.Post<T>(url, data, config)
  }

  put<T>(url: string, data = {}, config = {}) {
    return this.instance.Put<T>(url, data, config)
  }

  delete<T = any>(url: string, data = {}, config = {}) {
    return this.instance.Delete<T>(url, data, config)
  }

  head<T = any>(url: string, data = {}, config = {}) {
    return this.instance.Head<T>(url, { data, ...config })
  }
}
