"use client";

import React from "react";

export interface AsaEconNavLink {
  label: string;
  href: string;
}

export interface AsaEconNavigationData {
  brand: string;
  links: AsaEconNavLink[];
  loginLabel: string;
  enrollLabel: string;
}

// Hard rule: Navbar is NOT editable.
export function Navigation({ data }: { data: AsaEconNavigationData }) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tight text-primary">
          <a href="/">{data.brand}</a>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {data.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-primary transition-colors pb-1"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <a
            href="/login"
            className="hidden md:inline-flex text-sm font-medium text-slate-600 hover:text-primary transition-colors"
          >
            {data.loginLabel}
          </a>
          <button className="hidden md:inline-flex bg-yellow-400 text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-yellow-500 transition-all shadow-sm">
            {data.enrollLabel}
          </button>
        </div>
      </div>
    </nav>
  );
}
