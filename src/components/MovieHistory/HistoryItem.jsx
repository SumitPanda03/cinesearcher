import { forwardRef, useState } from "react";

import classNames from "classnames";
import { Delete } from "neetoicons";
import { Alert, Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";
import TranslatedValues from "src/common/TranslatedValues";
import useHistoryStore from "stores/useHistoryStore";

const HistoryItem = forwardRef(
  ({ movie: { title, imdbId }, isRecent }, ref) => {
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);

    const deleteMovieFromHistory = useHistoryStore.pickFrom();

    const { t } = useTranslation();

    return (
      <div
        ref={ref}
        className={classNames(
          "mt-2 flex items-center space-x-3 rounded-3xl border-b border-gray-200 p-3",
          {
            "bg-blue-400 text-white": isRecent,
            "bg-blue-100": !isRecent,
          }
        )}
      >
        <Typography className="mx-auto flex-1" style="body2">
          <TranslatedValues
            components={{ typography: <Typography /> }}
            i18nKey="movie.history.title"
            value={{ title }}
          />
        </Typography>
        <Button
          className="outline-none items-end bg-transparent"
          icon={() => <Delete className="neeto-ui-text-gray-800" size={15} />}
          iconSize={24}
          size="large"
          style="link"
          tooltipProps={{ content: t("common.removeMovie") }}
          onClick={() => setIsDeleteAlertOpen(true)}
        />
        <Alert
          cancelButtonLabel={t("common.cancel")}
          isOpen={isDeleteAlertOpen}
          submitButtonLabel={t("common.delete")}
          message={
            <TranslatedValues
              components={{ strong: <strong /> }}
              i18nKey="common.confirmDeleteMovie.description"
              value={{ title }}
            />
          }
          title={
            <TranslatedValues
              components={{ strong: <strong /> }}
              i18nKey="common.confirmDeleteMovie.title"
              value={{ title }}
            />
          }
          onClose={() => setIsDeleteAlertOpen(false)}
          onSubmit={() => {
            deleteMovieFromHistory(imdbId);
            setIsDeleteAlertOpen(false);
          }}
        />
      </div>
    );
  }
);
HistoryItem.displayName = "HistoryItem";

export default HistoryItem;
