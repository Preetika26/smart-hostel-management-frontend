import { HiOutlineWifi, HiOutlineTruck, HiOutlineInbox } from 'react-icons/hi';

const amenities = [
  {
    icon: HiOutlineWifi,
    title: 'High Speed WiFi',
    description: 'Blazing fast internet access available 24/7 across the entire hostel premises.',
  },
  {
    icon: HiOutlineInbox,
    title: 'Modern Mess',
    description: 'Hygienic and nutritious meals prepared with care to keep you healthy and energized.',
  },
  {
    icon: HiOutlineTruck,
    title: 'Transportation',
    description: 'Reliable shuttle services connecting you to key points in the city.',
  },
];

const Amenities = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-3">Amenities</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-surface-100 mb-8 leading-tight">
              Comfort That Feels <br /> Like Home
            </h3>
            <p className="text-surface-400 text-lg mb-10 leading-relaxed">
              We go beyond just providing a room. Our facilities are designed to support your lifestyle and academic success.
            </p>
            <div className="space-y-8">
              {amenities.map((item, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex-shrink-0 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-surface-100 mb-1">{item.title}</h4>
                    <p className="text-surface-400 text-sm leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="rounded-2xl overflow-hidden shadow-lg h-64 border border-brand-500/10">
                <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="WiFi" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-48 border border-brand-500/10">
                <img src="https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Food" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg h-48 border border-brand-500/10">
                <img src="https://images.unsplash.com/photo-1557425955-df376b5903c8?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Study" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-64 border border-brand-500/10">
                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Community" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
