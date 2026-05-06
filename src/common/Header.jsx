import { FAVOURITE_URL, BASE_URL } from "constants";

import React from "react";

import classNames from "classnames";
import { Typography } from "neetoui";
import { equals } from "ramda";
import { useTranslation } from "react-i18next";
import { NavLink, useLocation } from "react-router-dom";
import routes from "routes";

const Header = () => {
  const location = useLocation();

  const { t } = useTranslation();

  const isActive = path => equals(location.pathname, path);

  const getNavLinkClass = URL =>
    classNames("text-blue-600", {
      "text-gray-700 hover:text-blue-400": !isActive(URL),
    });

  return (
    <div className="flex flex-row items-center justify-start px-6 py-4 text-white shadow-sm">
      <div>
        <Typography
          className="mr-1 text-2xl font-bold text-blue-400"
          component="span"
        >
          {t("websiteName.cine")}
        </Typography>
        <Typography className="text-2xl font-bold text-black" component="span">
          {t("websiteName.searcher")}
        </Typography>
      </div>
      <nav className="ml-6 mt-1 items-start">
        <ul className="flex items-start space-x-6">
          <li>
            <NavLink
              className={getNavLinkClass(BASE_URL)}
              to={routes.root}
              onClick={e => {
                if (isActive(routes.root)) {
                  e.preventDefault();
                }
              }}
            >
              {t("navigation.home")}
            </NavLink>
          </li>
          <li>
            <NavLink
              className={getNavLinkClass(FAVOURITE_URL)}
              to={routes.favourites}
            >
              {t("navigation.favourites")}
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
