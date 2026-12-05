import { useFormik } from "formik";
import { useState } from "react";
import type { AnyObjectSchema } from "yup";
import { ApiEndpoints } from "src/config/apiEndpoints";
import { defaultSettings } from "src/config/defaultSettings";
import { useApiRequest } from "src/hooks/useApiRequest";
import { useUnsavedChangesWarning } from "src/hooks/useUnsavedChangesWarning";
import { __ } from "src/i18n";
import { showSnackbarMessage } from "src/services/snackBarService";
import type { Settings, SettingsSection } from "src/types/settings";

/** Picks the sections from the API response, filling any missing value with the default. */
const pickSections = <K extends SettingsSection>(
  settings: Partial<Settings> | null | undefined,
  sections: readonly K[],
) =>
  Object.fromEntries(
    sections.map((section) => [
      section,
      { ...defaultSettings[section], ...(settings?.[section] ?? {}) },
    ]),
  ) as Pick<Settings, K>;

/**
 * Loads GET /settings, edits only the given sections in a formik form and saves them with
 * POST /settings (the server merges partial updates). Used by every settings page.
 */
export const useSettingsForm = <K extends SettingsSection>(
  sections: readonly K[],
  validationSchema?: AnyObjectSchema,
) => {
  const [initialValues, setInitialValues] = useState<Pick<Settings, K> | null>(null);

  const [loadFailed, setLoadFailed] = useState(false);

  const { loading, refetch: reloadSettings } = useApiRequest<Settings>({
    url: ApiEndpoints.settings,
    method: "GET",
    onSuccess: (settings) => {
      setLoadFailed(false);
      setInitialValues(pickSections(settings, sections));
    },
    // Never show the form with fake defaults when loading failed (saving would overwrite real data).
    onError: () => setLoadFailed(true),
  });

  const { loading: saving, refetch: saveSettings } = useApiRequest<Settings>({
    url: ApiEndpoints.settings,
    method: "POST",
    skip: true,
  });

  const formik = useFormik<Pick<Settings, K>>({
    initialValues: initialValues ?? ({} as Pick<Settings, K>),
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      const saved = await saveSettings({ data: values });
      if (saved) {
        setInitialValues(pickSections(saved, sections));
        showSnackbarMessage(__("Settings saved.", "syncifyer-cod-manager"), "success");
      }
    },
  });

  useUnsavedChangesWarning(formik.dirty);

  // Formik copies new initialValues into formik.values in an effect (after render), so wait
  // until formik.values really contains the loaded sections before rendering the form.
  const ready = !!initialValues && sections.every((section) => formik.values?.[section] !== undefined);

  return {
    formik,
    loading: !loadFailed && (loading || !ready),
    saving,
    loadFailed,
    reload: () => {
      setLoadFailed(false);
      void reloadSettings();
    },
  };
};
