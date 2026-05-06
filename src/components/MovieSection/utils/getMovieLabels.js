export const getMovieLabels = (t, movieData) => {
  const { director, actors, genre, year, rated, runtime, language, boxOffice } =
    movieData;

  return [
    { label: t("movie.details.director"), value: director },
    { label: t("movie.details.cast"), value: actors },
    { label: t("movie.details.genre"), value: genre },
    { label: t("movie.details.releaseDate"), value: year },
    { label: t("common.rating"), value: rated },
    { label: t("movie.details.runtime"), value: runtime },
    { label: t("movie.details.language"), value: language },
    ...(boxOffice && boxOffice !== "N/A"
      ? [{ label: t("movie.details.boxOffice"), value: boxOffice }]
      : []),
  ];
};
