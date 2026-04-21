"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, GraduationCap } from "lucide-react";
import { Editable } from "../../../core";

export type InstructorSkillIconKey = "GraduationCap" | "BookOpen" | "Clock";

const iconMap: Record<InstructorSkillIconKey, ComponentType<any>> = {
  GraduationCap,
  BookOpen,
  Clock,
};

export interface InstructorSkillData {
  icon: InstructorSkillIconKey;
  title: string;
  desc: string;
}

export interface InstructorData {
  eyebrow: string;
  title: string;
  bio: {
    prefix: string;
    highlight: string;
    suffix: string;
  };
  image: {
    src: string;
    alt: string;
  };
  skills: InstructorSkillData[];
}

export function InstructorProfile({ data }: { data: InstructorData }) {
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
    visible: { opacity: 1, transition: { staggerChildren: 0.13 } },
  };

  return (
    <section className="section-base">
      <div className="section-inner">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          {/* Left Column — Portrait */}
          <motion.figure
            className="w-full lg:w-[40%] shrink-0 m-0"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="instructor-portrait">
              <Editable
                as="img"
                type="image"
                field="instructor.image.src"
                src={data.image.src}
                alt={data.image.alt}
                className="object-cover object-top absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.figure>

          {/* Right Column — Content */}
          <motion.article
            className="flex-1 flex flex-col items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="eyebrow-text-accent mb-4">
              <Editable field="instructor.eyebrow">{data.eyebrow}</Editable>
            </motion.p>

            <motion.h2 variants={fadeUp} className="heading-xl mb-6 whitespace-pre-line">
              <Editable field="instructor.title">{data.title}</Editable>
            </motion.h2>

            <motion.p variants={fadeUp} className="body-lead max-w-xl">
              <Editable field="instructor.bio.prefix">{data.bio.prefix}</Editable>
              <strong className="text-text-primary font-semibold">
                <Editable field="instructor.bio.highlight">{data.bio.highlight}</Editable>
              </strong>
              <Editable field="instructor.bio.suffix">{data.bio.suffix}</Editable>
            </motion.p>

            <motion.div variants={fadeUp} className="w-full border-t border-slate-100 my-10" />

            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full" variants={stagger}>
              {data.skills.map((skill, idx) => {
                const Icon = iconMap[skill.icon];
                return (
                  <motion.div key={idx} variants={fadeUp} className="skill-card">
                    <div className="skill-icon-wrap">
                      <Icon className="skill-icon" strokeWidth={1.8} />
                    </div>
                    <h3 className="skill-title">
                      <Editable field={`instructor.skills.${idx}.title`}>{skill.title}</Editable>
                    </h3>
                    <p className="skill-desc">
                      <Editable field={`instructor.skills.${idx}.desc`}>{skill.desc}</Editable>
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
