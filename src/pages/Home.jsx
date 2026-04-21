import { useState, useEffect } from 'react';
import GameCard from '../components/GameCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const [topGames, setTopGames] = useState([]);

  useEffect(() => {
    fetch('/gameData/products.json')
      .then(res => res.json())
      .then(data => {
        // Select specific most sold games
        const targetNames = [
          'red dead redemption',
          'last of us 1',
          'forza horizon 5',
          'spiderman 2',
          'uncharted 4',
          'grand theft auto 5',
          'ghost of tsushima'
        ];
        const selectedGames = data.filter(game => 
          targetNames.includes(game.name.toLowerCase())
        );
        setTopGames(selectedGames);
      });
  }, []);

  return (
    <main className="relative">
      {/* Hero Section with Custom Background Image */}
      <section className="min-h-screen pt-32 pb-20 px-8 flex flex-col items-center justify-center relative overflow-hidden"
        style={{ backgroundImage: 'url(/landingPage.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>

        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-slate-950/70 z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-primary/20 rounded-full blur-[150px] z-0 pointer-events-none"></div>

        <div className="max-w-[1400px] w-full flex flex-col items-center text-center gap-10 relative z-10 pt-10">
          {/* Intro Content Centered */}
          <div className="flex flex-col gap-4 drop-shadow-2xl items-center">
            <span className="text-tertiary font-headline font-bold uppercase tracking-[0.4em] text-sm md:text-base">GET THE BEST</span>
            <h1 className="text-6xl md:text-[8rem] font-headline font-black tracking-tighter leading-none text-on-surface">
              GAMES IN  <br /> <span className="text-primary italic">YOUR LIBRARY</span>
            </h1>
          </div>

          <p className="text-slate-100 text-lg md:text-xl max-w-2xl font-light leading-relaxed drop-shadow-lg">
            Experience the world of gaming with the affordable deals - Fast and Instant Activation - Lifetime Access
          </p>

          <div className="flex flex-wrap gap-4 pt-8 justify-center">
            <Link to="/games" className="metallic-glow bg-primary text-on-primary px-12 py-5 rounded-2xl font-headline font-extrabold text-sm uppercase tracking-widest ambient-glow hover:brightness-110 transition-all flex items-center gap-3 drop-shadow-[0_0_20px_rgba(0,180,255,0.3)]">
              Explore Games <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-24 px-8 bg-surface-container-low relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="flex flex-col gap-4">
              <h2 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface uppercase">Most Sold Games</h2>
              <div className="h-1 w-24 metallic-glow"></div>
            </div>
            <p className="text-on-surface-variant font-headline text-xs tracking-[0.2em] uppercase max-w-xs text-right">
              Pick Your Fav Games And Activate Instantly On Your Steam Library
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {topGames.map((game, idx) => (
              <GameCard key={game.id} game={game} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
