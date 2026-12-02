import { Icon } from '@/components/ui/Icon';
import type { Block } from '@/lib/types';
import { str } from '@/lib/utils';

/** Accordion without JavaScript (<details>). Adds FAQ structured data for Google. */
export function FaqBlock({ block }: { block: Block }) {
  const faqs = block.faqs ?? [];
  if (!faqs.length) return null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };

  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        {str(block.data.heading) && <h2 className="h2 mb-10 text-center">{str(block.data.heading)}</h2>}
        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {faqs.map((faq) => (
            <details key={faq.id} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-zinc-900">
                {faq.question}
                <Icon name="chevron" className="size-5 shrink-0 text-zinc-400 transition group-open:rotate-180" />
              </summary>
              <div className="cms mt-3 text-zinc-600" dangerouslySetInnerHTML={{ __html: faq.answer }} />
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </section>
  );
}
