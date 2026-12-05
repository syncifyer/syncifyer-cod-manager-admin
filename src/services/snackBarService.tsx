export type SnackbarSeverity = "error" | "warning" | "info" | "success";

type ShowMessageFunction = (message: string, severity?: SnackbarSeverity) => void;

let showMessageFunction: ShowMessageFunction | undefined;

/** Called once by SnackbarProvider so non-React code (axiosClient) can show messages. */
export const initializeSnackbarService = (showMessage: ShowMessageFunction) => {
  showMessageFunction = showMessage;
};

export const showSnackbarMessage = (message: string, severity: SnackbarSeverity = "info") => {
  if (showMessageFunction) {
    showMessageFunction(message, severity);
  } else {
    console.error("Snackbar function not initialized");
  }
};
