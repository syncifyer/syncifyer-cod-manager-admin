/** All API paths in one place. Same paths for the WordPress REST API and the future Syncifyer API. */
export const ApiEndpoints = {
  settings: "/settings",
  status: "/status",
  rules: "/rules",
  /** Options for rule conditions, e.g. lookups("countries"). Params: search, include. */
  lookups: (type: string) => `/lookups/${type}`,
} as const;
