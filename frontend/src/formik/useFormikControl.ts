import { useField, useFormikContext } from "formik";
import { useFormFieldName } from "./FormFieldContext";

type FieldMeta = {
  error?: string;
  touched: boolean;
  invalid: boolean;
};

/** Shared Formik wiring for custom inputs inside `<FormField>`. */
export function useFormikControl<TValue = unknown>(_optionValue?: TValue) {
  const name = useFormFieldName();
  const [field, meta, helpers] = useField<TValue | boolean | string | number>(name);
  const { submitCount } = useFormikContext();
  const showError = Boolean(meta.error && (meta.touched || submitCount > 0));

  const fieldMeta: FieldMeta = {
    error: showError ? meta.error : undefined,
    touched: meta.touched,
    invalid: showError,
  };

  return { field, meta, helpers, fieldMeta, name, submitCount };
}
