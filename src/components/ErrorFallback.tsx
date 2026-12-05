import CustomAlert from "src/components/CustomAlert";
import PrimaryBtn from "src/components/PrimaryBtn";
import { __ } from "src/i18n";

interface ErrorFallbackProps {
  /** "page" = one screen crashed (menu still works), "app" = the whole app crashed. */
  level?: "page" | "app";
  onRetry?: () => void;
}

/** Shown by ErrorBoundary instead of a crashed screen. */
const ErrorFallback = ({ level = "page", onRetry }: ErrorFallbackProps) => {
  return (
    <div className={level === "app" ? "mx-auto max-w-6xl py-5 pe-5" : ""}>
      <CustomAlert
        type="error"
        title={
          level === "app"
            ? __("Syncifyer COD Manager could not be displayed.", "syncifyer-cod-manager")
            : __("Something went wrong on this page.", "syncifyer-cod-manager")
        }
        action={
          <div className="flex flex-wrap gap-2">
            {onRetry && (
              <PrimaryBtn variant="outlined" onClick={onRetry}>
                {__("Try again", "syncifyer-cod-manager")}
              </PrimaryBtn>
            )}
            <PrimaryBtn onClick={() => window.location.reload()}>
              {__("Reload page", "syncifyer-cod-manager")}
            </PrimaryBtn>
          </div>
        }
      >
        {__(
          "Your saved settings are safe. Try again, reload the page, or open another section from the menu.",
          "syncifyer-cod-manager",
        )}
      </CustomAlert>
    </div>
  );
};

export default ErrorFallback;
