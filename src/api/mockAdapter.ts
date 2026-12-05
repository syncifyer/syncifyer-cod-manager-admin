import { AxiosError, type AxiosAdapter, type AxiosResponse } from "axios";
import { mockSettings, mockStatus } from "src/api/mockData";
import { mockConditions, mockLookups, mockRules } from "src/api/mockRules";
import { ApiEndpoints } from "src/config/apiEndpoints";
import type { Rule } from "src/types/rules";
import type { Settings, SettingsSection } from "src/types/settings";

/**
 * Axios adapter used only when api_mode is "mock" (npm run dev without WordPress).
 * Requests still go through apiClient + useApiRequest exactly like in WordPress.
 */
let settings: Settings = structuredClone(mockSettings);
let rules: Rule[] = structuredClone(mockRules);

const LATENCY_MS = 300;

const rulesPayload = () => ({ rules, conditions: mockConditions, weight_unit: "kg" });

const route = (
  method: string,
  url: string,
  body: unknown,
  params: Record<string, string> = {},
): unknown => {
  if (url === ApiEndpoints.rules && method === "get") return rulesPayload();
  if (url === ApiEndpoints.rules && method === "post") {
    const next = ((body as { rules?: Rule[] })?.rules ?? []).map((rule) => ({
      ...rule,
      id: rule?.id || `r_${Math.random().toString(36).slice(2, 10)}`,
    }));
    rules = next;
    return rulesPayload();
  }
  if (url.startsWith("/lookups/") && method === "get") {
    const items = mockLookups[url.replace("/lookups/", "")] ?? [];
    const include = (params?.include ?? "").split(",").filter(Boolean);
    const search = (params?.search ?? "").toLowerCase();
    return {
      items: include.length
        ? items.filter((item) => include.includes(item.value))
        : items.filter((item) => item.label.toLowerCase().includes(search)),
    };
  }
  if (url === ApiEndpoints.status && method === "get") return mockStatus;
  if (url === ApiEndpoints.settings && method === "get") return settings;
  if (url === ApiEndpoints.settings && method === "post") {
    const patch = (body ?? {}) as Partial<Record<SettingsSection, object>>;
    const next = structuredClone(settings);
    (Object.keys(patch) as SettingsSection[]).forEach((section) => {
      if (next?.[section] && patch?.[section]) Object.assign(next[section], patch[section]);
    });
    settings = next;
    return settings;
  }
  return undefined;
};

export const mockAdapter: AxiosAdapter = (config) =>
  new Promise((resolve, reject) => {
    window.setTimeout(() => {
      const method = (config.method ?? "get").toLowerCase();
      const url = config.url ?? "";
      const body: unknown = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
      const data = route(method, url, body, (config.params ?? {}) as Record<string, string>);

      const response: AxiosResponse = {
        data: data === undefined ? { code: "rest_no_route", message: `Mock: no route for ${method.toUpperCase()} ${url}` } : structuredClone(data),
        status: data === undefined ? 404 : 200,
        statusText: data === undefined ? "Not Found" : "OK",
        headers: {},
        config,
      };

      if (response.status === 200) {
        resolve(response);
      } else {
        reject(new AxiosError(response?.data?.message, AxiosError.ERR_BAD_REQUEST, config, null, response));
      }
    }, LATENCY_MS);
  });
