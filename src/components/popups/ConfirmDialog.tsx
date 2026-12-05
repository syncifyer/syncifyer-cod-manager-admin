import { useEffect, useRef } from "react";
import MaterialIcon from "src/components/MaterialIcon";
import PrimaryBtn from "src/components/PrimaryBtn";
import { __ } from "src/i18n";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message?: string;
  confirmText?: string;
  /** Red confirm button (e.g. delete). */
  danger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/** "Are you sure?" dialog (like the reference's ModalConfirmation). Escape / backdrop closes it. */
const ConfirmDialog = ({ open, title, message, confirmText, danger = false, onConfirm, onClose }: ConfirmDialogProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event?.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-tooltip flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="syncod-confirm-title"
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-tooltip"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              danger ? "bg-danger-soft text-danger" : "bg-warning-soft text-warning"
            }`}
          >
            <MaterialIcon name="warning" size={22} />
          </span>
          <div>
            <h3 id="syncod-confirm-title" className="m-0 p-0 text-base font-semibold text-content-heading">
              {title}
            </h3>
            {message && <p className="m-0 mt-1 text-sm text-content-muted">{message}</p>}
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <PrimaryBtn ref={cancelRef} variant="outlined" onClick={onClose}>
            {__("Cancel", "syncifyer-cod-manager")}
          </PrimaryBtn>
          <PrimaryBtn color={danger ? "error" : "primary"} onClick={onConfirm}>
            {confirmText ?? __("Confirm", "syncifyer-cod-manager")}
          </PrimaryBtn>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
