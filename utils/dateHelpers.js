export const formatDate = (date, format = 'YYYY-MM-DD') => {
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) throw new Error('formatDate: invalid date.');

  const pad = (n) => String(n).padStart(2, '0');
  const map = {
    YYYY: d.getFullYear(),
    MM: pad(d.getMonth() + 1),
    DD: pad(d.getDate()),
    HH: pad(d.getHours()),
    mm: pad(d.getMinutes()),
    ss: pad(d.getSeconds()),
  };

  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, (token) => map[token]);
};

export const parseDate = (string) => {
  if (!string) throw new Error('parseDate: input is required.');
  const d = new Date(string);
  if (isNaN(d.getTime())) throw new Error('parseDate: invalid date string.');
  return d;
};

export const compareDate = (date1, date2) => {
  const a = new Date(date1).getTime();
  const b = new Date(date2).getTime();
  if (isNaN(a) || isNaN(b)) throw new Error('compareDate: invalid date input.');
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
};
