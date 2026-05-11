import { 
  HiOutlineOfficeBuilding, 
  HiOutlineUserCircle, 
  HiOutlineShieldCheck, 
  HiOutlineCalendar, 
  HiOutlineCurrencyDollar, 
  HiOutlineBell 
} from 'react-icons/hi';

const features = [
  {
    icon: HiOutlineOfficeBuilding,
    title: 'Room Management',
    description: 'Efficiently manage room allocations, capacity, and student mappings with our intuitive dashboard.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: HiOutlineUserCircle,
    title: 'Student Portal',
    description: 'A dedicated space for students to view details, request changes, and stay updated.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Security & Monitoring',
    description: 'Enhanced safety protocols and record-keeping for a secure living environment.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: HiOutlineCalendar,
    title: 'Event Management',
    description: 'Coordinate hostel events, meetings, and shared space schedules effortlessly.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: HiOutlineCurrencyDollar,
    title: 'Fee Management',
    description: 'Seamless fee tracking, payment status updates, and transparent record management.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: HiOutlineBell,
    title: 'Smart Notifications',
    description: 'Instant alerts for announcements, deadlines, and important updates via our platform.',
    color: 'bg-rose-50 text-rose-600',
  },
];

const FeaturesGrid = () => {
  return (
    <section className="py-24 px-4 bg-surface-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-3">Our Features</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-surface-100 mb-6">Designed for Modern Hostels</h3>
          <p className="text-surface-400 max-w-2xl mx-auto text-lg">
            Everything you need to manage your hostel operations effectively in one comprehensive digital ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="glass-card p-8 group hover:border-brand-600/30 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-600/10"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                <feature.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-surface-100 mb-3">{feature.title}</h4>
              <p className="text-surface-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
