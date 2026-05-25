import { Box, Container, Divider, Heading, Stack, Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { FormikBindingDemo } from "./forms/FormikBindingDemo";
import { ListingForm } from "./forms/ListingForm";

export function App() {
  return (
    <Box minH="100vh" bg="gray.50" py={8}>
      <Container maxW="container.md">
        <Heading mb={6}>HomeOffer — сервис объявлений о недвижимости</Heading>
        <Tabs variant="enclosed" colorScheme="teal">
          <TabList>
            <Tab>Форма объявления</Tab>
            <Tab>Formik: Radio / Checkbox</Tab>
          </TabList>
          <TabPanels>
            <TabPanel px={0}>
              <Box bg="white" p={6} borderRadius="lg" shadow="sm">
                <ListingForm />
              </Box>
            </TabPanel>
            <TabPanel px={0}>
              <Box bg="white" p={6} borderRadius="lg" shadow="sm">
                <FormikBindingDemo />
              </Box>
            </TabPanel>
          </TabPanels>
        </Tabs>
        <Divider my={8} />
        <Stack fontSize="sm" color="gray.600" spacing={1}>
          <Box>Часть 1 тестового задания: Formik + Yup + Chakra UI</Box>
          <Box>Часть 2: FastAPI + RabbitMQ + Selenium — см. README в корне репозитория</Box>
        </Stack>
      </Container>
    </Box>
  );
}
