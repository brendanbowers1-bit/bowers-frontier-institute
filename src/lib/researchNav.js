import {
  dashboardHref,
  falsificationHref,
  falsifiedHref,
  methodsHref,
  researchHref,
  statusHref,
} from "../i18n/messages.js";

export function researchNavItems(baseUrl, locale, current) {
  const lang = `?lang=${encodeURIComponent(locale)}`;
  return [
    {
      id: "dashboard",
      href: `${dashboardHref(baseUrl)}${lang}`,
      key: "nav.dashboard",
      fallback: "Dashboard",
      current: current === "dashboard",
    },
    {
      id: "research",
      href: `${researchHref(baseUrl)}${lang}`,
      key: "nav.research",
      fallback: "Research",
      current: current === "research",
    },
    {
      id: "falsification",
      href: `${falsificationHref(baseUrl)}${lang}`,
      key: "nav.falsification",
      fallback: "Falsification",
      current: current === "falsification",
    },
    {
      id: "falsified",
      href: `${falsifiedHref(baseUrl)}${lang}`,
      key: "nav.falsified",
      fallback: "Falsified",
      current: current === "falsified",
    },
    {
      id: "methods",
      href: `${methodsHref(baseUrl)}${lang}`,
      key: "nav.methods",
      fallback: "Methods",
      current: current === "methods",
    },
    {
      id: "status",
      href: `${statusHref(baseUrl)}${lang}`,
      key: "nav.status",
      fallback: "Status",
      current: current === "status",
    },
  ];
}
