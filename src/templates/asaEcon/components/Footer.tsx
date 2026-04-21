"use client";

import { Mail, Share2 } from "lucide-react";
import { Editable } from "../../../core";

export interface FooterLink {
  label: string;
  href: string;
}

export interface AsaEconFooterData {
  brand: string;
  copyright: string;
  exploreTitle: string;
  exploreLinks: FooterLink[];
  resourcesTitle: string;
  resourcesLinks: FooterLink[];
  connectTitle: string;
}

export function Footer({ data }: { data: AsaEconFooterData }) {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-slate-500">
        <div className="flex flex-col gap-4">
          <div className="font-bold text-lg tracking-tight text-primary">
            <Editable field="footer.brand">{data.brand}</Editable>
          </div>
          <p className="max-w-xs leading-relaxed text-slate-500">
            <Editable field="footer.copyright">{data.copyright}</Editable>
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary tracking-wider mb-2">
            <Editable field="footer.exploreTitle">{data.exploreTitle}</Editable>
          </h4>
          {data.exploreLinks.map((l, idx) => (
            <a key={idx} href={l.href} className="hover:text-primary transition-colors">
              <Editable field={`footer.exploreLinks.${idx}.label`}>{l.label}</Editable>
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary tracking-wider mb-2">
            <Editable field="footer.resourcesTitle">{data.resourcesTitle}</Editable>
          </h4>
          {data.resourcesLinks.map((l, idx) => (
            <a key={idx} href={l.href} className="hover:text-primary transition-colors">
              <Editable field={`footer.resourcesLinks.${idx}.label`}>{l.label}</Editable>
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary tracking-wider mb-2">
            <Editable field="footer.connectTitle">{data.connectTitle}</Editable>
          </h4>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
