import { FormControl, FormErrorMessage, FormLabel, Input } from "@chakra-ui/react";
import { useFormikControl } from "../formik";

type TextInputProps = {
  label: string;
  placeholder?: string;
};

export function TextInput({ label, placeholder }: TextInputProps) {
  const { field, fieldMeta } = useFormikControl<string>();

  return (
    <FormControl isInvalid={fieldMeta.invalid} isRequired>
      <FormLabel>{label}</FormLabel>
      <Input
        name={field.name}
        onBlur={field.onBlur}
        onChange={field.onChange}
        placeholder={placeholder}
        value={String(field.value ?? "")}
      />
      {fieldMeta.error && <FormErrorMessage>{fieldMeta.error}</FormErrorMessage>}
    </FormControl>
  );
}
