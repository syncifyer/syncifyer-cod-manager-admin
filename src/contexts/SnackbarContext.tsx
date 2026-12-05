import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import MaterialIcon, { type MaterialIconName } from "src/components/MaterialIcon";
import { __ } from "src/i18n";
import { initializeSnackbarService, type SnackbarSeverity } from "src/services/snackBarService";

interface SnackbarContextProps {
  showMessage: (message: string, severity?: SnackbarSeverity) => void;
}

const SnackbarContext = createContext<SnackbarContextProps | undefined>(undefined);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within a SnackbarProvider");
  }
  return context;
};

const AUTO_HIDE_MS = 3000;

const severityStyles: Record<SnackbarSeverity, { classes: string; icon: MaterialIconName }> = {
  success: { classes: "border-success text-success", icon: "check_circle" },
  error: { classes: "border-danger text-danger", icon: "error" },
  warning: { classes: "border-warning text-warning", icon: "warning" },
  info: { classes: "border-info text-info", icon: "info" },
};

interface SnackbarProviderProps {
  children: ReactNode;
}

export const SnackbarProvider = ({ children }: SnackbarProviderProps) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<SnackbarSeverity>("success");
  const timerRef = useRef<number | undefined>(undefined);

  const handleClose = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setOpen(false);
  }, []);

  const showMessage = useCallback(
    (newMessage: string, newSeverity: SnackbarSeverity = "success") => {
      window.clearTimeout(timerRef.current);
      setMessage(newMessage);
      setSeverity(newSeverity);
      setOpen(true);
      timerRef.current = window.setTimeout(() => setOpen(false), AUTO_HIDE_MS);
    },
    [],
  );

  useEffect(() => {
    initializeSnackbarService(showMessage);
    return () => window.clearTimeout(timerRef.current);
  }, [showMessage]);

  const { classes, icon } = severityStyles[severity] ?? severityStyles.info;

  return (
    <SnackbarContext.Provider value={{ showMessage }}>
      {children}
      {open && (
        <div
          role={severity === "error" ? "alert" : "status"}
          className={`fixed bottom-6 start-1/2 z-snackbar flex max-w-[90vw] -translate-x-1/2 rtl:translate-x-1/2 items-center gap-2 rounded-[10px] border bg-white px-4 py-3 shadow-snackbar ${classes}`}
        >
          <MaterialIcon name={icon} size={20} />
          <span className="text-sm">{message}</span>
          <button
            type="button"
            onClick={handleClose}
            aria-label={__("Close", "syncifyer-cod-manager")}
            className="ms-2 flex cursor-pointer items-center border-0 bg-transparent p-0 text-content"
          >
            <MaterialIcon name="close" size={18} />
          </button>
        </div>
      )}
    </SnackbarContext.Provider>
  );
};

export { SnackbarContext };
