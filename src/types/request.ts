import type { AxiosRequestConfig } from 'axios'

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'OPTIONS' | 'HEAD'

export interface RequestConfig extends AxiosRequestConfig {
  url: string
  method: Method
  data?: any
  params?: any
  headers?: any
  timeout?: number
  responseType?: 'arraybuffer' | 'blob' | 'document' | 'json' | 'text' | 'stream'
  withCredentials?: boolean
  responseEncoding?: string
  xsrfCookieName?: string
  xsrfHeaderName?: string
  maxContentLength?: number
  ingoreCheckTime?: boolean
}
