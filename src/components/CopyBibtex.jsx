import { useState } from "react";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { copyText } from "../lib/clipboard.js";

export function CopyBibtex({ text, testId }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  return (
    <span className="copy-bibtex">
      <button
        type="button"
        data-testid={testId}
        onClick={async () => {
          await copyText(text);
          setCopied(true);
        }}
      >
        {t("citation.copyBibtex", "Copy BibTeX")}
      </button>
      <span aria-live="polite" data-testid={testId ? `${testId}-status` : undefined}>
        {copied ? t("citation.copyBibtexDone", "Copied") : ""}
      </span>
    </span>
  );
}
