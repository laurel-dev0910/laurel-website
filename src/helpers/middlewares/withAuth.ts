import { NextRequest } from 'next/server';

import { verifyAuth } from './verifyAuth';

export function withAuth(handler: (req: NextRequest, context: { params: A }) => Promise<any>) {
  return async function (req: NextRequest, context: { params: A }) {
    const auth = verifyAuth(req);
    if (auth instanceof Response) return auth;
    return handler(req, context);
  };
}
