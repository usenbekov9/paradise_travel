export function parseDurationDays(durationOrDays) {
  if (typeof durationOrDays === 'number') return durationOrDays;
  const match = String(durationOrDays).match(/(\d+)/);
  if (!match) return 0;
  const num = parseInt(match[1], 10);
  if (String(durationOrDays).includes('hour')) return num / 24;
  return num;
}

export function filterTours(tours, { search, category, priceRange }) {
  return tours.filter((tour) => {
    const query = search.toLowerCase();
    const matchesSearch =
      !search ||
      tour.title?.toLowerCase().includes(query) ||
      tour.description?.toLowerCase().includes(query) ||
      tour.location?.toLowerCase().includes(query) ||
      tour.categoryKey?.toLowerCase().includes(query) ||
      tour.category?.toLowerCase().includes(query);

    const matchesCategory =
      category === 'all' || tour.categoryKey === category;

    const matchesPrice =
      tour.price >= priceRange.min && tour.price <= priceRange.max;

    return matchesSearch && matchesCategory && matchesPrice;
  });
}

export function sortTours(tours, sortBy) {
  const sorted = [...tours];

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'duration-asc':
      return sorted.sort(
        (a, b) => parseDurationDays(a.durationDays) - parseDurationDays(b.durationDays)
      );
    case 'duration-desc':
      return sorted.sort(
        (a, b) => parseDurationDays(b.durationDays) - parseDurationDays(a.durationDays)
      );
    default:
      return sorted;
  }
}
