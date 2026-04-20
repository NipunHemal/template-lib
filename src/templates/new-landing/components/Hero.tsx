"use client";

import React from "react";
import type { NewLandingSchemaType } from "../schema";
import { Editable } from "../../../core";

export function Hero({ data }: { data: NewLandingSchemaType["hero"] }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 pt-20 pb-12">
      <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold">
        <Editable field="hero.badge">{data.badge}</Editable>
      </div>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">
        <Editable field="hero.title">{data.title}</Editable>
      </h1>
      <p className="mt-4 text-muted-foreground text-lg">
        <Editable field="hero.subtitle">{data.subtitle}</Editable>
      </p>
      <button className="mt-8 rounded-md bg-primary px-5 py-3 text-primary-foreground font-semibold">
        <Editable field="hero.ctaText">{data.ctaText}</Editable>
      </button>
    </section>
  );
}
