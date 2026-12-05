export type RadioValue = string | number | boolean;

export interface RadioOption {
  label: string;
  value: RadioValue;
  /** Only shown by FormRadioCards. */
  description?: string;
  disabled?: boolean;
}
