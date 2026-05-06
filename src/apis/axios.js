import { OMDB_API_KEY, OMDB_API_URL } from "constants";

import axios from "axios";
import { t } from "i18next";
import { serializeKeysToSnakeCase, transformObjectDeep } from "neetocist";
import { Toastr } from "neetoui";
import { evolve } from "ramda";

const pascalToCamelCase = str => {
  if (str === "imdbID") return "imdbId";

  return str.charAt(0).toLowerCase() + str.slice(1);
};

const transformResponseKeysToCamelCase = response => {
  if (response.data) {
    response.data = transformObjectDeep(response.data, (key, value) => [
      pascalToCamelCase(key),
      value,
    ]);
  }
};

const shouldShowToastr = response =>
  typeof response === "object" && response?.noticeCode;

const showSuccessToastr = response => {
  if (shouldShowToastr(response.data)) Toastr.success(response.data);
};

const setDefaultParams = () => {
  axios.defaults.params = { apikey: OMDB_API_KEY };
};

const setHttpHeaders = () => {
  axios.defaults.headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
};

const showErrorToastr = error => {
  if (error.message === t("error.networkError")) {
    Toastr.error(t("error.noInternetConnection"));
  } else if (error.response?.status !== 404) {
    Toastr.error(error);
  }
};

const requestInterceptors = () => {
  axios.interceptors.request.use(
    evolve({
      data: serializeKeysToSnakeCase,
      params: serializeKeysToSnakeCase,
    })
  );
};

const responseInterceptors = () => {
  axios.interceptors.response.use(
    response => {
      transformResponseKeysToCamelCase(response);
      showSuccessToastr(response);

      return response.data;
    },
    error => {
      showErrorToastr(error);

      return Promise.reject(error);
    }
  );
};
export default function initializeAxios() {
  axios.defaults.baseURL = OMDB_API_URL;
  setHttpHeaders();
  setDefaultParams();
  responseInterceptors();
  requestInterceptors();
}
