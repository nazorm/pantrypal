export const buildQueryString = (
  params: Record<string, string | number | boolean | undefined>
): string => {
  const query = new URLSearchParams();
  for (const key in params) {
    if (params[key]) {
      query.append(key, String(params[key]));
    }
  }
  return query.toString();
};
