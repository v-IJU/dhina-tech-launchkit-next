import type { ComponentType } from 'react';
import type { Block } from '@/lib/types';
import { ContactBlock } from './ContactBlock';
import { CtaBlock } from './CtaBlock';
import { FaqBlock } from './FaqBlock';
import { FeaturesBlock } from './FeaturesBlock';
import { GalleryBlock } from './GalleryBlock';
import { HeroBlock } from './HeroBlock';
import { ImageTextBlock } from './ImageTextBlock';
import { LatestPostsBlock } from './LatestPostsBlock';
import { MapBlock } from './MapBlock';
import { StatsBlock } from './StatsBlock';
import { TestimonialsBlock } from './TestimonialsBlock';
import { TextBlock } from './TextBlock';

/**
 * LaunchKit page-builder block type → React component. To add a type: create the block in LaunchKit
 * (BlockRegistry), add a component here. Unknown types are skipped, so new blocks never break the site.
 */
const components: Record<string, ComponentType<{ block: Block }>> = {
  hero: HeroBlock,
  text: TextBlock,
  image_text: ImageTextBlock,
  features: FeaturesBlock,
  stats: StatsBlock,
  testimonials: TestimonialsBlock,
  faq: FaqBlock,
  latest_posts: LatestPostsBlock,
  cta: CtaBlock,
  contact_form: ContactBlock,
  map: MapBlock,
  gallery: GalleryBlock,
};

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => {
    const Component = components[block.type];
    if (!Component) {
      if (process.env.NODE_ENV !== 'production') console.warn(`[blocks] no component for "${block.type}"`);
      return null;
    }
    return <Component key={`${block.type}-${i}`} block={block} />;
  });
}
