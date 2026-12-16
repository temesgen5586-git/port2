'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Send } from 'lucide-react';
import Image from 'next/image';
import profileImage from '@/assets/images/profile.jpg';
import { profile } from '@/data/profile';

/** Portrait inside a glowing ring, with a tagline note and two floating accents. Motion is skipped for reduced-motion users. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const float = (d: number, dy = 10) => (reduce ? {} : { animate: { y: [0, -dy, 0] }, transition: { duration: d, repeat: Infinity, ease: 'easeInOut' as const } });

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-[21rem] lg:max-w-[23rem]">
      <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-brand/30 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-[4%] rounded-full border-[10px] border-transparent bg-brand-gradient [mask:linear-gradient(#000_0_0)_padding-box,linear-gradient(#000_0_0)] [mask-composite:exclude] shadow-[0_0_60px_rgb(var(--brand)/.55)]" />
      <div aria-hidden="true" className="absolute inset-[9%] rounded-full bg-gradient-to-b from-brand/40 via-bg2 to-bg2" />
      <div className="absolute inset-[9%] overflow-hidden rounded-full">
        <Image src={profileImage} alt={`Portrait of ${profile.name}`} priority sizes="(min-width:1024px) 368px, (min-width:640px) 336px, 80vw" className="h-full w-full object-cover object-[50%_12%]" />
      </div>

      <motion.p {...float(7, 8)} aria-hidden="true" className="absolute -left-2 top-[4%] hidden max-w-[11rem] -rotate-6 font-serif text-lg italic leading-snug text-fg/90 sm:block lg:-left-10">
        {profile.tagline}
        <svg viewBox="0 0 120 10" className="mt-1 h-2 w-24 text-brand" fill="none"><path d="M2 7c20-6 50-6 116-2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      </motion.p>
      <motion.span {...float(6, 12)} aria-hidden="true" className="absolute right-[2%] top-[8%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-cyan/40 via-brand/40 to-violet/50 text-white shadow-[0_20px_50px_-12px_rgb(var(--brand)/.8)] backdrop-blur">
        <Code2 size={26} />
      </motion.span>
      <motion.span {...float(8, 9)} aria-hidden="true" className="absolute bottom-[10%] right-[6%] flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-glow">
        <Send size={18} />
      </motion.span>
    </div>
  );
}
