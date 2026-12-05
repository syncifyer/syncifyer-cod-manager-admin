import axios, { AxiosError } from "axios";
import { appConfig, isEmbedded, standaloneAuth } from "src/config/appConfig";
import { mockAdapter } from "src/api/mockAdapter";
import { __ } from "src/i18n";
import { showSnackbarMessage } from "src/services/snackBarService";

/** WordPress REST error body: { code, message, data: { status } }. */
interface WpErrorResponse {
  code?: string;
  message?: string;
}

const baseURL = appConfig.api_mode === "cloud" ? appConfig.cloud_api_url : appConfig.rest_url;

const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  // Inside wp-admin the logged-in cookie + X-WP-Nonce authenticate the request.
  withCredentials: isEmbedded && appConfig.api_mode === "wp",
  auth: standaloneAuth,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  // Standalone dev without WordPress: answer requests with demo data.
  ...(appConfig.api_mode === "mock" ? { adapter: mockAdapter } : {}),
});

apiClient.interceptors.request.use((config) => {
  if (appConfig.api_mode === "wp" && appConfig.nonce) {
    config.headers.set("X-WP-Nonce", appConfig.nonce);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<WpErrorResponse>) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const data = error.response?.data;
    let errMsg: string;

    if (!navigator.onLine) {
      errMsg = __(
        "No internet connection. Please check your network and try again.",
        "syncifyer-cod-manager",
      );
    } else if (data?.code === "rest_cookie_invalid_nonce") {
      errMsg = __(
        "Your session has expired. Please reload the page.",
        "syncifyer-cod-manager",
      );
    } else if (error.response?.status === 401 || error.response?.status === 403) {
      errMsg = __("You are not allowed to do this.", "syncifyer-cod-manager");
    } else {
      errMsg =
        data?.message ||
        __("Something went wrong. Please try again.", "syncifyer-cod-manager");
    }

    showSnackbarMessage(errMsg, "error");
    return Promise.reject(error);
  },
);

export default apiClient;
