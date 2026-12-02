import { ButtonLink } from '@/components/ui/Button';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export function CtaBlock({ block }: { block: Block }) {
  const d = block.data;
  return (
    <section className="section">
      <div className="container-x">
        <div className="rounded-3xl bg-brand px-8 py-14 text-center text-white sm:px-16">
          {str(d.heading) && <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{str(d.heading)}</h2>}
          {str(d.text) && <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{str(d.text)}</p>}
          {str(d.button_text) && (
            <ButtonLink href={str(d.button_url)} variant="secondary" className="mt-8 border-transparent">
              {str(d.button_text)}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
