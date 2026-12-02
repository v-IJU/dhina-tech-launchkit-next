import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export function GalleryBlock({ block }: { block: Block }) {
  const images = block.images ?? [];
  if (!images.length) return null;
  return (
    <section className="section">
      <div className="container-x">
        {str(block.data.heading) && <h2 className="h2 mb-10">{str(block.data.heading)}</h2>}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {images.map((src) => (
            <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-xl bg-zinc-100">
              <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
