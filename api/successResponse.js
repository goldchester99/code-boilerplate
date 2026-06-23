import { HTTP_STATUS } from '../constants/httpStatus.js';

export const successResponse = (data = null, message = 'Success', statusCode = HTTP_STATUS.OK) => ({
  status: 'success',
  statusCode,
  message,
  data,
});
