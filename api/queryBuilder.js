import { SORT_ORDER } from '../constants/appConstants.js';

export const queryBuilder = (filters = {}, sortBy = 'createdAt', order = SORT_ORDER.DESC) => {
  const query = {};

  for (const [key, value] of Object.entries(filters)) {
    if (value === undefined || value === null || value === '') continue;
    query[key] = value;
  }

  const sort = { [sortBy]: order === SORT_ORDER.ASC ? 1 : -1 };

  return { query, sort };
};
