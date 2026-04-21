import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      navigate(`/games?search=${encodeURIComponent(searchQuery)}`);
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,180,255,0.08)]">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-[1920px] mx-auto relative">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-black tracking-tighter text-sky-400 italic font-headline flex items-center gap-4">
            <img src="/brandLogo/C2.jpg" alt="Logo" className="h-8 w-8 rounded-full object-cover" />
            <span className="hidden sm:inline">CLAIRVEX GAMES</span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-8 font-headline tracking-tight text-sm uppercase">
          <Link to="/" className={`${isActive('/') ? 'text-sky-400 font-bold border-b border-sky-400 pb-1' : 'text-slate-300 hover:text-sky-200 transition-colors'}`}>Home</Link>
          <Link to="/games" className={`${isActive('/games') ? 'text-sky-400 font-bold border-b border-sky-400 pb-1' : 'text-slate-300 hover:text-sky-200 transition-colors'}`}>Games</Link>
          <Link to="/contact" className={`${isActive('/contact') ? 'text-sky-400 font-bold border-b border-sky-400 pb-1' : 'text-slate-300 hover:text-sky-200 transition-colors'}`}>Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-slate-900 rounded-full px-3 py-1.5 border border-slate-700 focus-within:border-primary transition-colors mr-2">
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-slate-200 font-headline placeholder-slate-500 w-32 focus:w-48 transition-all"
            />
            <button type="submit" className="material-symbols-outlined text-slate-400 text-lg hover:text-primary transition-colors">search</button>
          </form>

          <div className="hidden sm:flex gap-2">
            <span className="material-symbols-outlined text-slate-300 cursor-pointer hover:bg-sky-400/10 transition-all p-2 rounded-full">shopping_cart</span>
            <span className="material-symbols-outlined text-slate-300 cursor-pointer hover:bg-sky-400/10 transition-all p-2 rounded-full">account_circle</span>
          </div>
          <Link to="/games" className="hidden sm:inline-block bg-primary text-on-primary px-6 py-2 rounded-lg font-headline font-bold text-xs uppercase tracking-widest active:scale-95 duration-150 transition-all">Initialize</Link>

          <button className="lg:hidden text-slate-300 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
        <div className="bg-gradient-to-r from-sky-400/20 to-transparent h-[1px] w-full absolute bottom-0 left-0"></div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-primary/20 flex flex-col py-4 px-8 gap-4 font-headline uppercase text-sm z-50 shadow-2xl">
          {/* Mobile Search Bar */}
          <form onSubmit={handleSearch} className="flex items-center bg-slate-900 rounded-lg px-3 py-2 border border-slate-700 mb-2">
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-slate-200 font-headline placeholder-slate-500 w-full"
            />
            <button type="submit" className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors">search</button>
          </form>

          <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`${isActive('/') ? 'text-sky-400' : 'text-slate-300'} py-2 border-b border-slate-800/50`}>Home</Link>
          <Link to="/games" onClick={() => setMobileMenuOpen(false)} className={`${isActive('/games') ? 'text-sky-400' : 'text-slate-300'} py-2 border-b border-slate-800/50`}>Games</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className={`${isActive('/contact') ? 'text-sky-400' : 'text-slate-300'} py-2 border-b border-slate-800/50`}>Contact</Link>

          <div className="flex justify-between items-center pt-4">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-slate-300 cursor-pointer">shopping_cart</span>
              <span className="material-symbols-outlined text-slate-300 cursor-pointer">account_circle</span>
            </div>
            <Link to="/games" onClick={() => setMobileMenuOpen(false)} className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold text-xs">Initialize</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
