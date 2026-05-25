import * as Yup from "yup";
import "./moreThanSumOfFields";

export type ListingFormValues = {
  name: string;
  address: string;
  floor: number | "";
  totalFloors: number | "";
  square: number | "";
  livingSquare: number | "";
  kitchenSquare: number | "";
};

const requiredInt = () =>
  Yup.number()
    .transform((value, original) => (original === "" ? undefined : value))
    .typeError("Поле обязательно для заполнения")
    .required();

export const listingSchema: Yup.ObjectSchema<ListingFormValues> = Yup.object({
  name: Yup.string().required(),
  address: Yup.string().required(),
  totalFloors: requiredInt().min(3).max(200),
  floor: requiredInt()
    .min(-1)
    .when("totalFloors", ([totalFloors], schema) =>
      typeof totalFloors === "number" && !Number.isNaN(totalFloors)
        ? schema.max(totalFloors)
        : schema,
    ),
  livingSquare: requiredInt().min(0),
  kitchenSquare: requiredInt().min(0),
  square: requiredInt()
    .min(0)
    .max(400)
    .moreThanSumOfFields(
      ["kitchenSquare", "livingSquare"],
      "Общая площадь должна быть больше суммы жилой площади и площади кухни",
    ),
});

export const listingInitialValues: ListingFormValues = {
  name: "",
  address: "",
  floor: "",
  totalFloors: "",
  square: "",
  livingSquare: "",
  kitchenSquare: "",
};
