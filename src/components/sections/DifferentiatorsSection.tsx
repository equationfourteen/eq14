"use client";

import React from "react";
import { differentiatorsContent } from "@/data/home";
import { SectionHeader } from "../ui/SectionHeader";
import { ScrollReveal } from "../animations/ScrollReveal";

export function DifferentiatorsSection() {
  return (
    <section className="bg-[#F4F6F9] py-20 text-[#202A39] lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHeader
              eyebrow="Differentiation"
              title={differentiatorsContent.headline}
              subtitle={differentiatorsContent.subtitle}
            />
          </div>
        </div>

        <div className="divide-y divide-[#101B33]/10 border-y border-[#101B33]/10 lg:col-span-8">
          {differentiatorsContent.items.map((item, idx) => (
            <ScrollReveal key={item.index} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-baseline">
                <div className="flex items-center gap-3 sm:col-span-2">
                  <span
                    className="h-3 w-[2px]"
                    style={{ backgroundColor: item.accent }}
                  />
                  <span className="eq14-metric-num text-sm font-medium text-[#66748A]">
                    {item.index}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-[family-name:var(--font-sora)] text-base font-medium text-[#101B33]">
                    {item.title}
                  </h3>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-sm leading-relaxed text-[#435066]">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
