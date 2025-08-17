// src/types/global.d.ts
export {};

declare global {
  type A = any;
  var mongoose: A;
  //   interface ApiResponse<T> {
  //     status: number;
  //     message: string;
  //     data: T;
  //   }
}
