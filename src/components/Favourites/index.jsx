import { Typography } from "neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";
import i18n from "src/common/i18n";
import useFavouritesStore from "stores/useFavouritesStore";
import withTitle from "utils/withTitle";

import Card from "./Card";

const Favourites = () => {
  const { t } = useTranslation();

  const favourites = useFavouritesStore.pickFrom();

  return (
    <div className="flex justify-center p-4">
      <div className="mt-4 flex h-full max-h-[85vh] w-[80vw] flex-col items-center space-y-4 overflow-y-scroll">
        {isEmpty(favourites) ? (
          <Typography className="text-center text-gray-500">
            {t("common.noFavouritesAvailable")}
          </Typography>
        ) : (
          favourites.map(movie => <Card key={movie.id} movie={movie} />)
        )}
      </div>
    </div>
  );
};

export default withTitle(Favourites, i18n.t("favourites.title"));
