import Joi from 'joi';
import { NextRequest } from 'next/server';

interface ValidateRequest extends NextRequest {
  json: () => Promise<any>;
}

export async function validateMiddleware(req: ValidateRequest, schema?: Joi.ObjectSchema) {
  if (!schema) return;

  const options = {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
  };

  const body = await req.json();
  const { error, value } = schema.validate(body, options);
  if (error) {
    throw new Error(`Validation error: ${error.details.map(detail => detail.message).join(', ')}`);
  }

  req.json = () => Promise.resolve(value);
}
