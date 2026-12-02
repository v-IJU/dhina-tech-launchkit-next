'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Something went wrong</h1>
      <p className="mt-4 text-zinc-600">Please try again in a moment.</p>
      <Button onClick={reset} className="mt-8">Try again</Button>
    </div>
  );
}
