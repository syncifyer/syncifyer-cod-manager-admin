import type materialIcons from "src/config/materialIcons.json";

/** Only icons listed in src/config/materialIcons.json exist in the bundled font. */
export type MaterialIconName = (typeof materialIcons)[number];

interface MaterialIconProps {
  name: MaterialIconName;
  size?: number;
  filled?: boolean;
  classes?: string;
  /** Accessible name. Omit for decorative icons. */
  title?: string;
}

/** Google Material Symbols (https://fonts.google.com/icons), outlined style. */
const MaterialIcon = ({ name, size = 20, filled = false, classes, title }: MaterialIconProps) => {
  return (
    <span
      className={`material-symbols-outlined ${classes ?? ""}`}
      style={{
        fontSize: `${size}px`,
        ...(filled ? { fontVariationSettings: "'FILL' 1" } : {}),
      }}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      {name}
    </span>
  );
};

export default MaterialIcon;
