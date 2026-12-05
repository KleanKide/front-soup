import { useState } from 'react';

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
    }
  }

  return (
    <button type="button" className="btn btn-primary" onClick={copy} aria-live="polite">
      {copied ? 'Copied' : 'Copy command'}
    </button>
  );
}
