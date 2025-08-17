import { HttpStatus } from '@/constants';
import responseHandler from '@/helpers/api/response-handler.api';

interface JsonWebTokenError extends Error {
  name: 'JsonWebTokenError';
}
export type ErrorHandlerError = string | Error | JsonWebTokenError;

export const errorHandler = (err: ErrorHandlerError) => {
  if (typeof err === 'string') {
    const is404 = err.toLowerCase().endsWith('not found');
    const status = is404 ? HttpStatus.NOT_FOUND : HttpStatus.BAD_REQUEST;
    return responseHandler({ message: err, code: status });
  }

  if (err.name === 'JsonWebTokenError') {
    const status = HttpStatus.UNAUTHORIZED;
    return responseHandler({ message: 'Unauthorized', code: status });
  }

  // default to 500 server error
  const status = HttpStatus.INTERNAL_SERVER_ERROR;
  return responseHandler({ message: err.message, code: status });
};
