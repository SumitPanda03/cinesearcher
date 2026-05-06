import { MOVIE_HISTORY_LOCAL_STORAGE_KEY } from "constants";

import { existsBy, filterBy } from "neetocist";
import { prepend, unless } from "ramda";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useHistoryStore = create(
  persist(
    set => ({
      previousMovies: [],
      recentMovie: {},
      setHistoryMovie: movie =>
        set(state => {
          const isExists = existsBy(
            { imdbId: movie.imdbId },
            state.previousMovies
          );

          return {
            previousMovies: unless(
              () => isExists,
              prepend(movie)
            )(state.previousMovies),
            recentMovie: movie,
          };
        }),
      deleteMovieFromHistory: imdbId =>
        set(({ previousMovies }) => ({
          previousMovies: filterBy(
            { imdbId: id => id !== imdbId },
            previousMovies
          ),
        })),
      clearHistory: () => set(() => ({ previousMovies: [], recentMovie: {} })),
    }),
    { name: MOVIE_HISTORY_LOCAL_STORAGE_KEY }
  )
);

export default useHistoryStore;
