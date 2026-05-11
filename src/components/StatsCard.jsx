const StatsCard = ({ icon: Icon, label, value, color = 'brand', className = '' }) => {
  const colorMap = {
    brand: 'from-brand-500/10 to-brand-600/5 border-brand-500/10 text-brand-600',
    green: 'from-emerald-500/10 to-emerald-600/5 border-emerald-500/10 text-emerald-600',
    red: 'from-red-500/10 to-red-600/5 border-red-500/10 text-red-600',
    amber: 'from-amber-500/10 to-amber-600/5 border-amber-500/10 text-amber-600',
    purple: 'from-purple-500/10 to-purple-600/5 border-purple-500/10 text-purple-600',
    sky: 'from-sky-500/10 to-sky-600/5 border-sky-500/10 text-sky-600',
  };

  const iconColorMap = {
    brand: 'bg-brand-500/10 text-brand-600',
    green: 'bg-emerald-500/10 text-emerald-600',
    red: 'bg-red-500/10 text-red-600',
    amber: 'bg-amber-500/10 text-amber-600',
    purple: 'bg-purple-500/10 text-purple-600',
    sky: 'bg-sky-500/10 text-sky-600',
  };

  return (
    <div
      className={`glass-card glass-card-hover bg-gradient-to-br ${colorMap[color]} p-6 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-surface-400 mb-1">{label}</p>
          <p className="text-3xl font-bold text-surface-100">{value}</p>
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColorMap[color]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
