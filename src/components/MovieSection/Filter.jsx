import { useState } from "react";

import { isNotEmpty } from "neetocist";
import { Close } from "neetoicons";
import { Button, Checkbox, Input, Typography } from "neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";
import TranslatedValues from "src/common/TranslatedValues";

import { YEAR_INPUT_VALIDATION_SCHEMA } from "./constant";

const Filter = ({
  setShowFilters,
  filters,
  yearInput,
  setYearInput,
  handleFilterChange,
}) => {
  const { t } = useTranslation();

  const [yearError, setYearError] = useState("");

  const yearSchema = YEAR_INPUT_VALIDATION_SCHEMA;

  const validateYear = async value => {
    if (isEmpty(value.trim())) {
      setYearError("");

      return false;
    }

    try {
      await yearSchema.validate(value);
      setYearError("");

      return true;
    } catch (error) {
      setYearError(error.message);

      return false;
    }
  };

  const handleYearChange = async value => {
    setYearInput(value);

    if (isEmpty(value.trim())) {
      setYearError("");
      handleFilterChange({ ...filters, year: "" });

      return;
    }

    if (await validateYear(value)) {
      handleFilterChange({ ...filters, year: value });
    }
  };

  const handleTypeChange = (type, checked) => {
    const newTypes = checked
      ? [...filters.types, type]
      : filters.types.filter(t => t !== type);

    const finalTypes = isNotEmpty(newTypes) ? newTypes : ["movie", "series"];

    handleFilterChange({
      ...filters,
      types: finalTypes,
    });
  };

  return (
    <div className="absolute right-0 top-14 z-10 w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <Button
          className="absolute right-2 top-2 rounded-full p-1 hover:bg-gray-100"
          icon={() => <Close size={16} />}
          style="link"
          onClick={() => setShowFilters(false)}
        />
      </div>
      <div className="mb-4">
        <Typography className="mb-2 block text-sm font-medium text-gray-700">
          {t("movie.filter.year")}
        </Typography>
        <Input
          className="w-full"
          placeholder={t("movie.filter.yearPlaceholder")}
          type="number"
          value={yearInput}
          onChange={({ target: { value } }) => handleYearChange(value)}
        />
        {yearError && (
          <Typography className="mt-1 text-sm text-red-500">
            <TranslatedValues
              components={{ strong: <strong /> }}
              i18nKey="movie.filter.error"
              value={{ yearError }}
            />
          </Typography>
        )}
      </div>
      <div className="mb-4">
        <Typography className="mb-2 block text-sm font-medium text-gray-700">
          {t("movie.filter.type")}
        </Typography>
        <div className="flex items-center justify-center space-y-2">
          <Checkbox
            checked={filters.types.includes("movie")}
            label={t("movie.types.movie")}
            name="type"
            value="movie"
            onChange={event => handleTypeChange("movie", event.target.checked)}
          />
          <Checkbox
            checked={filters.types.includes("series")}
            label={t("movie.types.series")}
            name="type"
            value="series"
            onChange={event => handleTypeChange("series", event.target.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;
