export default function Footer({ setLang }: { setLang: (l: 'en' | 'ar') => void }) {
  return (
    <footer className="py-20 bg-slate-950 border-t border-white/10">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="text-2xl font-bold tracking-tighter">User Health</div>
        
        <div>
          <h4 className="font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            {['Features', 'Legal', 'Privacy', 'Contact'].map(i => <li key={i}><a href="#" className="hover:text-white">{i}</a></li>)}
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            {['Terms', 'Privacy Policy'].map(i => <li key={i}><a href="#" className="hover:text-white">{i}</a></li>)}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Language</h4>
          <div className="flex gap-2">
            {(['en', 'ar'] as const).map(l => (
              <button key={l} onClick={() => setLang(l)} className="uppercase text-sm bg-slate-900 px-3 py-1 rounded">{l === 'ar' ? 'العربية' : 'English'}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
