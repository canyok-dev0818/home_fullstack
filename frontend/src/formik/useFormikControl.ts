import { useField } from "formik";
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

  const fieldMeta: FieldMeta = {
    error: meta.touched && meta.error ? meta.error : undefined,
    touched: meta.touched,
    invalid: Boolean(meta.touched && meta.error),
  };

  return { field, meta, helpers, fieldMeta, name };
}
