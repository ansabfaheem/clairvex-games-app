export default function Contact() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-8 relative flex items-center justify-center">
      <div className="max-w-[800px] w-full">
        <div className="glass-panel ghost-border p-10 md:p-16 rounded-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="flex flex-col gap-4 mb-10">
            <span className="text-tertiary font-headline font-bold uppercase tracking-[0.3em] text-sm">Intel Access</span>
            <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-on-surface uppercase">Initialize<br/>Comm-Link</h1>
          </div>
          
          <form className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-2 flex-1">
                <label className="text-xs font-bold tracking-widest uppercase text-tertiary">Agent Designation</label>
                <input 
                  type="text" 
                  className="bg-surface-container-lowest border-b-2 border-surface-variant px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors font-headline"
                  placeholder="Enter your name"
                />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <label className="text-xs font-bold tracking-widest uppercase text-tertiary">Encrypted Frequency</label>
                <input 
                  type="email" 
                  className="bg-surface-container-lowest border-b-2 border-surface-variant px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors font-headline"
                  placeholder="Enter your email address"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest uppercase text-tertiary">Transmission Payload</label>
              <textarea 
                rows="5"
                className="bg-surface-container-lowest border-b-2 border-surface-variant px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors font-headline resize-none"
                placeholder="Details of your inquiry..."
              ></textarea>
            </div>
            
            <button type="button" className="mt-4 metallic-glow text-on-primary px-8 py-4 rounded-xl font-headline font-extrabold text-sm uppercase tracking-widest ambient-glow w-fit hover:brightness-110 active:scale-95 transition-all">
              Transmit Data
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
