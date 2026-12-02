'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

/** Saves the language in a cookie; the server then asks LaunchKit for that language (?lang=). */
export function LanguageSwitcher({ languages, current }: { languages: { code: string; native: string }[]; current: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <select
      aria-label="Language"
      value={current}
      disabled={pending}
      onChange={(e) => {
        document.cookie = `lang=${e.target.value}; path=/; max-age=31536000; samesite=lax`;
        start(() => router.refresh());
      }}
      className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-sm text-zinc-700"
    >
      {languages.map((l) => (
        <option key={l.code} value={l.code}>
          {l.native}
        </option>
      ))}
    </select>
  );
}
