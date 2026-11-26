"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { SearchBar } from "@/components/SearchBar";
import { TagRow } from "@/components/Tag";
import { activities, browseFilters, type FilterKey } from "@/lib/activities";
import { routes } from "@/lib/routes";

type Selection = FilterKey | "all";

export function BrowseView() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Selection>("all");
  // "Filtered by" chips from the Filters screen. Removing one lifts that filter.
  const [programme, setProgramme] = useState(true);
  const [upcomingOnly, setUpcomingOnly] = useState(true);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activities.filter((a) => {
      if (selected !== "all" && a.filter !== selected) return false;
      if (!q) return true;
      return [a.title, a.organizer, a.typeLabel].some((s) => s.toLowerCase().includes(q));
    });
    // The programme and "upcoming" chips are display-only until the Filters
    // screen exists; all sample activities are upcoming and relevant.
  }, [query, selected]);

  const activeFilters = [
    programme && { key: "programme", label: "Architectural Eng.", clear: () => setProgramme(false) },
    upcomingOnly && { key: "upcoming", label: "Upcoming", clear: () => setUpcomingOnly(false) },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  return (
    <>
      <h1 className="page-title">Browse activities</h1>

      <SearchBar placeholder="Search by name, club or organizer" value={query} onChange={setQuery} />

      <div className="chips" role="group" aria-label="Category">
        {browseFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            className="chip"
            aria-pressed={selected === f.key}
            onClick={() => setSelected(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {activeFilters.length > 0 && (
        <div className="filter-summary">
          <span className="filter-summary__label">Filtered by</span>
          {activeFilters.map((f) => (
            <button key={f.key} type="button" className="chip" aria-pressed="true" aria-label={`Remove filter ${f.label}`} onClick={f.clear}>
              {f.label}
              <Icon name="close" size={14} strokeWidth={2.2} />
            </button>
          ))}
          <Link href={routes.filters} className="filter-summary__edit">
            Edit
          </Link>
        </div>
      )}

      <div className="result-bar">
        <span className="result-bar__count" aria-live="polite">
          {results.length} {results.length === 1 ? "activity" : "activities"}
        </span>
        <button type="button" className="link-button">
          Soonest first <Icon name="chevronDown" size={16} strokeWidth={2} />
        </button>
      </div>

      {results.length === 0 ? (
        <p className="card empty">No activities match your search.</p>
      ) : (
        <div className="stack-12" style={{ marginTop: -6 }}>
          {results.map((a) => (
            <Link key={a.slug} href={routes.activity(a.slug)} className="card list-card">
              <PhotoPlaceholder
                label={a.title}
                background={a.photo.background}
                icon={a.photo.icon}
                width={84}
                height={84}
                radius={12}
                iconSize={26}
                caption={false}
              />
              <span className="list-card__body">
                <TagRow labels={[{ label: a.typeLabel }, { label: a.audience, external: a.audience === "External" }]} />
                <span className="list-card__title">{a.title}</span>
                <span className="list-card__organizer">{a.organizer}</span>
                <span className="list-card__date">
                  <Icon name="calendar" size={15} strokeWidth={2} />
                  {a.dateLabel}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
