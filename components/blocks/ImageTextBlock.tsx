import { ButtonLink } from '@/components/ui/Button';
import type { Block } from '@/lib/types';
import { cn, str } from '@/lib/utils';

export function ImageTextBlock({ block }: { block: Block }) {
  const d = block.data;
  const right = str(d.image_position) === 'right';
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {str(d.image) && <img src={str(d.image)} alt="" loading="lazy" className={cn('aspect-[4/3] w-full rounded-2xl object-cover', right && 'lg:order-2')} />}
        <div>
          {str(d.heading) && <h2 className="h2 mb-6">{str(d.heading)}</h2>}
          <div className="cms" dangerouslySetInnerHTML={{ __html: str(d.body) }} />
          {str(d.button_text) && (
            <ButtonLink href={str(d.button_url)} className="mt-8">
              {str(d.button_text)}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
