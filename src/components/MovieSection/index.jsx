import React, { useEffect, useRef, useState } from "react";

import { useFetchMovies } from "hooks/reactQuery/useMoviesApi";
import useFuncDebounce from "hooks/useFuncDebounce";
import useQueryParams from "hooks/useQueryParams";
import { filterNonNull, isNotEmpty } from "neetocist";
import { Filter as FilterIcon, Search } from "neetoicons";
import { Button, Input, Pagination } from "neetoui";
import { isEmpty, mergeLeft, pipe } from "ramda";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom";
import routes from "routes";
import i18n from "src/common/i18n";
import { PageLoader } from "src/common/PageLoader";
import { buildURL } from "utils/url";
import withTitle from "utils/withTitle";

import { DEFAULT_PAGE_INDEX, DEFAULT_PAGE_SIZE } from "./constant";
import { EmptySearchMessage } from "./EmptySearchMessage";
import Filter from "./Filter";
import Grid from "./Grid";

const MovieSection = () => {
  const { t } = useTranslation();

  const queryParams = useQueryParams();

  const history = useHistory();

  const { page, searchedTerm = "", year = "", type = "" } = queryParams;

  const [searchQuery, setSearchQuery] = useState(searchedTerm);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    year,
    types: type ? [type] : ["movie", "series"],
  });
  const [yearInput, setYearInput] = useState(filters.year);

  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const movieParams = {
    searchedTerm,
    page: Number(page) || DEFAULT_PAGE_INDEX,
    year: filters.year || undefined,
    type: filters.types,
  };

  const { data: { search: movies = [], totalResults } = {}, isLoading } =
    useFetchMovies(movieParams);

  const updateQueryParams = params =>
    history.replace(buildURL(routes.root, filterNonNull(params)));

  const handleUpdateQueryParameters = useFuncDebounce(updateQueryParams);

  const handlePageNavigation = page =>
    updateQueryParams(mergeLeft({ page }, queryParams));

  const handleFilterClick = () => setShowFilters(!showFilters);

  const handleKeyboardShortcuts = event => {
    const isSearchHotkey =
      event.key === "/" &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);

    const isEscapeKey =
      event.key === "Escape" &&
      inputRef.current &&
      document.activeElement === inputRef.current;

    if (isSearchHotkey) {
      event.preventDefault();
      inputRef.current?.focus();
    } else if (isEscapeKey) {
      inputRef.current.blur();
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyboardShortcuts);

    return () =>
      document.removeEventListener("keydown", handleKeyboardShortcuts);
  }, []);

  useEffect(() => {
    containerRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  const buildQueryParams = (searchQuery, filters) => ({
    searchedTerm: searchQuery || null,
    year: filters.year || null,
    type: filters.types.length === 1 ? filters.types[0] : null,
  });

  const handleFilterChange = newFilters => {
    setFilters(newFilters);
    handleUpdateQueryParameters(buildQueryParams(searchQuery, newFilters));
  };

  const handleOnChange = value => {
    setSearchQuery(value);
    handleUpdateQueryParameters(buildQueryParams(value, filters));
  };

  const renderContent = pipe(isEmpty, isEmpty => {
    if (isEmpty(searchQuery)) return <EmptySearchMessage />;

    return isLoading ? <PageLoader /> : <Grid movies={movies} />;
  });

  const shouldShowPagination =
    isNotEmpty(searchQuery.trim()) &&
    isNotEmpty(movies) &&
    Number(totalResults) > DEFAULT_PAGE_SIZE;

  return (
    <div
      className="flex h-[85vh] flex-col overflow-y-scroll p-2"
      ref={containerRef}
    >
      <div className="mt-8 flex items-center justify-center">
        <div className="relative ml-3 mr-3 flex w-full p-1">
          <Input
            className="focus:outline-none w-full rounded-full border border-[#ddd] bg-white py-2 pl-4 pr-4 focus:ring-2 focus:ring-blue-500"
            placeholder={t("movie.search.placeholder")}
            prefix={<Search />}
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={({ target: { value } }) => handleOnChange(value)}
          />
          <Button
            className="outline-none -mr-5 bg-transparent"
            size="large"
            style="link"
            icon={() => (
              <FilterIcon className="neeto-ui-text-gray-800" size={20} />
            )}
            onClick={handleFilterClick}
          />
          {showFilters && (
            <Filter
              {...{
                setShowFilters,
                filters,
                yearInput,
                setYearInput,
                handleFilterChange,
              }}
            />
          )}
        </div>
      </div>
      <div className="mb-6 flex-1">{renderContent()}</div>
      <div className="flex items-center justify-center">
        {shouldShowPagination && (
          <Pagination
            count={totalResults || 0}
            navigate={handlePageNavigation}
            pageNo={Number(page) || DEFAULT_PAGE_INDEX}
            pageSize={DEFAULT_PAGE_SIZE}
          />
        )}
      </div>
    </div>
  );
};

export default withTitle(MovieSection, i18n.t("section.title"));
