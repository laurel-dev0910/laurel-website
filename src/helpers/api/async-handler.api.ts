import { ErrorHandlerError, errorHandler } from '@/helpers/api/error-handler.api';
import responseHandler, { IResponseHandlerPayload } from '@/helpers/api/response-handler.api';
import { validateMiddleware } from '@/helpers/middlewares/validate-middleware';
import Joi from 'joi';
import { NextRequest, NextResponse } from 'next/server';

type AsyncRequestHandler<P = A> = (
  req: NextRequest,
  context: { params: P }
) => Promise<NextResponse | IResponseHandlerPayload<A> | undefined>;

interface HandlerPayload {
  isJwt?: boolean;
  schema?: Joi.ObjectSchema;
}

export const asyncHandler = <P = A>(handler: AsyncRequestHandler<P>, payload: HandlerPayload = {}) => {
  return async (req: NextRequest, context: { params: P }): Promise<NextResponse> => {
    const { schema } = payload;
    try {
      await validateMiddleware(req, schema);
      const responseBody = await handler(req, context);
      if (responseBody instanceof NextResponse) return responseBody;
      return responseHandler({
        message: responseBody?.message,
        data: responseBody?.data,
        code: responseBody?.code,
      });
    } catch (error) {
      return errorHandler(error as ErrorHandlerError);
    }
  };
};
