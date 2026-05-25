import * as Yup from "yup";

/** Global validation messages — no need to repeat per field. */
export function configureYupLocale(): void {
  Yup.setLocale({
    mixed: {
      required: "Поле обязательно для заполнения",
    },
    number: {
      min: ({ min }) => `Значение не может быть меньше ${min}`,
      max: ({ max }) => `Значение не может быть больше ${max}`,
    },
  });
}
