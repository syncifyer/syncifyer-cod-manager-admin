import { FormGroupWrapper, FormTextarea } from "src/components";
import { __ } from "src/i18n";

const RuleMessageSection = () => {
  return (
    <FormGroupWrapper
      icon="chat"
      title={__("Message to customer", "syncifyer-cod-manager")}
      description={__(
        "Shown above the payment methods when this rule hides Cash on delivery.",
        "syncifyer-cod-manager",
      )}
    >
      <FormTextarea
        name="rule.message"
        rows={3}
        maxLength={500}
        label={__("Message", "syncifyer-cod-manager")}
        tooltip={__("Leave empty to hide COD without a message.", "syncifyer-cod-manager")}
        placeholder={__("e.g. Cash on Delivery is available for orders up to $300.", "syncifyer-cod-manager")}
      />
    </FormGroupWrapper>
  );
};

export default RuleMessageSection;
