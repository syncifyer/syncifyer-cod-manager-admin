import { FormGroupWrapper, FormSwitch } from "src/components";
import { __ } from "src/i18n";

const AdvancedSettings = () => {
  return (
    <FormGroupWrapper
      icon="build"
      title={__("Advanced", "syncifyer-cod-manager")}
      description={__("Troubleshooting and data removal.", "syncifyer-cod-manager")}
      note={__(
        "Deleting plugin data removes all plugin settings and rules. Orders are never deleted.",
        "syncifyer-cod-manager",
      )}
    >
      <FormSwitch
        name="advanced.debug"
        label={__("Debug logging", "syncifyer-cod-manager")}
        tooltip={__(
          "Writes details to WooCommerce › Status › Logs. Turn on only when troubleshooting.",
          "syncifyer-cod-manager",
        )}
      />
      <FormSwitch
        name="advanced.delete_on_remove"
        label={__("Delete all plugin data when the plugin is deleted", "syncifyer-cod-manager")}
        tooltip={__(
          "If off, your settings stay in the database after deleting the plugin.",
          "syncifyer-cod-manager",
        )}
      />
    </FormGroupWrapper>
  );
};

export default AdvancedSettings;
