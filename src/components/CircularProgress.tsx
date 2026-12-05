import { __ } from "src/i18n";

interface CircularProgressProps {
  size?: number;
  classes?: string;
}

const CircularProgress = ({ size = 25, classes }: CircularProgressProps) => {
  return (
    <span role="status" className={`inline-flex ${classes ?? ""}`}>
      <span
        aria-hidden="true"
        className="inline-block animate-spin rounded-full border-2 border-current border-t-transparent"
        style={{ width: size, height: size }}
      />
      <span className="sr-only">{__("Loading…", "syncifyer-cod-manager")}</span>
    </span>
  );
};

export default CircularProgress;
