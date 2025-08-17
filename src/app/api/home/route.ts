import { asyncHandler } from '@/helpers/api/async-handler.api';

const getMethod = async () => {
  return {
    data: 123,
  };
};

export const GET = asyncHandler(getMethod);
