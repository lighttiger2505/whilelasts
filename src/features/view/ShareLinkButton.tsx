import { useState } from "react";
import { useI18n } from "@/i18n";
import { Button } from "@/components/ui/button";

export function ShareLinkButton() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードへのコピー失敗時
    }
  };

  return (
    <Button onClick={handleCopy} className="h-11 rounded-full px-5">
      {copied ? t.view.copiedButton : t.view.copyButton}
    </Button>
  );
}
