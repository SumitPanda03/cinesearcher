import { Trans } from "react-i18next";

const TranslatedValues = ({ components, i18nKey, value }) => (
  <Trans
    shouldUnescape
    components={components}
    i18nKey={i18nKey}
    tOptions={{ interpolation: { escapeValue: true } }}
    values={value}
  />
);

export default TranslatedValues;
