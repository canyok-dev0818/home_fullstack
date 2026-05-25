import {
  Box,
  Button,
  Code,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  useToast,
} from "@chakra-ui/react";
import { Form, Formik } from "formik";
import { FormValidationBanner } from "../components/FormValidationBanner";
import { NumberInput } from "../components/NumberInput";
import { TextInput } from "../components/TextInput";
import { FormField } from "../formik";
import {
  listingInitialValues,
  listingSchema,
  type ListingFormValues,
} from "../validation/listingSchema";
import { configureYupLocale } from "../validation/yupLocale";

configureYupLocale();

export function ListingForm() {
  const toast = useToast();

  return (
    <Box>
      <Heading size="md" mb={2}>
        Форма объявления о недвижимости
      </Heading>
      <Text fontSize="sm" color="gray.600" mb={4}>
        Валидация: Formik + Yup. Сообщения min/max/required заданы глобально в{" "}
        <Code>yupLocale.ts</Code>.
      </Text>

      <Formik<ListingFormValues>
        initialValues={listingInitialValues}
        validationSchema={listingSchema}
        validateOnBlur
        validateOnChange={false}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          toast({
            title: "Объявление сохранено",
            description: "Данные приняты (демо без отправки на сервер).",
            status: "success",
            duration: 5000,
            isClosable: true,
            position: "top",
          });
          console.info("[ListingForm] submitted:", values);
          setSubmitting(false);
          resetForm();
        }}
      >
        {({ isSubmitting, values }) => (
          <Form>
            <Stack spacing={4}>
              <FormField name="name">
                <TextInput label="Название объекта" placeholder="Квартира в центре" />
              </FormField>

              <FormField name="address">
                <TextInput label="Адрес" placeholder="ул. Примерная, 1" />
              </FormField>

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormField name="totalFloors">
                  <NumberInput label="Количество этажей в доме" />
                </FormField>
                <FormField name="floor">
                  <NumberInput label="Этаж" />
                </FormField>
              </SimpleGrid>

              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                <FormField name="square">
                  <NumberInput label="Площадь (м²)" />
                </FormField>
                <FormField name="livingSquare">
                  <NumberInput label="Жилая площадь (м²)" />
                </FormField>
                <FormField name="kitchenSquare">
                  <NumberInput label="Площадь кухни (м²)" />
                </FormField>
              </SimpleGrid>

              <Code fontSize="xs" whiteSpace="pre" p={2} borderRadius="md">
                {JSON.stringify(values, null, 2)}
              </Code>

              <FormValidationBanner />

              <Button
                type="submit"
                colorScheme="teal"
                isLoading={isSubmitting}
                alignSelf="flex-start"
              >
                Сохранить объявление
              </Button>
            </Stack>
          </Form>
        )}
      </Formik>
    </Box>
  );
}
