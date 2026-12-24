"use client";

import { Check, Copy } from "@phosphor-icons/react";
import { useState } from "react";

export function CopyButton({
  text,
  label = "复制提示词",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className={`btn btn-ghost ${className}`} onClick={copy}>
      {copied ? <Check size={18} /> : <Copy size={18} />}
      {copied ? "已复制" : label}
    </button>
  );
}
