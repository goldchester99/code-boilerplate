export const paginatedResponse = (data, total, page, limit) => {
  const currentPage = parseInt(page, 10) || 1;
  const perPage = parseInt(limit, 10) || 10;
  const totalPages = Math.ceil(total / perPage);

  return {
    status: 'success',
    data,
    meta: {
      total,
      page: currentPage,
      limit: perPage,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
    },
  };
};
