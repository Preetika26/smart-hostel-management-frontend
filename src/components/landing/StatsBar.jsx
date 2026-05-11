const stats = [
  { label: 'Total Rooms', value: '150+' },
  { label: 'Happy Students', value: '500+' },
  { label: 'Cities Covered', value: '12+' },
  { label: 'Support Rate', value: '99%' },
];

const StatsBar = () => {
  return (
    <section className="bg-brand-600 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-2">
              <p className="text-4xl md:text-5xl font-black text-white tracking-tighter">
                {stat.value}
              </p>
              <p className="text-brand-100 font-medium uppercase tracking-widest text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
