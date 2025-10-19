import type { IRefreshParams, RefreshTokenResponse } from '@/types/auth'
import { mainRequest } from '@/request/index'

export function refreshToken(data: IRefreshParams) {
  return mainRequest.post<RefreshTokenResponse>('/auth/refreshToken', data)
}
