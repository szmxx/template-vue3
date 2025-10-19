export interface RefreshTokenResponse {
  token: string
  refreshToken?: string
}

export interface IRefreshParams {
  token?: string
  refreshToken: string
}
