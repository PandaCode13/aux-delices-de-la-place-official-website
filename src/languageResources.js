import ar from "./json langues/ar.json";
import cs from "./json langues/cs.json";
import de from "./json langues/de.json";
import en from "./json langues/en.json";
import es from "./json langues/es.json";
import fr from "./json langues/fr.json";
import hr from "./json langues/hr.json";
import hu from "./json langues/hu.json";
import it from "./json langues/it.json";
import nl from "./json langues/nl.json";
import pl from "./json langues/pl.json";
import pt from "./json langues/pt.json";
import ro from "./json langues/ro.json";
import ru from "./json langues/ru.json";
import sk from "./json langues/sk.json";
import tr from "./json langues/tr.json";
import uk from "./json langues/uk.json";

export const languageResources = { ar, cs, de, en, es, fr, hr, it, hu, nl, pl, pt, ro, ru, sk, tr, uk };

const flagByLanguage = {
  ar: "/flags/AR.svg",
  cs: "CZ",
  de: "DE",
  en: "GB",
  es: "ES",
  fr: "FR",
  hr: "HR",
  it: "IT",
  hu: "HU",
  nl: "NL",
  pl: "PL",
  pt: "PT",
  ro: "RO",
  ru: "RU",
  sk: "SK",
  tr: "TR",
  uk: "UA",
};

export const languageOptions = Object.values(languageResources).map(({ code, name }) => ({
  code,
  name,
  flag: code === "ar" ? flagByLanguage[code] : `/flags/${flagByLanguage[code]}.png`,
}));
