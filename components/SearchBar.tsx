import Link from "next/link";
import type { ChangeEvent } from "react";
import { routes } from "@/lib/routes";
import { Icon } from "./Icon";

interface SearchBarProps {
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
}

/** Search field with the dark filters button beside it. */
export function SearchBar({ placeholder, value, onChange }: SearchBarProps) {
  const controlled = onChange !== undefined;
  return (
    <div className="search">
      <label className="search__field">
        <span className="search__icon">
          <Icon name="search" size={22} strokeWidth={2} color="#555B70" />
        </span>
        <input
          type="search"
          aria-label="Search"
          placeholder={placeholder}
          className="search__input"
          {...(controlled ? { value: value ?? "", onChange: (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value) } : {})}
        />
      </label>
      <Link href={routes.filters} aria-label="Filters" className="search__filters">
        <Icon name="filters" size={22} strokeWidth={2} color="#FFFFFF" />
      </Link>
    </div>
  );
}
