"use client";

import { useMemo, useState } from "react";
import { MenuSection } from "@/components/MenuSection";
import {
  menuCategories,
  menuItemsByCategory,
  MenuCategory,
} from "@/lib/site-data";

export function MenuExperience() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "全部">(
    "全部",
  );

  const visibleCategories = useMemo(() => {
    if (activeCategory === "全部") {
      return menuCategories;
    }

    return [activeCategory];
  }, [activeCategory]);

  return (
    <>
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory("全部")}
            className={`filter-pill ${activeCategory === "全部" ? "filter-pill-active" : ""}`}
          >
            全部
          </button>
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`filter-pill ${activeCategory === category ? "filter-pill-active" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <div key={activeCategory} className="space-y-12 animate-fade-in">
        {visibleCategories.map((category) => (
          <MenuSection
            key={category}
            title={category}
            items={menuItemsByCategory[category]}
          />
        ))}
      </div>
    </>
  );
}
