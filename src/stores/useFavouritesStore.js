import { FAVOURITE_MOVIE_LOCAL_STORAGE_KEY } from "constants";

import { filterBy } from "neetocist";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useFavouritesStore = create(
  persist(
    set => ({
      favourites: [],
      addToFavourites: movie =>
        set(({ favourites }) => ({
          favourites: [movie, ...favourites],
        })),
      removeFromFavourites: movieId =>
        set(({ favourites }) => ({
          favourites: filterBy({ id: id => id !== movieId }, favourites),
        })),
    }),
    { name: FAVOURITE_MOVIE_LOCAL_STORAGE_KEY }
  )
);

export default useFavouritesStore;
