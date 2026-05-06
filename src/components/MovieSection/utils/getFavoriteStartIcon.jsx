import { Rating, RatingFilled } from "neetoicons";

export const getFavoriteStarIcon = isFavorite =>
  isFavorite ? (
    <RatingFilled className="fill-yellow-400 h-6 w-6" />
  ) : (
    <Rating className="fill-gray-400 h-6 w-6" />
  );
