export default function TrustedBySection() {
  return (
    <section className="py-12 bg-slate-950 border-b border-white/5">
      <div className="container mx-auto px-6 flex justify-between items-center opacity-40">
        {['Acme Corp', 'Global Health', 'Tech Systems', 'Future Med', 'Safe Inc'].map(comp => (
          <div key={comp} className="text-xl font-bold tracking-tighter text-white">{comp}</div>
        ))}
      </div>
    </section>
  );
}
