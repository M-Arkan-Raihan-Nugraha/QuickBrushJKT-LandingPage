import { useEffect, useRef } from 'react';
import { Zap, Shield, Truck, CheckCircle } from 'lucide-react';

const solutions = [
  {
    icon: Zap,
    title: 'Pelopor Cuci Sepatu 1 Jam',
    desc: 'Kami hadir untuk menyelesaikan masalah waktu kamu. Selesai dalam 1 jam, dijamin.',
  },
  {
    icon: Shield,
    title: 'Teknologi Aman untuk Semua Jenis Sepatu',
    desc: 'Dari sneaker, kulit, kanvas, hingga suede — kami pakai metode yang tepat untuk setiap material.',
  },
  {
    icon: Truck,
    title: 'Bisa Pickup & Delivery Gratis',
    desc: 'Antar-jemput gratis radius 5 KM. Kamu duduk santai, kami yang urus semuanya.',
  },
];

export default function Solution() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-sol');
            animElements.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0) translateX(0)';
              }, i * 150);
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
    <section id="features" ref={sectionRef} className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-sol text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-blue-50 text-[#2272BB] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-100">
            Solusi Terbaik
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Solusi Cepat dari{' '}
            <span className="text-gradient">QuickBrush</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Kami hadir untuk semua masalah sepatu kotor kamu dengan standar kualitas tertinggi.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Before After Visual */}
          <div
            className="anim-sol relative"
            style={{ opacity: 0, transform: 'translateX(-30px)', transition: 'all 0.7s ease' }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Before After Image */}
              <div className="relative aspect-[4/3]">
                <img
                  src="/images/before-after.jpg"
                  alt="Before After Cuci Sepatu QuickBrush"
                  className="w-full h-full object-cover"
                />
                {/* Overlay Labels */}
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 flex items-end justify-start p-4">
                    <span className="bg-gray-900/70 text-white text-sm font-bold px-3 py-1.5 rounded-xl backdrop-blur-sm">
                      BEFORE
                    </span>
                  </div>
                  <div className="w-1/2 flex items-end justify-end p-4">
                    <span className="bg-[#2272BB]/90 text-white text-sm font-bold px-3 py-1.5 rounded-xl backdrop-blur-sm">
                      AFTER ✨
                    </span>
                  </div>
                </div>
                {/* Center Divider */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center">
                  <div className="w-0.5 h-full bg-white/80" />
                  <div className="absolute w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <span className="text-[#2272BB] font-black text-xs">VS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Badge */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#2272BB] text-white rounded-2xl px-6 py-3 shadow-lg flex items-center gap-2 whitespace-nowrap">
              <CheckCircle className="w-5 h-5" />
              <span className="font-bold text-sm">Hasil bersih dalam 1 jam!</span>
            </div>
          </div>

          {/* Right: Solution Points */}
          <div className="mt-8 lg:mt-0">
            <div className="flex flex-col gap-6">
              {solutions.map((sol, i) => (
                <div
                  key={i}
                  className="anim-sol flex gap-5 p-5 rounded-2xl border border-blue-50 bg-[#F5F7FA] hover:border-[#2272BB]/30 hover:bg-blue-50/50 transition-all duration-300 card-shadow"
                  style={{ opacity: 0, transform: 'translateX(30px)', transition: `all 0.6s ease ${i * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-[#2272BB] rounded-2xl flex items-center justify-center shadow-lg">
                    <sol.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F3A5F] mb-1">{sol.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{sol.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Guarantee Tag */}
            <div
              className="anim-sol mt-8 p-5 rounded-2xl bg-gradient-to-r from-[#2272BB] to-[#0F3A5F] text-white"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease 0.4s' }}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">🛡️</span>
                <div>
                  <p className="font-bold text-base">Garansi 100% Bersih</p>
                  <p className="text-white/80 text-sm">Tidak bersih? Kami cuci ulang gratis!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
