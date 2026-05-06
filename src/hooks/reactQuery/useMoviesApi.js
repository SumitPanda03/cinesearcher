import { QUERY_KEYS } from "constants/query";

import moviesApi from "apis/movies";
import { Toastr } from "neetoui";
import { useQuery } from "react-query";

export const useFetchMovies = ({ searchedTerm, page, year, type }) => {
  const { data, ...rest } = useQuery({
    queryKey: [QUERY_KEYS.MOVIES, searchedTerm, page, year, type],
    queryFn: async () => {
      const {
        response,
        error: apiError,
        ...data
      } = await moviesApi.fetch({
        s: searchedTerm,
        page,
        y: year,
        type: type.length === 1 ? type[0] : undefined,
      });

      if (response === "False" && apiError) {
        Toastr.error(apiError || "An error occurred while fetching movies.", {
          autoClose: 2000,
        });
      }

      return data;
    },
    keepPreviousData: true,
    enabled: !!searchedTerm,
  });

  return { data, ...rest };
};

export const useShowMovie = id =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIE, id],
    queryFn: () => moviesApi.show({ i: id }),
    enabled: !!id,
  });
