import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 w-full pt-16 pb-8 px-8 border-t border-slate-800/50 relative z-40 mt-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 max-w-[1920px] mx-auto pb-12 border-b border-slate-800/50">
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="text-2xl font-black text-sky-400 font-headline italic tracking-tighter">CLAIRVEX GAMES</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Experience the world of gaming with affordable deals. Fast and Instant Activation. Lifetime Access.
          </p>
        </div>
        
        <div className="flex flex-col gap-4 md:ml-auto">
          <h3 className="text-slate-100 font-headline font-bold uppercase tracking-widest text-sm">Quick Links</h3>
          <div className="flex flex-col gap-3 text-xs tracking-widest uppercase">
            <Link to="/" className="text-slate-500 hover:text-sky-300 transition-colors">Home</Link>
            <Link to="/games" className="text-slate-500 hover:text-sky-300 transition-colors">Games</Link>
            <Link to="/contact" className="text-slate-500 hover:text-sky-300 transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-[1920px] mx-auto pt-8">
        <div className="text-slate-600 text-[10px] sm:text-xs tracking-widest uppercase font-bold text-center md:text-left">© {new Date().getFullYear()} CLAIRVEX INTERACTIVE. ALL PROTOCOLS RESERVED.</div>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-sky-400/10 transition-colors cursor-pointer group">
            <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-sky-400">share</span>
          </div>
          <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-sky-400/10 transition-colors cursor-pointer group">
            <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-sky-400">forum</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
