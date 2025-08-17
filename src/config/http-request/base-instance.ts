import type { Options } from 'ky';
import { env } from '../env';

export const store: { [key in string]: string } = {};

export const setStore = (key: string, value: string) => {
  store[key] = value;
};

export const getStore = (key: string): string | undefined => {
  return store[key];
};

export const removeStore = (key: string) => {
  store[key] = '';
};

export const baseInstance: Options = {
  prefixUrl: env.isProduction ? process.env.NEXT_PUBLIC_API_URL : 'http://localhost:3000/api',
  credentials: 'same-origin',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  // retry: {
  //   limit: 3,
  //   methods: ["get"],
  //   statusCodes: [408, 413, 429, 500, 502, 503, 504],
  // },
  timeout: 10000,
  hooks: {
    beforeError: [
      async (error: A) => {
        const { response } = error;

        if (response && response.headers?.get('content-type')?.includes('application/json')) {
          const body = await response.json();
          error.name = 'Error';
          error.message = body.message || 'Error happen';
          error.responseBody = body;
        }

        return error;
      },
    ],
  },
};
