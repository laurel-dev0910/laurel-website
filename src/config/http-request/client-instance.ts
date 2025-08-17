import { baseInstance } from '@/config/http-request/base-instance';
import ky, { Options } from 'ky';

const rawClient = ky.create(baseInstance);

export const clientInstance = {
  get: <T = A>(url: string, options?: Options): Promise<T> => rawClient.get(url, options).json<T>(),
  post: <T = A>(url: string, options?: Options): Promise<T> => rawClient.post(url, options).json<T>(),
  put: <T = A>(url: string, options?: Options): Promise<T> => rawClient.put(url, options).json<T>(),
  patch: <T = A>(url: string, options?: Options): Promise<T> => rawClient.patch(url, options).json<T>(),
  delete: <T = A>(url: string, options?: Options): Promise<T> => rawClient.delete(url, options).json<T>(),
};
