import { FormGroupWrapper, FormSwitch } from "src/components";
import { __ } from "src/i18n";

const RulesToggleSection = () => {
  return (
    <FormGroupWrapper
      icon="rule"
      title={__("COD Rules", "syncifyer-cod-manager")}
      description={__(
        "Show or hide cash on delivery based on cart total, products, categories, shipping and location.",
        "syncifyer-cod-manager",
      )}
    >
      <FormSwitch
        name="enabled"
        label={__("Enable COD rules", "syncifyer-cod-manager")}
        tooltip={__(
          "When off, cash on delivery is shown for every order (no rules are checked).",
          "syncifyer-cod-manager",
        )}
      />
    </FormGroupWrapper>
  );
};

export default RulesToggleSection;
