import { RotateCcw, Search, X } from 'lucide-react';
import {
  MESSAGE_CATEGORIES,
  MESSAGE_YEARS,
  type MessageCategory,
} from '../data/messages';
import './FilterBar.css';

export type YearFilter = 'All' | 2026 | 2025;
export type CategoryFilter = 'All' | MessageCategory;

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedYear: YearFilter;
  onYearChange: (year: YearFilter) => void;
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  resultCount: number;
  totalCount: number;
  onReset: () => void;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedYear,
  onYearChange,
  selectedCategory,
  onCategoryChange,
  resultCount,
  totalCount,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedYear !== 'All' ||
    selectedCategory !== 'All';

  return (
    <section className="filter-bar" aria-label="Filter messages and events">
      <div className="filter-bar__search-wrap">
        <Search size={18} className="filter-bar__search-icon" aria-hidden="true" />
        <label htmlFor="archive-search-input" className="sr-only">
          Search messages and events by title
        </label>
        <input
          id="archive-search-input"
          type="search"
          className="filter-bar__input"
          placeholder="Search sermons, playlists, retreats, or Tagalog titles..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="filter-bar__clear-input"
            onClick={() => onSearchChange('')}
            aria-label="Clear search query"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="filter-bar__groups">
        <div className="filter-bar__group">
          <span className="filter-bar__label" id="year-filter-label">
            Year
          </span>
          <div
            className="filter-bar__pills"
            role="group"
            aria-labelledby="year-filter-label"
          >
            {(['All', ...MESSAGE_YEARS] as const).map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  key={String(year)}
                  type="button"
                  aria-pressed={isActive}
                  className={`filter-bar__pill${isActive ? ' filter-bar__pill--active' : ''}`}
                  onClick={() => onYearChange(year)}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        <div className="filter-bar__group">
          <span className="filter-bar__label" id="category-filter-label">
            Category
          </span>
          <div
            className="filter-bar__pills"
            role="group"
            aria-labelledby="category-filter-label"
          >
            {(['All', ...MESSAGE_CATEGORIES] as const).map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  className={`filter-bar__pill${isActive ? ' filter-bar__pill--active' : ''}`}
                  onClick={() => onCategoryChange(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="filter-bar__footer">
        <span className="filter-bar__count" aria-live="polite">
          Showing <strong>{resultCount}</strong> of <strong>{totalCount}</strong>{' '}
          {totalCount === 1 ? 'item' : 'items'}
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            className="filter-bar__reset"
            onClick={onReset}
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        )}
      </div>
    </section>
  );
}
