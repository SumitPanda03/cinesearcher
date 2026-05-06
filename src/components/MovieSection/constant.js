import dayjs from "dayjs";
import { t } from "i18next";
import * as yup from "yup";

export const DEFAULT_PAGE_SIZE = 10;

export const DEFAULT_PAGE_INDEX = 1;

export const YEAR_INPUT_VALIDATION_SCHEMA = yup
  .number()
  .min(1900, t("movie.filter.yearErrorMin"))
  .max(dayjs().year(), t("movie.filter.yearErrorMax"))
  .nullable();
