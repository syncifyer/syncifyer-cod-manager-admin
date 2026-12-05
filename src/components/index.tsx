import { lazy } from "react";
import WithSuspense from "src/components/popups/WithSuspence";

// Form controls (bound to formik by `name`)
export const FormInput = WithSuspense(lazy(() => import("src/components/form/FormInput")));
export const FormSelect = WithSuspense(lazy(() => import("src/components/form/FormSelect")));
export const FormTextarea = WithSuspense(lazy(() => import("src/components/form/FormTextarea")));
export const FormRadioGroup = WithSuspense(
  lazy(() => import("src/components/form/FormRadioGroup")),
);
export const FormRadioCards = WithSuspense(
  lazy(() => import("src/components/form/FormRadioCards")),
);
export const FormSwitch = WithSuspense(lazy(() => import("src/components/form/FormSwitch")));
export const FormMultiSelect = WithSuspense(
  lazy(() => import("src/components/form/FormMultiSelect")),
);
export const FormTagsInput = WithSuspense(lazy(() => import("src/components/form/FormTagsInput")));
export const IosSwitch = WithSuspense(lazy(() => import("src/components/form/IosSwitch")));

// Layout & display
export const PrimaryBtn = WithSuspense(lazy(() => import("src/components/PrimaryBtn")));
export const PrimaryHeading = WithSuspense(lazy(() => import("src/components/PrimaryHeading")));
export const FormGroupWrapper = WithSuspense(lazy(() => import("src/components/FormGroupWrapper")));
export const FieldGrid = WithSuspense(lazy(() => import("src/components/FieldGrid")));
export const FieldRow = WithSuspense(lazy(() => import("src/components/FieldRow")));
export const DependentFields = WithSuspense(
  lazy(() => import("src/components/DependentFields")),
);
export const ReadOnlyField = WithSuspense(lazy(() => import("src/components/ReadOnlyField")));
export const InfoTooltip = WithSuspense(lazy(() => import("src/components/InfoTooltip")));
export const CustomChip = WithSuspense(lazy(() => import("src/components/CustomChip")));
export const CustomAlert = WithSuspense(lazy(() => import("src/components/CustomAlert")));
export const Chip = WithSuspense(lazy(() => import("src/components/Chip")));
export const IconButton = WithSuspense(lazy(() => import("src/components/IconButton")));
export const ConfirmDialog = WithSuspense(lazy(() => import("src/components/popups/ConfirmDialog")));
