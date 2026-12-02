import { getSite } from '@/lib/content';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

/** Google Maps embed: the block's URL, or Settings → General → map URL. */
export async function MapBlock({ block }: { block: Block }) {
  const url = str(block.data.embed_url) || (await getSite()).contact.map_embed_url;
  if (!url || !/^https:\/\/(www\.)?google\.[a-z.]+\/maps/.test(url)) return null;
  return (
    <section className="section">
      <div className="container-x">
        {str(block.data.heading) && <h2 className="h2 mb-8">{str(block.data.heading)}</h2>}
        <iframe src={url} title="Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/9] w-full rounded-2xl border-0 bg-zinc-100 sm:aspect-[21/9]" />
      </div>
    </section>
  );
}
