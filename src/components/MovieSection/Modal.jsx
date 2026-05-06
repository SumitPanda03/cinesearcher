import { useShowMovie } from "hooks/reactQuery/useMoviesApi";
import { Button, Modal as ModalUI, Tag, Typography } from "neetoui";
import { equals } from "ramda";
import { useTranslation } from "react-i18next";
import { useMediaQuery } from "react-responsive";
import { PageLoader } from "src/common/PageLoader";
import TranslatedValues from "src/common/TranslatedValues";
import useFavouritesStore from "stores/useFavouritesStore";

import { fallbackImage, getMovieLabels, getFavoriteStarIcon } from "./utils";

const Modal = ({ imdbId, isOpen, setIsOpen }) => {
  const { t } = useTranslation();

  const {
    data: {
      title,
      genre,
      poster,
      plot,
      director,
      actors,
      boxOffice,
      year,
      runtime,
      language,
      rated,
      imdbRating,
    } = {},
    isLoading,
    error,
  } = useShowMovie(imdbId);

  const { addToFavourites, removeFromFavourites, favourites } =
    useFavouritesStore.pick();

  const isMovieFavourite = favourites.some(movie => equals(movie.id, imdbId));

  const handleFavouriteClick = () => {
    if (isMovieFavourite) {
      removeFromFavourites(imdbId);
    } else {
      addToFavourites({
        id: imdbId,
        title,
        rating: imdbRating,
      });
    }
  };
  const isSmallScreen = useMediaQuery({ query: "(max-width: 750px)" });

  if (isLoading || error) {
    return (
      <ModalUI isOpen={isOpen} size="large" onClose={() => setIsOpen(false)}>
        {isLoading ? (
          <PageLoader />
        ) : (
          <div className="flex h-full items-center justify-center p-10">
            <Typography className="text-red-500">
              {t("movie.search.error")}
            </Typography>
          </div>
        )}
      </ModalUI>
    );
  }

  const movieDetails = getMovieLabels(t, {
    director,
    actors,
    genre,
    year,
    rated,
    runtime,
    language,
    boxOffice,
  });

  return (
    <ModalUI
      isOpen={isOpen}
      {...(isSmallScreen ? {} : { size: "large" })}
      onClose={() => setIsOpen(false)}
    >
      <div className="flex items-center justify-center">
        <div className="mx-auto w-full max-w-md p-6 md:max-w-3xl">
          <div className="mb-6 flex items-center justify-start">
            <div>
              <TranslatedValues
                i18nKey="modal.title"
                value={{ title }}
                components={{
                  typography: <Typography className="font-bold" style="h3" />,
                }}
              />
            </div>
            <div>
              <Button
                className="rounded-full p-2 hover:bg-gray-100"
                style="tertiary"
                tooltipProps={{
                  content: isMovieFavourite
                    ? t("favourites.removeFromFavourites")
                    : t("favourites.addToFavourites"),
                }}
                onClick={handleFavouriteClick}
              >
                {getFavoriteStarIcon(isMovieFavourite)}
              </Button>
            </div>
          </div>
          {genre && (
            <div className="mb-4">
              {genre.split(",").map((genre, imdbId) => (
                <Tag
                  className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-700"
                  key={imdbId}
                  type="solid"
                >
                  <TranslatedValues
                    components={{ strong: <strong /> }}
                    i18nKey="modal.genre"
                    value={{ genre: genre.trim() }}
                  />
                </Tag>
              ))}
            </div>
          )}
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3">
              <img
                alt={t("modal.altText", { title })}
                className="max-h-96 w-full rounded object-contain max-sm:object-none"
                src={fallbackImage(poster)}
              />
            </div>
            <div className="mt-4 md:mt-0 md:w-2/3 md:pl-6">
              <TranslatedValues
                components={{ typography: <Typography className="mb-4" /> }}
                i18nKey="modal.plotHeader"
                value={{ plot }}
              />
              <div className="flex flex-col items-start justify-start gap-2">
                {movieDetails.map(({ label, value }, imdbId) => (
                  <div key={imdbId}>
                    <TranslatedValues
                      components={{ strong: <strong /> }}
                      i18nKey="modal.labelsAndValues"
                      value={{ label, value }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalUI>
  );
};

export default Modal;
