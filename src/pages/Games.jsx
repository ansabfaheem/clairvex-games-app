import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import GameCard from '../components/GameCard';

export default function Games() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [games, setGames] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(500);
  const [sortBy, setSortBy] = useState("name_asc");

  useEffect(() => {
    fetch('/gameData/products.json')
      .then(res => res.json())
      .then(data => {
        setGames(data);
        const uniqueCategories = [...new Set(data.map(item => item.category))];
        setCategories(uniqueCategories);
        const highestPrice = Math.max(...data.map(item => item.price));
        setMaxPrice(highestPrice > 0 ? highestPrice : 1000);
      });
  }, []);

  const filteredAndSortedGames = useMemo(() => {
    let result = [...games];

    // Filter Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(game =>
        game.name.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query)
      );
    }

    // Filter Category
    if (selectedCategory !== "all") {
      result = result.filter(game => game.category === selectedCategory);
    }

    // Filter Price
    result = result.filter(game => game.price <= maxPrice);

    // Sort
    if (sortBy === "name_asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name_desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [games, selectedCategory, maxPrice, sortBy, searchQuery]);

  return (
    <div className="min-h-screen pt-32 pb-20 px-8 relative">
      <div className="max-w-[1920px] mx-auto flex flex-col gap-6">
        <main className="w-full flex flex-col gap-6">
          <div className="flex justify-between items-end border-b border-surface-variant/50 pb-2">
            <div className="flex items-end gap-3 md:gap-6">
              <h1 className="text-2xl md:text-4xl font-headline font-black tracking-tighter text-on-surface uppercase border-b-2 border-primary -mb-[2.5px] pb-2">Explore Games</h1>
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`border px-3 md:px-4 py-1 md:py-1.5 rounded-full flex items-center gap-1 md:gap-2 mb-[4px] md:mb-[6px] text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all ${isFilterOpen ? 'bg-primary text-on-primary border-primary metallic-glow hover:brightness-110' : 'border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary'}`}
              >
                <span className="material-symbols-outlined text-[14px] md:text-[18px]">tune</span> Filter
              </button>
            </div>
            <span className="text-on-surface-variant text-[10px] md:text-xs font-headline uppercase tracking-widest pb-1 hidden sm:block">{filteredAndSortedGames.length} Assets Found</span>
          </div>

          {isFilterOpen && (
            <aside className="w-full relative z-30 bg-slate-950/95 py-3 md:py-4 border border-slate-800 shadow-xl rounded-xl px-4 animate-in fade-in duration-200">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">

                {/* Category Filter */}
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 w-full md:w-auto">
                  <label className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-on-surface-variant hidden md:block">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant rounded-md p-2 text-on-surface text-xs focus:border-primary outline-none m-0 uppercase font-headline w-full sm:w-auto cursor-pointer"
                  >
                    <option value="all">All Sectors</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Price Filter */}
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 w-full md:w-1/3 xl:w-1/4">
                  <div className="flex justify-between md:block w-full md:w-auto">
                    <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-on-surface-variant hidden md:block">Max Price</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary mt-1 md:mt-0"
                  />
                  <span className="text-xs text-primary font-bold w-full text-right md:w-auto md:min-w-[40px]">₹{maxPrice}</span>
                </div>

                {/* Sort Filter */}
                <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 w-full md:w-auto">
                  <label className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-on-surface-variant hidden md:block">Sort</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant rounded-md p-2 text-on-surface text-xs focus:border-primary outline-none m-0 uppercase font-headline w-full sm:w-auto cursor-pointer"
                  >
                    <option value="name_asc">Title (A-Z)</option>
                    <option value="name_desc">Title (Z-A)</option>
                    <option value="price_asc">Price (Low-High)</option>
                    <option value="price_desc">Price (High-Low)</option>
                  </select>
                </div>
              </div>
            </aside>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
            {filteredAndSortedGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}

            {filteredAndSortedGames.length === 0 && (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-on-surface-variant border border-dashed border-outline-variant rounded-xl glass-panel">
                <span className="material-symbols-outlined text-4xl mb-4 text-primary">search_off</span>
                <p className="font-headline uppercase tracking-widest text-on-surface text-sm">Entha Mwone Ingane?</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
