import { keysToCamelCase } from "neetocist";
import { parse } from "qs";
import { useLocation } from "react-router-dom";

const useQueryParams = () => {
  const { search } = useLocation();

  return keysToCamelCase(parse(search, { ignoreQueryPrefix: true }));
};

export default useQueryParams;
