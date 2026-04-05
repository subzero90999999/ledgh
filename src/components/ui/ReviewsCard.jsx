
const ReviewsCard = ({ review }) => {
  return (
    <div className="bg-card p-10 rounded-3xl flex flex-col gap-4 border border-white/5">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-[#FF9C07] text-xl">★</span>
        ))}
      </div>
      
      {/* Текст отзыва */}
      <p className="text-white text-2xl font-medium leading-tight">
        {review.text}
      </p>
      
      <span className="text-gray-400 text-lg">
        {review.author}
      </span>
    </div>
  );
};

export default ReviewsCard;