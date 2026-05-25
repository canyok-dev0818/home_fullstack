import { FormControl, FormErrorMessage, FormLabel, Input } from "@chakra-ui/react";
import { useFormikControl } from "../formik";

type NumberInputProps = {
  label: string;
};

export function NumberInput({ label }: NumberInputProps) {
  const { field, helpers, fieldMeta } = useFormikControl<number | "">();

  return (
    <FormControl isInvalid={fieldMeta.invalid} isRequired>
      <FormLabel>{label}</FormLabel>
      <Input
        name={field.name}
        type="number"
        onBlur={field.onBlur}
        value={
          field.value === "" || field.value == null
            ? ""
            : Number(field.value)
        }
        onChange={(e) => {
          const raw = e.target.value;
          helpers.setValue(raw === "" ? "" : Number(raw));
        }}
      />
      {fieldMeta.error && <FormErrorMessage>{fieldMeta.error}</FormErrorMessage>}
    </FormControl>
  );
}
