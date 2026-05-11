import { HiStar } from 'react-icons/hi';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Medical Student',
    content: 'SmartHostel made my move so much easier. The digital room allocation was transparent and the maintenance request system is incredibly fast.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    name: 'David Chen',
    role: 'Engineering Lead',
    content: 'As an admin, I save hours every week on paperwork. The attendance and fee tracking modules are game-changers for our management team.',
    avatar: 'https://i.pravatar.cc/150?u=david',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Hostel Warden',
    content: 'The real-time notifications ensure that I can broadcast urgent messages to all students instantly. A must-have for modern hostels.',
    avatar: 'https://i.pravatar.cc/150?u=michael',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4 bg-surface-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-surface-100 mb-6">What Our Community Says</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 text-amber-500 mb-6">
                  {[1,2,3,4,5].map(star => <HiStar key={star} size={18} />)}
                </div>
                <p className="text-surface-400 italic mb-8 leading-relaxed">
                  "{t.content}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-brand-500/10" />
                <div>
                  <h4 className="font-bold text-surface-100">{t.name}</h4>
                  <p className="text-xs text-brand-600 font-semibold">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
