import { Form, FormikProvider, type FormikProps } from "formik";
import type { ComponentProps, ReactNode } from "react";
import CustomAlert from "src/components/CustomAlert";
import PageLoading from "src/components/PageLoading";
import PrimaryBtn from "src/components/PrimaryBtn";
import PrimaryHeading from "src/components/PrimaryHeading";
import SaveBar from "src/components/SaveBar";
import { __ } from "src/i18n";

interface SettingsFormLayoutProps<T> {
  title: string;
  description?: string;
  /** Back link and header buttons (see PrimaryHeading). */
  back?: ComponentProps<typeof PrimaryHeading>["back"];
  actions?: ReactNode;
  formik: FormikProps<T>;
  loading: boolean;
  saving: boolean;
  /** Loading the settings failed: show an error with a retry button instead of the form. */
  loadFailed?: boolean;
  onRetry?: () => void;
  children: ReactNode;
}

/** Heading + loading state + formik form + Save bar, shared by every settings page. */
const SettingsFormLayout = <T,>({
  title,
  description,
  back,
  actions,
  formik,
  loading,
  saving,
  loadFailed = false,
  onRetry,
  children,
}: SettingsFormLayoutProps<T>) => {
  if (loadFailed) {
    return (
      <>
        <PrimaryHeading title={title} description={description} back={back} actions={actions} />
        <CustomAlert
          type="error"
          title={__("Settings could not be loaded.", "syncifyer-cod-manager")}
          action={
            onRetry && (
              <PrimaryBtn variant="outlined" onClick={onRetry}>
                {__("Try again", "syncifyer-cod-manager")}
              </PrimaryBtn>
            )
          }
        >
          {__("Please check your connection and try again.", "syncifyer-cod-manager")}
        </CustomAlert>
      </>
    );
  }

  return (
    <>
      <PrimaryHeading title={title} description={description} back={back} actions={actions} />
      {loading ? (
        <PageLoading />
      ) : (
        <FormikProvider value={formik}>
          <Form noValidate>
            {children}
            <SaveBar
              isDirty={formik.dirty}
              saving={saving}
              onSave={() => void formik.submitForm()}
              onDiscard={() => formik.resetForm()}
            />
          </Form>
        </FormikProvider>
      )}
    </>
  );
};

export default SettingsFormLayout;
