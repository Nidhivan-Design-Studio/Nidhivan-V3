'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import matrixData from '@/data/designMatrix.json';

export default function DesignMatrix() {
  const banner = (matrixData.banner || {
    headline: 'Discover the design language that feels like you.',
    quote: '“Architecture is more than choosing a style. It is about how you want to feel, live, interact and experience a space.”',
    badge: '5 questions · 60 seconds · Discover your Design Matrix',
    buttonText: 'Start Experience',
    buttonLink: '/matrix'
  }) as typeof matrixData.banner & { backgroundImage?: string };

  return (
    <section id="design-matrix" className="relative bg-black text-white min-h-screen py-24 md:py-32 overflow-hidden font-sans flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Image
          src={banner.backgroundImage || '/design-matrix-bg.jpg'}
          alt="Design Matrix Background"
          fill
          quality={85}
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/85" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-8 font-serif leading-tight">
            {banner.headline}
          </h2>
          <p className="text-xl md:text-2xl font-light mb-12 text-white/70 italic">
            {banner.quote}
          </p>
          <p className="mb-12 text-white/60 uppercase tracking-widest text-sm font-semibold">
            {banner.badge}
          </p>
          <Link href={banner.buttonLink || '/matrix'}>
            <button 
              className="bg-white text-black px-10 py-4 uppercase tracking-widest text-sm hover:bg-white/80 transition-colors cursor-pointer"
            >
              {banner.buttonText || 'Start Experience'}
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
