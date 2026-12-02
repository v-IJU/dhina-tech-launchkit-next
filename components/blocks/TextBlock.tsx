import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

export function TextBlock({ block }: { block: Block }) {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        {str(block.data.heading) && <h2 className="h2 mb-8">{str(block.data.heading)}</h2>}
        {/* HTML from the LaunchKit editor, sanitised there (HTMLPurifier). */}
        <div className="cms" dangerouslySetInnerHTML={{ __html: str(block.data.body) }} />
      </div>
    </section>
  );
}
