import { Link } from 'react-router-dom';
import { HiOutlineArrowRight, HiOutlinePlay } from 'react-icons/hi';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-brand-500/5 to-transparent blur-3xl" />
      <div className="absolute -top-24 -left-24 -z-10 w-96 h-96 bg-brand-600/5 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-600"></span>
            </span>
            Premium Hostel Management
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-surface-100 leading-[1.1] mb-6 animate-fade-in-up">
            Better Living, <br />
            <span className="text-brand-600">Smarter Management.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-surface-400 max-w-xl mb-10 leading-relaxed animate-fade-in-up stagger-1">
            Streamline your hostel operations with our comprehensive, digital-first management system. Built for administrators, designed for students.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 animate-fade-in-up stagger-2">
            <Link to="/signup" className="btn-primary px-10 py-4 text-lg flex items-center gap-2 w-full sm:w-auto justify-center group shadow-xl shadow-brand-600/20">
              Get Started Free <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            {/* <button className="flex items-center gap-3 px-8 py-4 text-lg font-bold text-surface-200 hover:text-brand-600 transition-all group w-full sm:w-auto justify-center">
              <div className="w-12 h-12 rounded-full border-2 border-brand-500/20 flex items-center justify-center group-hover:bg-brand-50 transition-colors">
                <HiOutlinePlay className="text-brand-600 ml-1" />
              </div>
              Watch Demo
            </button> */}
          </div>

          <div className="mt-12 flex items-center gap-6 animate-fade-in-up stagger-3">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-surface-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                </div>
              ))}
            </div>
            <p className="text-sm text-surface-500">
              <span className="font-bold text-surface-200">500+</span> students already using SmartHostel
            </p>
          </div>
        </div>

        <div className="flex-1 relative animate-fade-in-up stagger-2">
          <div className="relative z-10 glass-card p-2 rounded-3xl shadow-2xl overflow-hidden border-brand-500/10">
            <div className="rounded-2xl bg-surface-900 aspect-[4/3] flex items-center justify-center relative group">
              <img 
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000" 
                alt="Hostel Life" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white rounded-2xl border-white/10 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-surface-550 font-bold">Smart Attendance</p>
                    <p className="text-surface-600 text-xs">Real-time tracking enabled</p>
                  </div>
                  <div className="bg-brand-600 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-tighter">
                    Live Now
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-600/10 rounded-full blur-2xl -z-10" />
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-2xl -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
