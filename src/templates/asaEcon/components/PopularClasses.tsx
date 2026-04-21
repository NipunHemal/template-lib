"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  DollarSign,
  Globe,
  PieChart,
  TrendingUp,
} from "lucide-react";
import { Editable } from "../../../core";
import { CourseCard } from "./CourseCard";

export type PopularClassIconKey =
  | "BarChart2"
  | "Globe"
  | "TrendingUp"
  | "DollarSign"
  | "BookOpen"
  | "PieChart";

const iconMap: Record<PopularClassIconKey, ComponentType<any>> = {
  BarChart2,
  Globe,
  TrendingUp,
  DollarSign,
  BookOpen,
  PieChart,
};

export interface PopularClassData {
  icon: PopularClassIconKey;
  iconColor: string;
  iconBg: string;
  title: string;
  desc?: string;
  teacher?: string;
  duration?: string;
  rating?: number;
  reviews?: number;
  tag: string;
  tagColor: string;
}

export interface PopularClassesData {
  badge: string;
  title: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  cardCtaLabel: string;
  classes: PopularClassData[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export function PopularClasses({ data }: { data: PopularClassesData }) {
  return (
    <section className="bg-[#F9FAFB] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <span className="eyebrow-badge mb-5">
              <span className="eyebrow-badge-dot" />
              <Editable field="popularClasses.badge">{data.badge}</Editable>
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="heading-xl tracking-tight mb-4">
            <Editable field="popularClasses.title">{data.title}</Editable>
          </motion.h2>

          <motion.p variants={fadeUp} className="body-lead max-w-xl mx-auto">
            <Editable field="popularClasses.description">{data.description}</Editable>
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          {data.classes.map((cls, i) => {
            const Icon = iconMap[cls.icon];
            return (
              <CourseCard
                key={i}
                data={{
                  icon: Icon,
                  iconColor: cls.iconColor,
                  iconBg: cls.iconBg,
                  title: cls.title,
                  desc: cls.desc,
                  teacher: cls.teacher,
                  duration: cls.duration,
                  rating: cls.rating,
                  reviews: cls.reviews,
                  tag: cls.tag,
                  tagColor: cls.tagColor,
                }}
                editableFieldPrefix={`popularClasses.classes.${i}`}
                ctaLabel={data.cardCtaLabel}
                variants={fadeUp}
                className={i >= 3 ? "hidden sm:flex" : "flex"}
              />
            );
          })}
        </motion.div>

        <motion.div
          className="flex justify-center mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <a
            href={data.viewAllHref}
            className="inline-flex items-center gap-2 text-primary font-bold text-sm border-b-2 border-primary/30 pb-0.5 hover:border-primary transition-colors group"
          >
            <Editable field="popularClasses.viewAllLabel">{data.viewAllLabel}</Editable>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
