import React, { useEffect, useRef, useState } from "react";

import { Button, Typography, Alert, Toastr } from "neetoui";
import { cond, equals, isEmpty, T } from "ramda";
import { useTranslation } from "react-i18next";
import useHistoryStore from "stores/useHistoryStore";

import HistoryItem from "./HistoryItem";

const ViewHistory = () => {
  const { t } = useTranslation();

  const activeMovieRef = useRef(null);
  const containerRef = useRef(null);

  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const { previousMovies, recentMovie, clearHistory } = useHistoryStore.pick();

  useEffect(() => {
    if (!recentMovie || !activeMovieRef.current || !containerRef.current) {
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const itemRect = activeMovieRef.current.getBoundingClientRect();
    const isOutOfView =
      itemRect.top < containerRect.top ||
      itemRect.bottom > containerRect.bottom;

    if (isOutOfView) {
      activeMovieRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [recentMovie]);

  const handleClearHistory = () =>
    cond([
      [
        isEmpty,
        () => Toastr.error(t("common.noHistoryAvailable"), { autoClose: 1500 }),
      ],
      [T, () => setIsAlertOpen(true)],
    ])(previousMovies);

  const confirmClearHistory = () => {
    clearHistory();
    setIsAlertOpen(false);
  };

  return (
    <div className="flex h-full flex-col rounded">
      <div className="flex items-center justify-between border-b border-gray-300 p-4">
        <Typography className="text-center text-xl font-bold" style="h2">
          {t("common.viewHistory")}
        </Typography>
        <Button
          className="items-end bg-transparent"
          label={t("label.clearAll")}
          size="small"
          style="danger-text"
          onClick={handleClearHistory}
        />
      </div>
      <div className="h-[80vh] overflow-y-auto p-4" ref={containerRef}>
        {isEmpty(previousMovies || []) ? (
          <Typography className="text-center text-gray-500">
            {t("common.noHistoryAvailable")}
          </Typography>
        ) : (
          previousMovies?.map(({ imdbId, title }, index) => (
            <HistoryItem
              isRecent={equals(recentMovie?.imdbId, imdbId)}
              key={imdbId || index}
              movie={{ title, imdbId }}
              ref={recentMovie?.imdbId === imdbId ? activeMovieRef : null}
            />
          ))
        )}
      </div>
      <Alert
        cancelButtonLabel={t("common.cancel")}
        isOpen={isAlertOpen}
        message={t("common.confirmClearHistory")}
        submitButtonLabel={t("common.delete")}
        title={t("common.clearHistory.title")}
        onClose={() => setIsAlertOpen(false)}
        onSubmit={confirmClearHistory}
      />
    </div>
  );
};

export default ViewHistory;
