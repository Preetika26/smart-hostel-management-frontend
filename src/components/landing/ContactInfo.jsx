import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

const ContactInfo = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-3">Get in Touch</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-surface-100 mb-8 leading-tight">
              We're Here to Help <br /> You Grow
            </h3>
            <p className="text-surface-400 text-lg mb-10 leading-relaxed">
              Have questions about our platform or need technical assistance? Our dedicated support team is available round the clock.
            </p>

            <div className="space-y-6">
              {[
                { icon: HiOutlineMail, title: 'Email Us', value: 'hello@smarthostel.com' },
                { icon: HiOutlinePhone, title: 'Call Us', value: '01874292879' },
                { icon: HiOutlineLocationMarker, title: 'Visit Us', value: 'SAS Nagar, Mohali,Punjab' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-surface-100">{item.title}</h4>
                    <p className="text-surface-400 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 md:p-12 shadow-2xl shadow-brand-600/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-surface-200">Full Name</label>
                  <input type="text" className="input-glass w-full px-4 py-3 bg-surface-900" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-surface-200">Email Address</label>
                  <input type="email" className="input-glass w-full px-4 py-3 bg-surface-900" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-surface-200">Message</label>
                <textarea className="input-glass w-full px-4 py-3 bg-surface-900" rows="5" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-lg font-bold shadow-xl shadow-brand-600/10">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
