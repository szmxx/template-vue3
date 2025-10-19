import { getExpiringStorage, removeExpiringStorage, setExpiringStorage } from './storage'

export default class TokenManager {
  private static readonly TOKEN_KEY = 'token'
  private static readonly REFRESH_KEY = 'refresh_token'

  /**
   * 设置访问令牌
   * @param token JWT token
   * @param expiresInSeconds 过期时间（秒），默认1小时
   */
  static setToken(token: string, expiresInSeconds: number = 3600): void {
    setExpiringStorage(this.TOKEN_KEY, token, expiresInSeconds)
  }

  /**
   * 获取访问令牌
   * @returns token字符串或null（如果不存在或已过期）
   */
  static getToken(): string | null {
    return getExpiringStorage(this.TOKEN_KEY, null)
  }

  /**
   * 移除访问令牌
   */
  static removeToken(): void {
    removeExpiringStorage(this.TOKEN_KEY)
  }

  /**
   * 设置刷新令牌
   * @param token 刷新token
   * @param expiresInSeconds 过期时间（秒），默认7天
   */
  static setRefreshToken(token: string, expiresInSeconds: number = 604800): void {
    setExpiringStorage(this.REFRESH_KEY, token, expiresInSeconds)
  }

  /**
   * 获取刷新令牌
   * @returns 刷新token字符串或null（如果不存在或已过期）
   */
  static getRefreshToken(): string | null {
    return getExpiringStorage(this.REFRESH_KEY, null)
  }

  /**
   * 移除刷新令牌
   */
  static removeRefreshToken(): void {
    removeExpiringStorage(this.REFRESH_KEY)
  }

  /**
   * 清除所有令牌
   */
  static clearAllTokens(): void {
    this.removeToken()
    this.removeRefreshToken()
  }

  /**
   * 检查用户是否已认证
   * @returns 如果存在有效的访问令牌则返回true
   */
  static isAuthenticated(): boolean {
    return !!this.getToken()
  }
}
