import { Box, Button, Code, Heading, Stack, Text, useToast } from "@chakra-ui/react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { FormValidationBanner } from "../components/FormValidationBanner";
import { Checkbox } from "../components/Checkbox";
import { Radio, RadioGroup } from "../components/Radio";
import { FormField } from "../formik";
import { configureYupLocale } from "../validation/yupLocale";

configureYupLocale();

type DemoValues = {
  dealType: string;
  hasBalcony: boolean;
  acceptTerms: boolean;
};

const demoSchema = Yup.object({
  dealType: Yup.string().required(),
  hasBalcony: Yup.boolean(),
  acceptTerms: Yup.boolean().oneOf([true], "Необходимо принять условия"),
});

const demoInitial: DemoValues = {
  dealType: "",
  hasBalcony: false,
  acceptTerms: false,
};

/**
 * Minimal example: Radio + Checkbox without manual onChange/onBlur handlers.
 */
export function FormikBindingDemo() {
  const toast = useToast();

  return (
    <Box>
      <Heading size="md" mb={2}>
        Демо: привязка Radio и Checkbox к Formik
      </Heading>
      <Text fontSize="sm" color="gray.600" mb={4}>
        Поля оборачиваются в <Code>&lt;FormField name=&quot;...&quot;&gt;</Code> — обработчики
        событий не прописываются вручную.
      </Text>
      <Formik<DemoValues>
        initialValues={demoInitial}
        validationSchema={demoSchema}
        onSubmit={(values) => {
          toast({
            title: "Демо отправлено",
            description: JSON.stringify(values),
            status: "success",
            duration: 5000,
            isClosable: true,
            position: "top",
          });
          console.info("[FormikBindingDemo] submitted:", values);
        }}
      >
        {({ values }) => (
          <Form>
            <Stack spacing={4}>
              <FormField name="dealType">
                <RadioGroup legend="Тип сделки">
                  <Radio value="sale" label="Продажа" />
                  <Radio value="rent" label="Аренда" />
                </RadioGroup>
              </FormField>

              <FormField name="hasBalcony">
                <Checkbox label="Есть балкон" />
              </FormField>

              <FormField name="acceptTerms">
                <Checkbox label="Принимаю условия" />
              </FormField>

              <Code fontSize="xs" whiteSpace="pre">
                {JSON.stringify(values, null, 2)}
              </Code>

              <FormValidationBanner />

              <Button type="submit" colorScheme="blue" alignSelf="flex-start">
                Отправить демо
              </Button>
            </Stack>
          </Form>
        )}
      </Formik>
    </Box>
  );
}
