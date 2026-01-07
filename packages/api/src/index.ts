/**
 * api HTTP请求库
 */
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// 请求配置接口
export interface RequestConfig extends AxiosRequestConfig {
  showError?: boolean;
  showSuccess?: boolean;
}

// 响应数据接口
export interface ResponseData<T = any> {
  code: number;
  data: T;
  message: string;
}

// 创建 axios 实例
const createAxiosInstance = (config?: AxiosRequestConfig): AxiosInstance => {
  const instance = axios.create({
    baseURL: import.meta.env?.VITE_API_BASE_URL || '/api',
    timeout: 15000,
    ...config,
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      // 添加 token
      const token = localStorage.getItem('token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response: AxiosResponse<ResponseData>) => {
      const { data } = response;
      if (data.code !== 0) {
        // 处理错误
        console.error('API Error:', data.message);
        return Promise.reject(new Error(data.message));
      }
      return response;
    },
    (error) => {
      // 处理 HTTP 错误
      if (error.response) {
        const { status } = error.response;
        switch (status) {
          case 401:
            console.error('未授权，请登录');
            // 跳转登录页
            break;
          case 403:
            console.error('拒绝访问');
            break;
          case 404:
            console.error('请求地址不存在');
            break;
          case 500:
            console.error('服务器错误');
            break;
          default:
            console.error(`请求错误: ${status}`);
        }
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

// 创建默认实例
const request = createAxiosInstance();

// 封装请求方法
export const http = {
  get: <T = any>(url: string, config?: RequestConfig): Promise<ResponseData<T>> => {
    return request.get(url, config).then((res) => res.data);
  },

  post: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<ResponseData<T>> => {
    return request.post(url, data, config).then((res) => res.data);
  },

  put: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<ResponseData<T>> => {
    return request.put(url, data, config).then((res) => res.data);
  },

  delete: <T = any>(url: string, config?: RequestConfig): Promise<ResponseData<T>> => {
    return request.delete(url, config).then((res) => res.data);
  },

  patch: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<ResponseData<T>> => {
    return request.patch(url, data, config).then((res) => res.data);
  },
};

// 导出 axios 实例和类型
export { request, createAxiosInstance };
export type { RequestConfig, ResponseData };
