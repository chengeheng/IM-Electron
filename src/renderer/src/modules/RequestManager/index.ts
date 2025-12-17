import axios from 'axios'
import type { RequestConfig } from '@type/request'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'

class _RequestManager {
  private static interceptorsReady = false
  private _waitQueue: RequestConfig[] = [] // 等待队列
  private _token: string | null = null

  constructor() {
    // ...
    this.ensureInterceptors()
  }

  async request<T>(config: RequestConfig): Promise<T> {
    return this.createRequest(config)
  }

  async createRequest<T>(config: RequestConfig): Promise<T> {
    console.log('config: ', config)
    return axios.request(config)
  }

  getBaseHeaders(header: Record<string, string>): Record<string, string> {
    return {
      ...header,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${this._token}`
    }
  }

  // 判断是否能发起请求
  canRequest(): boolean {
    return true
  }

  // 添加请求到等待队列
  addRequestToQueue(config: RequestConfig): void {
    this._waitQueue.push(config)
  }

  // 重新发送等待队列中的请求
  retryRequest(): void {
    // ...
    console.log('waitQueue: ', this._waitQueue)
  }

  // 清楚所有等待中的请求
  clearAllRequest(): void {
    this._waitQueue = []
  }

  private ensureInterceptors(): void {
    axios.interceptors.request.use(
      (conf) => this.requestInterceptor(conf),
      (error) => Promise.reject(error)
    )
    axios.interceptors.response.use(
      (response) => this.responseInterceptor(response),
      (error) => Promise.reject(error)
    )
  }

  // 请求拦截器
  requestInterceptor(config: InternalAxiosRequestConfig<any>): InternalAxiosRequestConfig<any> {
    return config
  }

  // 响应拦截器
  responseInterceptor(response: AxiosResponse): AxiosResponse {
    return response
  }
}

const RequestManager = new _RequestManager()

export default RequestManager
