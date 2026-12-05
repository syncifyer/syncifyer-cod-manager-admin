interface RadioMarkProps {
  checked: boolean;
  disabled?: boolean;
}

/** The radio circle shared by FormRadioGroup and FormRadioCards (primary outline + primary dot). */
const RadioMark = ({ checked, disabled }: RadioMarkProps) => {
  return (
    <span
      aria-hidden="true"
      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.5px] border-solid bg-white ${
        disabled ? "border-input-border" : "border-radio"
      }`}
    >
      {checked && (
        <span className={`h-2 w-2 rounded-full ${disabled ? "bg-input-border" : "bg-radio"}`} />
      )}
    </span>
  );
};

export default RadioMark;
