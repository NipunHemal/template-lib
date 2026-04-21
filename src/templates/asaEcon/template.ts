"use client";

import React, { useEffect, useMemo } from "react";
import { useEditor } from "../../core";
import { mergeWithDefaults } from "../../utils";
import { defaultData } from "./defaultData";
import type { AsaEconSchemaType } from "./schema";
import { asaEconTheme } from "./theme";

import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { WhyUs } from "./components/WhyUs";
import { PopularClasses } from "./components/PopularClasses";
import { WhatsAppCTA } from "./components/WhatsAppCTA";
import { InstructorProfile } from "./components/InstructorProfile";
import { PrivateJournal } from "./components/PrivateJournal";
import { Footer } from "./components/Footer";

export interface AsaEconTemplateProps {
  data?: Partial<AsaEconSchemaType>;
  isEditable?: boolean;
  onSave?: (data: AsaEconSchemaType) => void;
}

export function AsaEconTemplate({ data, isEditable = false, onSave }: AsaEconTemplateProps) {
  const { setIsEditable, setOnSave, pageData } = useEditor();

  useEffect(() => {
    setIsEditable(isEditable);
  }, [isEditable, setIsEditable]);

  const mergedData = useMemo(() => {
    return mergeWithDefaults(data as any, defaultData);
  }, [data]);

  useEffect(() => {
    if (!onSave) return;

    setOnSave((changes) => {
      onSave({ ...(mergedData as any), __changes: changes } as any);
    });
  }, [onSave, setOnSave, mergedData]);

  return React.createElement(
    "main",
    { className: asaEconTheme.wrapperClassName },
    React.createElement(Navigation, { data: mergedData.navbar }),
    React.createElement("div", { className: "pt-[42px]" }),
    React.createElement(Hero, { data: mergedData.hero }),
    React.createElement(WhyUs, { data: mergedData.whyUs }),
    React.createElement(PopularClasses, { data: mergedData.popularClasses }),
    React.createElement(WhatsAppCTA, { data: mergedData.whatsAppCta }),
    React.createElement(InstructorProfile, { data: mergedData.instructor }),
    React.createElement(PrivateJournal, { data: mergedData.privateJournal }),
    React.createElement(Footer, { data: mergedData.footer }),
    React.createElement(
      "div",
      { className: "hidden", "aria-hidden": true },
      JSON.stringify(pageData)
    )
  );
}
