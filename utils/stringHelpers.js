export const capitalize = (string) => {
  if (typeof string !== 'string') throw new Error('capitalize: input must be a string.');
  if (!string) return string;
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const truncate = (string, length = 100, suffix = '...') => {
  if (typeof string !== 'string') throw new Error('truncate: input must be a string.');
  if (string.length <= length) return string;
  return string.slice(0, length - suffix.length) + suffix;
};
