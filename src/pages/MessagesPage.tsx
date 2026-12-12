import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import {
  FilterBar,
  type CategoryFilter,
  type YearFilter,
} from '../components/FilterBar';
import { MediaCard } from '../components/MediaCard';
import { mediaArchive } from '../data/messages';
import './MessagesPage.css';

export function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<YearFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return mediaArchive.filter((item) => {
      if (selectedYear !== 'All' && item.year !== selectedYear) {
        return false;
      }
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (
        normalizedQuery !== '' &&
        !item.title.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedYear, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedYear('All');
    setSelectedCategory('All');
  };

  return (
    <>
      <section className="page-banner" aria-labelledby="messages-page-heading">
        <div className="container page-banner__inner">
          <span className="page-banner__eyebrow">Media Archive (2025–2026)</span>
          <h1 id="messages-page-heading">Messages &amp; Events</h1>
          <p>
            Search and filter quarterly worship service playlists, youth and family
            camps, outreach highlights, tithes and Lord’s Supper exhortations, and
            standalone Tagalog sermons.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            resultCount={filteredItems.length}
            totalCount={mediaArchive.length}
            onReset={handleResetFilters}
          />

          {filteredItems.length > 0 ? (
            <div className="media-grid">
              {filteredItems.map((item) => (
                <MediaCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <span className="empty-state__icon" aria-hidden="true">
                <SearchX size={28} />
              </span>
              <h2 className="empty-state__title">No matching messages or events</h2>
              <p className="empty-state__desc">
                We couldn’t find any archive items matching your current search or
                filter selection. Try a different keyword or reset the filters.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleResetFilters}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
