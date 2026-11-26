"use client";

import { useEffect, useRef, useState } from "react";
import type { CopyContactProps } from "./CopyContact.types";

export function CopyContact({ label, value }: CopyContactProps) {
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`${label} kopyalandı.`);
    } catch {
      setMessage(`${label} kopyalanamadı.`);
    }
    timeout.current = setTimeout(() => setMessage(""), 2600);
  }

  return (
    <span className="copy-contact">
      <button type="button" className="copy-contact-button" aria-label={`${label} kopyala`} onClick={() => void copy()}>Kopyala</button>
      <span className="copy-contact-status" role="status">{message}</span>
    </span>
  );
}
