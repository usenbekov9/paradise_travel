import TourCard from './TourCard';

export default function TourGrid({ tours }) {
  if (tours.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 text-lg">No tours found matching your criteria.</p>
        <p className="text-slate-400 mt-2">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {tours.map((tour, index) => (
        <TourCard key={tour.id} tour={tour} index={index} />
      ))}
    </div>
  );
}
