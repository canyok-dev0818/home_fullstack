import { Checkbox as ChakraCheckbox, FormControl, FormErrorMessage } from "@chakra-ui/react";
import { useFormikControl } from "../formik";

type CheckboxProps = {
  label: string;
};

/**
 * Boolean checkbox bound to Formik via parent `<FormField name="...">`.
 */
export function Checkbox({ label }: CheckboxProps) {
  const { field, helpers, fieldMeta } = useFormikControl<boolean>();

  return (
    <FormControl isInvalid={fieldMeta.invalid}>
      <ChakraCheckbox
        name={field.name}
        isChecked={Boolean(field.value)}
        onChange={(e) => helpers.setValue(e.target.checked)}
        onBlur={field.onBlur}
      >
        {label}
      </ChakraCheckbox>
      {fieldMeta.error && <FormErrorMessage>{fieldMeta.error}</FormErrorMessage>}
    </FormControl>
  );
}
