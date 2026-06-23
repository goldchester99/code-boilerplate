import { HTTP_STATUS } from '../constants/httpStatus.js';

export const errorResponse = (message = 'Something went wrong.', statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, data = null) => ({
  status: 'error',
  statusCode,
  message,
  data,
});
