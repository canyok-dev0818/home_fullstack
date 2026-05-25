import { createContext, useContext } from "react";

const FormFieldContext = createContext<string | undefined>(undefined);

export function FormField({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <FormFieldContext.Provider value={name}>{children}</FormFieldContext.Provider>
  );
}

export function useFormFieldName(): string {
  const name = useContext(FormFieldContext);
  if (!name) {
    throw new Error("Form controls must be wrapped in <FormField name=\"...\" />");
  }
  return name;
}
