import * as Yup from "yup";

declare module "yup" {
  interface NumberSchema {
    moreThanSumOfFields(
      fieldNames: string[],
      message?: string,
    ): this;
  }
}

/**
 * Custom Yup rule: value must be strictly greater than the sum of sibling numeric fields.
 *
 * @example Yup.number().moreThanSumOfFields(['kitchenSquare', 'livingSquare'])
 */
Yup.addMethod(
  Yup.number,
  "moreThanSumOfFields",
  function moreThanSumOfFields(
    this: Yup.NumberSchema,
    fieldNames: string[],
    message?: string,
  ) {
    return this.test(
      "more-than-sum-of-fields",
      message ?? "Значение должно быть больше суммы указанных полей",
      function validate(value) {
        if (value == null || Number.isNaN(value)) {
          return true;
        }
        const parent = this.parent as Record<string, unknown>;
        const sum = fieldNames.reduce((acc, key) => {
          const part = Number(parent[key]);
          return acc + (Number.isFinite(part) ? part : 0);
        }, 0);
        return value > sum;
      },
    );
  },
);
