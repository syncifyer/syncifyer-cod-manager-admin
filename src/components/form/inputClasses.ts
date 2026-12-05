/** One look for FormInput, FormSelect and FormTextarea. Change it here → changes everywhere. */
export const inputClasses = (hasError: boolean) =>
  `block w-full rounded-md border border-solid bg-white text-sm text-content placeholder:text-sm placeholder:text-placeholder focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:bg-input-disabled disabled:text-content ${
    hasError ? "border-danger" : "border-input-border"
  }`;

/** Height of single-line controls (input, select). */
export const controlHeight = "h-10";
