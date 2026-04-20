"use client";

import React from "react";
import type { NewLandingSchemaType } from "../schema";
import { Editable } from "../../../core";

export function Pricing({ data }: { data: NewLandingSchemaType["pricing"] }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <h2 className="text-2xl font-bold">
        <Editable field="pricing.title">{data.title}</Editable>
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {data.plans.map((plan, i) => (
          <div key={i} className="rounded-lg border p-5">
            <div className="font-semibold">
              <Editable field={`pricing.plans.${i}.name`}>{plan.name}</Editable>
            </div>
            <div className="mt-2 text-3xl font-bold">
              <Editable field={`pricing.plans.${i}.price`}>{plan.price}</Editable>
            </div>
            {plan.note ? (
              <div className="mt-2 text-sm text-muted-foreground">
                <Editable field={`pricing.plans.${i}.note`}>{plan.note}</Editable>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
