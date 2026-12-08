import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { LanguageContext } from "./LanguageContext.js";
import { languageResources } from "./languageResources.js";

function getLanguageSnapshot() {
  if (typeof window === "undefined") {
    return "fr";
  }

  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  return requestedLanguage && Object.prototype.hasOwnProperty.call(languageResources, requestedLanguage)
    ? requestedLanguage
    : "fr";
}

function subscribeToLanguage(callback) {
  window.addEventListener("languagechange", callback);
  window.addEventListener("popstate", callback);

  return () => {
    window.removeEventListener("languagechange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function readTranslation(language, key) {
  return key.split(".").reduce((value, part) => {
    if (value && typeof value === "object" && part in value) {
      return value[part];
    }

    return undefined;
  }, languageResources[language].translations);
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    () => "fr",
  );

  const changeLanguage = useCallback((nextLanguage) => {
    if (!Object.prototype.hasOwnProperty.call(languageResources, nextLanguage)) {
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
    window.dispatchEvent(new Event("languagechange"));
  }, []);

  const translate = useCallback((key) => {
    const translation = readTranslation(language, key) ?? readTranslation("fr", key);
    return typeof translation === "string" ? translation : key;
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const contextValue = useMemo(
    () => ({ language, changeLanguage, translate }),
    [language, changeLanguage, translate],
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

