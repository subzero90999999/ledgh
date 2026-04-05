import React from 'react';
import ReviewsCard from './ui/ReviewsCard';

// Моковые данные (в реальном проекте они могут приходить с сервера)
const reviewsData = [
  { id: 1, stars: 5, text: "I can’t recommend this podcast enough", author: "Betty Gould" },
  { id: 2, stars: 5, text: "Jacob is the best in the business", author: "Adam Wolff" },
  { id: 3, stars: 5, text: "A must-listen for anyone in tech", author: "Brendan McCaffrey" },
  { id: 4, stars: 5, text: "Every episode is a gem!", author: "Marcus Brown" },
  { id: 5, stars: 5, text: "Whoa what a podcast!", author: "Jessica White" },
  { id: 6, stars: 5, text: "One of the best tech podcasts ever", author: "Scott Adams" }
];

const Reviews = () => {
  return (
    <section className="bg-castaway-dark py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Сетка: 1 колонка на мобилках, 2 на планшетах, 3 на десктопе */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {reviewsData.map((item) => (
            <ReviewsCard key={item.id} review={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;