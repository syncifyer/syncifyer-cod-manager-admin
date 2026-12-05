import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import type { AxiosRequestConfig, Method } from "axios";
import apiClient from "src/api/axiosClient";

interface UseApiRequestOptions<T> {
  url?: string;
  method?: Method;
  params?: Record<string, unknown>;
  data?: unknown;
  triggerDeps?: unknown[];
  skip?: boolean;
  headers?: Record<string, string>;
  onSuccess?: (data: T) => void;
  onError?: (error: unknown) => void;
}

interface RequestOverride {
  params?: Record<string, unknown>;
  data?: unknown;
  headers?: Record<string, string>;
  url?: string;
}

/**
 * Every API call goes through this hook (same API as the reference project).
 * - Runs on mount and whenever triggerDeps change, unless `skip` is true.
 * - `refetch(override)` runs it manually (e.g. form submit) and returns the data.
 */
export const useApiRequest = <T = unknown,>({
  url,
  method = "GET",
  params,
  data,
  triggerDeps = [],
  skip = false,
  headers,
  onSuccess,
  onError,
}: UseApiRequestOptions<T>) => {
  const [response, setResponse] = useState<T | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(!skip);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(
    async (override?: RequestOverride): Promise<T | undefined> => {
      setLoading(true);
      setError(null);
      controllerRef.current = new AbortController();

      const config: AxiosRequestConfig = {
        url: override?.url ?? url,
        method,
        params: override?.params ?? params,
        data: override?.data ?? data,
        headers: override?.headers ?? headers,
        signal: controllerRef.current.signal,
      };

      try {
        const res = await apiClient.request<T>(config);
        setResponse(res.data);
        onSuccess?.(res.data);
        return res.data;
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err);
          onError?.(err);
        }
        return undefined;
      } finally {
        setLoading(false);
      }
    },
    [url, method, headers, params, data, onSuccess, onError],
  );

  useEffect(() => {
    if (skip) setLoading(false);
    if (!skip) fetchData();
    return () => {
      controllerRef.current?.abort();
    };
    // Runs only when triggerDeps change (same behaviour as the reference project).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...triggerDeps]);

  return { response, error, loading, refetch: fetchData };
};
