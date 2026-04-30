import { useEffect, useRef } from 'react';

const reasons = [
  {
    emoji: '⚡',
    title: 'Super Cepat',
    desc: '1 jam selesai untuk Express Clean. Nggak perlu nunggu lama seperti laundry biasa.',
    stat: '60 mnt',
    statLabel: 'Express Time',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    emoji: '🚚',
    title: 'Free Pickup 5 KM',
    desc: 'Antar-jemput gratis dalam radius 5 KM. Kamu stay di rumah, kami yang datang.',
    stat: '5 km',
    statLabel: 'Free Pickup Zone',
    color: 'from-blue-400 to-[#2272BB]',
  },
  {
    emoji: '🧼',
    title: 'Aman untuk Semua Sepatu',
    desc: 'Teknologi & bahan aman untuk berbagai material: kulit, kanvas, suede, mesh, dan lainnya.',
    stat: '100%',
    statLabel: 'Aman & Terpercaya',
    color: 'from-green-400 to-emerald-600',
  },
  {
    emoji: '⭐',
    title: 'Dipercaya Ribuan Pelanggan',
    desc: 'Rating 4.9/5 dari lebih dari 500+ review. Kepercayaan pelanggan adalah prioritas kami.',
    stat: '4.9★',
    statLabel: 'Rating Rata-rata',
    color: 'from-purple-400 to-purple-600',
  },
];

const stats = [
  { value: '1000+', label: 'Sepatu Dibersihkan', emoji: '👟' },
  { value: '500+', label: 'Pelanggan Puas', emoji: '😊' },
  { value: '4.9/5', label: 'Rating Kepuasan', emoji: '⭐' },
  { value: '2', label: 'Cabang di Jakarta', emoji: '📍' },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-why');
            animElements.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why-us" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-why text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-blue-50 text-[#2272BB] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-100">
            Kenapa QuickBrush?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Kenapa Pilih <span className="text-gradient">Kami?</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Bukan sekadar cuci sepatu — kami memberikan pengalaman terbaik dari ujung ke ujung.
          </p>
        </div>

        {/* Reason Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="anim-why group bg-[#F5F7FA] rounded-3xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 card-shadow"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              {/* Emoji */}
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {reason.emoji}
              </div>

              {/* Stat */}
              <div className={`inline-flex items-center bg-gradient-to-r ${reason.color} text-white text-xs font-black px-3 py-1 rounded-full mb-3`}>
                {reason.stat} · {reason.statLabel}
              </div>

              <h3 className="text-lg font-black text-[#0F3A5F] mb-2">{reason.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>

        {/* Social Proof Stats Banner */}
        <div
          className="anim-why rounded-3xl overflow-hidden"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <div
            className="p-8 md:p-12"
            style={{ background: 'linear-gradient(135deg, #2272BB 0%, #0F3A5F 100%)' }}
          >
            <p className="text-center text-white/70 text-sm font-medium uppercase tracking-widest mb-8">
              Angka yang bicara sendiri
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl mb-2">{stat.emoji}</div>
                  <p className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</p>
                  <p className="text-white/60 text-xs font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
