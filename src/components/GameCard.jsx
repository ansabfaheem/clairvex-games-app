export default function GameCard({ game }) {
  const imageUrl = game.image ? `/gameData/${game.image}` : `/brandLogo/C2.jpg`;
  
  // Uniform boxy design
  const layoutClass = "aspect-square w-full h-auto"; 

  return (
    <div className={`group relative overflow-hidden rounded-xl glass-panel ghost-border flex items-end p-4 md:p-5 transition-all duration-500 hover:shadow-[0_0_40px_rgba(88,191,255,0.1)] ${layoutClass}`}>
      <img 
        alt={game.name} 
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
        src={imageUrl} 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
      
      <div className="relative z-10 w-full flex flex-col justify-end h-full">
        <div>
          <span className="bg-tertiary-container text-on-tertiary-container px-2 py-0.5 rounded text-[8px] md:text-[10px] font-bold uppercase tracking-widest mb-2 inline-block">
            {game.category}
          </span>
          <h3 className="text-base md:text-xl font-headline font-bold text-on-surface mb-1 capitalize line-clamp-1">{game.name}</h3>
          <p className="text-on-surface-variant text-[10px] md:text-xs line-clamp-2 mb-3">
            {game.description}
          </p>
        </div>
        
        <div className="flex justify-between items-center mt-auto pt-3 border-t border-slate-800/50">
          <div className="font-headline font-bold text-base md:text-lg text-primary">₹{game.price}</div>
          <a
            href={game.link || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="metallic-glow px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-on-primary font-bold text-[10px] md:text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center gap-1.5"
          >
            Buy <span className="material-symbols-outlined text-[14px]">shopping_cart_checkout</span>
          </a>
        </div>
      </div>
    </div>
  );
}
