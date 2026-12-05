import { FormGroupWrapper, FormInput, FormSwitch } from "src/components";
import { __ } from "src/i18n";

const RuleDetailsSection = () => {
  return (
    <FormGroupWrapper
      icon="edit"
      title={__("Rule details", "syncifyer-cod-manager")}
      description={__("A name to find the rule in your list.", "syncifyer-cod-manager")}
    >
      <FormInput
        name="rule.name"
        label={__("Rule name", "syncifyer-cod-manager")}
        tooltip={__("Only you see this name, for example “No COD above $300”.", "syncifyer-cod-manager")}
        placeholder={__("e.g. No COD above $300", "syncifyer-cod-manager")}
        maxLength={100}
        required
      />
      <FormSwitch
        name="rule.enabled"
        label={__("Rule is active", "syncifyer-cod-manager")}
        tooltip={__("Inactive rules are kept but not checked at checkout.", "syncifyer-cod-manager")}
      />
    </FormGroupWrapper>
  );
};

export default RuleDetailsSection;
