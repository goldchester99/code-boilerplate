import { PAGINATION } from '../constants/appConstants.js';

export const paginate = (page, limit) => {
  const p = Math.max(1, parseInt(page, 10) || PAGINATION.DEFAULT_PAGE);
  const l = Math.min(
    Math.max(1, parseInt(limit, 10) || PAGINATION.DEFAULT_LIMIT),
    PAGINATION.MAX_LIMIT
  );
  return { skip: (p - 1) * l, limit: l, page: p };
};
