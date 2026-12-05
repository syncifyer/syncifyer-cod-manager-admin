import { useField } from "formik";
import CustomLabel from "src/components/CustomLabel";
import HelperText from "src/components/HelperText";
import IosSwitch from "src/components/form/IosSwitch";

interface FormSwitchProps {
  /** Formik field path of a boolean setting, e.g. "fee.enabled". */
  name: string;
  label: string;
  /** Help text in an ⓘ tooltip next to the label. */
  tooltip?: string;
  helperText?: string;
  disabled?: boolean;
}

/**
 * Toggle for every Yes/No setting: switch + label (with ⓘ tooltip) on one line.
 * Fields that depend on this toggle are HIDDEN while it is off (never disabled).
 */
const FormSwitch = ({ name, label, tooltip, helperText, disabled }: FormSwitchProps) => {
  const [field, , helpers] = useField<boolean>(name);
  const helpId = helperText ? `${name}-help` : undefined;

  return (
    <div>
      <div className="flex items-center gap-3">
        <IosSwitch
          id={name}
          checked={!!field?.value}
          onChange={(checked) => helpers.setValue(checked)}
          disabled={disabled}
          ariaDescribedBy={helpId}
        />
        <CustomLabel text={label} tooltip={tooltip} htmlFor={name} inline clickable={!disabled} />
      </div>
      {helperText && (
        <HelperText id={helpId} classes="ms-[54px]">
          {helperText}
        </HelperText>
      )}
    </div>
  );
};

export default FormSwitch;
