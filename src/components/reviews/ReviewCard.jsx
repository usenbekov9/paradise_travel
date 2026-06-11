import { FiStar, FiUser } from 'react-icons/fi';

export default function ReviewCard({ rating, text, author, date }) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            className={`w-4 h-4 ${i < rating ? 'text-accent fill-accent' : 'text-slate-300'}`}
          />
        ))}
      </div>
      <p className="text-slate-600 leading-relaxed mb-4">{text}</p>
      <div className="flex items-center gap-2 text-sm">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <FiUser className="w-4 h-4 text-primary" />
        </div>
        <div>
          <span className="font-medium text-text">{author}</span>
          {date && <span className="text-slate-400 ml-2">{date}</span>}
        </div>
      </div>
    </div>
  );
}
