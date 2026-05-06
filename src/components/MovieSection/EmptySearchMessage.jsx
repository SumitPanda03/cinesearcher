import withT from "utils/withT";

export const EmptySearchMessage = withT(({ t }) => (
  <div className="mx-auto mt-8 flex items-center justify-center text-lg font-semibold">
    <h1>{t("movie.search.noResults")}</h1>
  </div>
));
