/**
 * Design tokens live ONLY here (colours taken from the reference project).
 * Change a token -> it changes everywhere.
 *
 * Scoped to the plugin page: utilities are prefixed with #syncod-admin-root and
 * preflight/container are disabled, so other wp-admin screens are never affected.
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  important: "#syncod-admin-root",
  corePlugins: {
    preflight: false,
    container: false,
  },
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#195279",
          active: "#346487",
          dark: "#144261",
          soft: "#EEF2F5",
          light: "#F6FBFF",
        },
        danger: {
          DEFAULT: "#F2393A",
          dark: "#D92D2E",
          soft: "#DB2E181A",
        },
        success: {
          DEFAULT: "#378359",
          soft: "#3783591A",
        },
        warning: {
          DEFAULT: "#F8BA24",
          soft: "#F8BA241A",
        },
        info: {
          DEFAULT: "#0288D1",
          soft: "#E1F2FB",
        },
        // Text colours = wp-admin (as in the reference screenshots).
        // Measured from the high-resolution reference screenshot.
        content: {
          DEFAULT: "#212529",
          strong: "#000000",
          heading: "#1C1E21",
          value: "#111111",
          muted: "#5E6468",
        },
        placeholder: "#6C6C6C",
        border: "#C6C6C6",
        "group-border": "#1952793A",
        divider: "#E5E7EB",
        disabled: "#F1F1F1",
        "switch-off": "#E9E9EA",
        // Settings sections (see components/FormGroupWrapper.tsx).
        // Measured from the reference screenshots.
        "page-bg": "#EEEEEE",
        card: {
          border: "#E3E8EE",
          header: "#F7F9FB",
          divider: "#EFF1F4",
        },
        "icon-box": "#E8F1F7",
        input: {
          border: "#C6C6C6",
          disabled: "#F1F1F1",
        },
        radio: "#195279",
        // Chips in multi-selects (reference "Select Category").
        chip: "#E5E5E5",
        surface: {
          muted: "#FCFCFC",
          disabled: "#F3F3F3",
        },
      },
      boxShadow: {
        snackbar: "0px 5px 15px #19527914",
        tooltip: "0px 4px 12px rgb(0 0 0 / 0.15)",
      },
      zIndex: {
        snackbar: "100000",
        tooltip: "100001",
      },
    },
  },
  plugins: [],
};
