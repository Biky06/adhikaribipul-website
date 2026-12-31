'use client';

import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSiteContent } from '@/components/cms/PublicContentProvider';
import { EXPO_EASE } from '@/components/ui/MotionPrimitives';

// Only shown once the owner publishes a featured testimonial.
export const Testimonials: React.FC = () => {
  const { testimonials } = useSiteContent();
  if (testimonials.length === 0) return null;

  return (
    <section className="py-24 sm:py-28 relative bg-[#07080B] border-t border-white/8">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-40 bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono uppercase tracking-wider">
            <Quote className="w-3.5 h-3.5" />
            <span>Client Testimonials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Trusted by founders &amp; teams.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.figure
              key={testimonial.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: EXPO_EASE }}
              className="glass-card p-6 sm:p-7 rounded-3xl space-y-5 flex flex-col justify-between"
            >
              {testimonial.rating > 0 && (
                <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              )}

              <blockquote className="text-sm sm:text-base text-gray-200 leading-relaxed flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <figcaption className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-500/15 border border-white/10 flex items-center justify-center shrink-0">
                  {testimonial.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-blue-300">
                      {testimonial.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{testimonial.name}</p>
                  <p className="text-[11px] font-mono text-gray-400 truncate">
                    {[testimonial.role, testimonial.company].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
