import { Typography } from "neetoui";
import TranslatedValues from "src/common/TranslatedValues";
import withT from "utils/withT";

const Card = ({ movie: { title, rating }, t }) => (
  <div className="flex w-[65vw] items-center justify-between rounded-md border border-gray-300 bg-[#f5f5f5] p-4">
    <div className="text-left text-lg font-bold">
      <TranslatedValues
        components={{ typography: <Typography /> }}
        i18nKey="movie.favourite.title"
        value={{ title }}
      />
    </div>
    <div className="ml-auto flex items-center">
      <Typography className="mr-1 text-xs font-semibold text-gray-500">
        {t("common.rating")}:
      </Typography>
      <Typography className="text-base font-bold text-gray-400">
        {rating === "N/A" ? "N/A" : `${rating}/10`}
      </Typography>
    </div>
  </div>
);

export default withT(Card);
