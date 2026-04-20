"use client";

import React from "react";
import type { NewLandingSchemaType } from "../schema";
import { Editable } from "../../../core";

export function Features({ data }: { data: NewLandingSchemaType["features"] }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <h2 className="text-2xl font-bold">
        <Editable field="features.title">{data.title}</Editable>
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {data.items.map((item, i) => (
          <div key={i} className="rounded-lg border p-5">
            <div className="font-semibold">
              <Editable field={`features.items.${i}.title`}>{item.title}</Editable>
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              <Editable field={`features.items.${i}.description`}>{item.description}</Editable>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
