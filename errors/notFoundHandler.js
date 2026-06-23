import { AppError } from './AppError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

export const notFoundHandler = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found.`, HTTP_STATUS.NOT_FOUND));
};
