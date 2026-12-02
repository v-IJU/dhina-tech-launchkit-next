'use client';

import { useEffect, useState } from 'react';
import { buttonClass } from '@/components/ui/Button';
import type { Slide } from '@/lib/types';
import { cn, href } from '@/lib/utils';

/** Slides from LaunchKit → Sliders. Auto-advances every 6 s; pauses on hover. */
export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section className="relative h-[70vh] min-h-[420px] overflow-hidden bg-zinc-900" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((slide, i) => (
        <div key={slide.id} className={cn('absolute inset-0 transition-opacity duration-700', i === index ? 'opacity-100' : 'pointer-events-none opacity-0')} aria-hidden={i !== index}>
          {slide.image && <img src={slide.image} alt="" className="absolute inset-0 size-full object-cover" fetchPriority={i === 0 ? 'high' : 'low'} />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="container-x relative flex h-full flex-col justify-end pb-16 text-white sm:pb-24">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{slide.title}</h1>
            {slide.subtitle && <p className="mt-4 max-w-xl text-lg text-white/85">{slide.subtitle}</p>}
            {slide.button_text && slide.button_url && (
              <a href={href(slide.button_url)} className={buttonClass('primary', 'mt-8 w-fit')}>
                {slide.button_text}
              </a>
            )}
          </div>
        </div>
      ))}
      {slides.length > 1 && (
        <div className="absolute right-0 bottom-6 left-0 flex justify-center gap-2">
          {slides.map((slide, i) => (
            <button key={slide.id} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-8 bg-white' : 'w-4 bg-white/50')} />
          ))}
        </div>
      )}
    </section>
  );
}
