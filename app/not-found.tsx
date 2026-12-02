import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900">Page not found</h1>
      <p className="mt-4 text-zinc-600">The page you are looking for doesn&apos;t exist or has moved.</p>
      <ButtonLink href="/" className="mt-8">Back to home</ButtonLink>
    </div>
  );
}
