import { useEffect, useMemo, useState } from 'react';

import { SearchResult, searchIndex } from '@/data/mockData';

export function useSearch(debounceMs = 300) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return searchIndex;

    return searchIndex.filter(
      (item: SearchResult) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.interests.some((interest) => interest.includes(q)),
    );
  }, [debouncedQuery]);

  return { query, setQuery, results, debouncedQuery };
}
