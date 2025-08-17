import { HttpStatus } from '@/constants';
import { NextResponse } from 'next/server';

export interface IResponseHandlerPayload<T> {
  message?: string;
  code?: number;
  data?: T;
  status?: number;
}

const responseHandler = <T>(payload: IResponseHandlerPayload<T>) => {
  const { message = 'Finished', code = HttpStatus.OK, data = null } = payload;
  if (code === HttpStatus.OK) {
    return NextResponse.json(
      {
        status: 'Success',
        message,
        data,
      },
      { status: code }
    );
  }

  return NextResponse.json(
    {
      status: 'Error',
      message,
    },
    { status: code }
  );
};

export default responseHandler;
