import { Alert, AlertDescription, AlertIcon } from "@chakra-ui/react";
import { useFormikContext } from "formik";

/** Shown after a failed submit so the user sees that something happened. */
export function FormValidationBanner() {
  const { submitCount, isValid, isSubmitting } = useFormikContext();

  if (submitCount === 0 || isValid || isSubmitting) {
    return null;
  }

  return (
    <Alert status="error" borderRadius="md">
      <AlertIcon />
      <AlertDescription>
        Проверьте поля ниже — под ними показаны сообщения об ошибках.
      </AlertDescription>
    </Alert>
  );
}
