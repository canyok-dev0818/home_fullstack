import { Radio as ChakraRadio, FormControl, FormErrorMessage, FormLabel, Stack } from "@chakra-ui/react";
import { useFormikControl } from "../formik";

type RadioProps = {
  value: string;
  label: string;
};

/**
 * Radio option bound to Formik via parent `<FormField name="...">`.
 * No manual onChange/onBlur — only `value` and `label`.
 */
export function Radio({ value, label }: RadioProps) {
  const { field, helpers } = useFormikControl<string>(value);
  const checked = field.value === value;

  return (
    <ChakraRadio
      value={value}
      isChecked={checked}
      onChange={() => helpers.setValue(value)}
      onBlur={field.onBlur}
      name={field.name}
    >
      {label}
    </ChakraRadio>
  );
}

type RadioGroupProps = {
  legend: string;
  children: React.ReactNode;
};

export function RadioGroup({ legend, children }: RadioGroupProps) {
  const { fieldMeta } = useFormikControl();

  return (
    <FormControl isInvalid={fieldMeta.invalid} as="fieldset">
      <FormLabel as="legend">{legend}</FormLabel>
      <Stack direction="row" spacing={4}>
        {children}
      </Stack>
      {fieldMeta.error && <FormErrorMessage>{fieldMeta.error}</FormErrorMessage>}
    </FormControl>
  );
}
