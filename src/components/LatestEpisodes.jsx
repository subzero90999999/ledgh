

const EpisodeCard = ({ episode }) => {
  return (
    <div className="bg-castaway-black p-10 rounded-3xl flex items-center gap-10 border border-white/5">
      <img src={episode.img} alt={episode.title} className="w-48 h-48 rounded-2xl object-cover" />
      <div className="flex-1">
        <div className="flex gap-2 text-castaway-teal uppercase font-bold text-xs mb-3">
          <span>{episode.category}</span> / <span>Episode {episode.number}</span>
        </div>
        <h3 className="text-white text-4xl font-semibold mb-6 leading-tight">{episode.title}</h3>
        <p className="text-gray-400 text-lg mb-8 max-w-xl">{episode.description}</p>
        <button className="bg-castaway-teal text-white py-3 px-8 rounded-full font-semibold hover:bg-black hover:text-castaway-teal text-black transition">View Episode Details</button>
      </div>
    </div>
  );
};

const LatestEpisodes = () => {
  const episodesData = [
    { 
      number: 3, 
      category: "Gear", 
      img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300", 
      title: "Should you get outboard audio gear?", 
      description: "In hardware really worth it when it comes to podcasting? The answer is... it depends. Here's our reasons why you might want to consider picking something up."
    },
    { 
      number: 2, 
      category: "Tips & Tricks", 
      img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=300", 
      title: "Mic tricks to take you to the next level", 
      description: "Stop rolling with those default settings on your mic. These small tweaks will take you from sounding good to great."
    },
    { 
      number: 3, 
      category: "Gear", 
      img: "https://www.unicraft.org/wp-content/uploads/2024/02/%D0%BE%D0%B1%D0%BB%D0%BE%D0%B6%D0%BA%D0%B0-7.jpg", 
      title: "The best microphone under $200", 
      description: "With so many microphones on the market, how are you supposed to know what’s the best? Take a look at our top picks."
    }
  ];

  return (
    <section className="bg-castaway-dark py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-white text-6xl font-bold">Latest episodes</h2>
          <button className="bg-castaway-teal text-white py-3 px-8 rounded-full font-semibold hover:bg-blue hover:text-castaway-teal transition">View all episodes</button>
        </div>
        {episodesData.map(ep => <EpisodeCard key={ep.number} episode={ep} />)}
      </div>
    </section>
  );
};

export default LatestEpisodes;