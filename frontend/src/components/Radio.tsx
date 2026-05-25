import {
  Radio as ChakraRadio,
  RadioGroup as ChakraRadioGroup,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Stack,
} from "@chakra-ui/react";
import { useFormikControl } from "../formik";

type RadioProps = {
  value: string;
  label: string;
};

/**
 * Radio option inside `<RadioGroup>`. Value/onChange are managed by the parent group.
 */
export function Radio({ value, label }: RadioProps) {
  return (
    <ChakraRadio value={value}>
      {label}
    </ChakraRadio>
  );
}

type RadioGroupProps = {
  legend: string;
  children: React.ReactNode;
};

export function RadioGroup({ legend, children }: RadioGroupProps) {
  const { field, helpers, fieldMeta } = useFormikControl<string>();

  return (
    <FormControl isInvalid={fieldMeta.invalid} as="fieldset">
      <FormLabel as="legend">{legend}</FormLabel>
      <ChakraRadioGroup
        name={field.name}
        value={field.value != null ? String(field.value) : ""}
        onChange={(next) => helpers.setValue(next)}
        onBlur={field.onBlur}
      >
        <Stack direction="row" spacing={4}>
          {children}
        </Stack>
      </ChakraRadioGroup>
      {fieldMeta.error && <FormErrorMessage>{fieldMeta.error}</FormErrorMessage>}
    </FormControl>
  );
}
