"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { resources, type Resource } from "../data/resources";

const levels: Resource["level"][] = ["مبتدئ", "متوسط", "محترف"];

const categories = Array.from(
  new Set(resources.map((item) => item.category)),
);

const languages = Array.from(
  new Set(resources.map((item) => item.language)),
);

export function SearchExperience() {
  const [query, setQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<Resource["level"] | "الكل">(
    "الكل",
  );
  const [selectedCategory, setSelectedCategory] = useState<
    Resource["category"] | "الكل"
  >("الكل");
  const [selectedLanguage, setSelectedLanguage] = useState<
    Resource["language"] | "الكل"
  >("الكل");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return resources.filter((item) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [item.title, item.description, ...item.tags].some((field) =>
          field.toLowerCase().includes(normalizedQuery),
        );

      const matchesLevel =
        selectedLevel === "الكل" || item.level === selectedLevel;
      const matchesCategory =
        selectedCategory === "الكل" || item.category === selectedCategory;
      const matchesLanguage =
        selectedLanguage === "الكل" || item.language === selectedLanguage;

      return (
        matchesQuery && matchesLevel && matchesCategory && matchesLanguage
      );
    });
  }, [query, selectedLevel, selectedCategory, selectedLanguage]);

  return (
    <section className="w-full rounded-3xl bg-white/95 shadow-lg shadow-sky-200/40 ring-1 ring-slate-200 backdrop-blur-md">
      <div className="flex flex-col gap-6 p-8">
        <header className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold text-slate-900">
            ابحث عن أفضل الموارد
          </h2>
          <p className="text-sm text-slate-500">
            فلتر سريع لمساعدتك في العثور على المقالات، الدورات، والأدوات التي
            تعزز رحلتك مع Amazon KDP.
          </p>
        </header>

        <label className="relative">
          <span className="sr-only">إبحث عن مورد</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-base text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-200"
            placeholder="كلمات مفتاحية مثل: تصميم، إعلانات، محتوى منخفض..."
          />
          <span className="pointer-events-none absolute inset-y-0 flex items-center px-3 text-slate-400">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M10.5 3a7.5 7.5 0 015.934 12.063l3.251 3.252a1 1 0 01-1.414 1.414l-3.252-3.251A7.5 7.5 0 1110.5 3zm0 2a5.5 5.5 0 100 11 5.5 5.5 0 000-11z"
                fill="currentColor"
              />
            </svg>
          </span>
        </label>

        <div className="grid gap-4 md:grid-cols-3">
          <SelectChipRow
            label="المستوى"
            value={selectedLevel}
            onChange={setSelectedLevel}
            options={["الكل", ...levels]}
          />
          <SelectChipRow
            label="التصنيف"
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={["الكل", ...categories]}
          />
          <SelectChipRow
            label="اللغة"
            value={selectedLanguage}
            onChange={setSelectedLanguage}
            options={["الكل", ...languages]}
          />
        </div>
      </div>

      <div className="border-t border-slate-100 bg-gradient-to-b from-white via-white to-slate-50">
        {filtered.length === 0 ? (
          <p className="px-8 py-10 text-center text-sm text-slate-500">
            لا توجد نتائج مطابقة حالياً. جرّب كلمات مفتاحية مختلفة أو وسع
            الفلاتر.
          </p>
        ) : (
          <ul className="grid gap-6 px-8 py-10 md:grid-cols-2">
            {filtered.map((item) => (
              <li
                key={item.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">
                      {item.category}
                    </span>
                    <span>{new Date(item.published).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-3">
                  <ul className="flex flex-wrap gap-2 text-xs text-slate-500">
                    <li className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                      المستوى: {item.level}
                    </li>
                    <li className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                      اللغة: {item.language}
                    </li>
                    {item.tags.map((tag) => (
                      <li
                        key={`${item.id}-${tag}`}
                        className="rounded-full bg-slate-100 px-3 py-1 text-slate-600"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-200"
                  >
                    فتح المورد
                    <svg
                      viewBox="0 0 24 24"
                      className="ms-2 h-4 w-4"
                      aria-hidden="true"
                    >
                      <path
                        d="M13 5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-2 0V7.414l-8.293 8.293a1 1 0 01-1.414-1.414L17.586 6H14a1 1 0 01-1-1z"
                        fill="currentColor"
                      />
                      <path
                        d="M5 7a2 2 0 012-2h5a1 1 0 010 2H7v10h10v-5a1 1 0 112 0v5a2 2 0 01-2 2H7a2 2 0 01-2-2z"
                        fill="currentColor"
                      />
                    </svg>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

type SelectChipRowProps<T extends string> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: T[];
};

function SelectChipRow<T extends string>({
  label,
  value,
  onChange,
  options,
}: SelectChipRowProps<T>) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option === value;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                isActive
                  ? "border-sky-500 bg-sky-500 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-600"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
