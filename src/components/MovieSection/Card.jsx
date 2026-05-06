import { useState } from "react";

import { capitalize, truncate } from "neetocist";
import { Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";
import TranslatedValues from "src/common/TranslatedValues";
import useHistoryStore from "stores/useHistoryStore";

import Modal from "./Modal";
import { fallbackImage } from "./utils";

const Card = ({ imdbId, poster, title, year, type }) => {
  const [isOpen, setIsOpen] = useState(false);

  const { t } = useTranslation();

  const setHistoryMovie = useHistoryStore.pickFrom();

  const truncatedTitle = truncate(title, 30);

  const handleViewDetails = () => {
    setIsOpen(true);
    setHistoryMovie({ imdbId, title });
  };

  return (
    <div className="relative mr-8 flex h-auto w-full flex-col overflow-hidden rounded-lg border border-[#ddd] bg-white p-4 shadow transition-shadow hover:shadow-lg">
      <div className="mb-4 h-2/3 w-full">
        <img
          alt={t("movie.card.altText", { title })}
          className="h-full w-full"
          src={fallbackImage(poster)}
        />
      </div>
      <div className="mb-4 flex h-12 flex-1 flex-col items-start justify-start">
        <TranslatedValues
          i18nKey="movie.card.title"
          value={{ title: truncatedTitle }}
          components={{
            typography: (
              <Typography className="mb-1 text-xl font-bold sm:text-sm md:text-lg" />
            ),
          }}
        />
        <TranslatedValues
          i18nKey="movie.card.subtitle"
          value={{ type: capitalize(type), year }}
          components={{
            typography: <Typography className="mb-2 text-gray-500" />,
          }}
        />
      </div>
      <div className="mt-4 h-16 md:h-12">
        <Button
          className="absolute bottom-3 left-2 rounded bg-gray-50 px-4 py-2 text-center font-bold text-[#4a90e2]"
          label={t("movie.details.viewDetails")}
          style="link"
          onClick={handleViewDetails}
        />
      </div>
      <Modal {...{ imdbId, isOpen, setIsOpen }} />
    </div>
  );
};

export default Card;
