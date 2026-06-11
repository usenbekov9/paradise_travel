import ReviewCard from './ReviewCard';

const sampleReviews = [
  {
    rating: 5,
    text: 'Absolutely incredible experience! The guides were knowledgeable and the scenery was beyond words.',
    author: 'Michael R.',
    date: 'March 2025',
  },
  {
    rating: 5,
    text: 'Best vacation ever. The yurt stay at Son-Kul was authentic and the food was delicious.',
    author: 'Elena S.',
    date: 'August 2025',
  },
  {
    rating: 4,
    text: 'Great organization and beautiful locations. Would definitely recommend the horse riding tour.',
    author: 'David L.',
    date: 'June 2025',
  },
];

export default function ReviewList({ reviews = sampleReviews }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-xl text-text mb-4">Traveler Reviews</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reviews.map((review, index) => (
          <ReviewCard key={index} {...review} />
        ))}
      </div>
    </div>
  );
}
