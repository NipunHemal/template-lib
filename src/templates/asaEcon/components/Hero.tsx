"use client";

import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import { Editable } from "../../../core";

export interface AsaEconHeroData {
  eyebrow: string;
  titleBrand: string;
  titleMain: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  image: {
    src: string;
    alt: string;
  };
}

export function Hero({ data }: { data: AsaEconHeroData }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col lg:flex-row gap-16 items-center">
        {/* Left Hero */}
        <motion.div
          className="flex-1 flex flex-col items-start gap-8"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div
            variants={fadeUp}
            className="text-xs font-bold tracking-widest text-slate-500 uppercase"
          >
            <Editable field="hero.eyebrow">{data.eyebrow}</Editable>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-navy leading-[1.1]"
          >
            <span className="font-serif font-normal italic text-primary pr-3">
              <Editable field="hero.titleBrand">{data.titleBrand}</Editable>
            </span>
            <br className="hidden md:block" />
            <span className="font-sans">
              <Editable field="hero.titleMain">{data.titleMain}</Editable>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed"
          >
            <Editable field="hero.subtitle">{data.subtitle}</Editable>
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 pt-4">
            <button className="bg-primary text-white px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-all shadow-md hover:shadow-lg">
              <Editable field="hero.primaryCta">{data.primaryCta}</Editable>
            </button>
            <button className="flex items-center gap-2 text-slate-700 font-medium hover:text-primary transition-colors group">
              <PlayCircle className="w-12 h-12 text-slate-200 group-hover:text-primary transition-colors" />
              <span>
                <Editable field="hero.secondaryCta">{data.secondaryCta}</Editable>
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right Hero: Student Cutout */}
        <motion.div
          className="flex-1 w-full relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative aspect-square md:aspect-[4/3] w-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-primary/5 rounded-full blur-3xl -z-10 transform scale-90" />

            <Editable
              as="img"
              type="image"
              field="hero.image.src"
              src={data.image.src}
              alt={data.image.alt}
              className="object-contain z-10 scale-125"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
