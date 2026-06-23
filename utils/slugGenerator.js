export const generateSlug = (string) => {
  if (typeof string !== 'string' || !string) {
    throw new Error('generateSlug: input must be a non-empty string.');
  }
  return string
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
