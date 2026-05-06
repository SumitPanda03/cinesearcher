import { BASE_URL } from "constants";

import { NoData } from "neetoui";
import withT from "utils/withT";
import withTitle from "utils/withTitle";

import i18n from "./i18n";

const PageNotFound = withT(({ t }) => (
  <div className="flex h-screen items-center justify-center">
    <NoData
      title={t("pageNotFound.title")}
      primaryButtonProps={{
        label: t("pageNotFound.label"),
        className: "bg-neutral-800 hover:bg-neutral-950",
        to: BASE_URL,
      }}
    />
  </div>
));

export default withTitle(PageNotFound, i18n.t("pageNotFoundTitle.title"));
