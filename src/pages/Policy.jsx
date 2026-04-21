import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Policy() {
  const { slug } = useParams();
  const [policy, setPolicy] = useState(null);

  useEffect(() => {
    fetch('/gameData/policies.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.slug === slug);
        setPolicy(found);
      });
  }, [slug]);

  if (!policy) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-8 flex justify-center text-primary font-headline animate-pulse items-center">
        Initializing Document Protocol...
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-8 relative">
      <div className="max-w-[800px] mx-auto glass-panel ghost-border p-8 md:p-12 rounded-2xl relative z-10">
        <h1 className="text-2xl md:text-5xl font-headline font-black tracking-tighter text-sky-400 uppercase mb-8 pb-4 border-b border-slate-800">
          {policy.title}
        </h1>
        <div className="text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-wrap">
          {policy.content}
        </div>
        <div className="mt-12 pt-6 border-t border-slate-800/50">
          <Link to="/" className="text-xs uppercase tracking-widest font-headline text-slate-500 hover:text-sky-400 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">arrow_back</span> Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
