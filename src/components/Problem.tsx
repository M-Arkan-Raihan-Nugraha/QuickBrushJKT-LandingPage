import { useEffect, useRef } from 'react';
import { Clock, AlertTriangle, Shield } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    emoji: '😩',
    title: 'Tidak Ada Waktu',
    desc: 'Sepatu kotor menumpuk tapi kesibukan sehari-hari bikin kamu nggak sempat cuci.',
    color: 'bg-red-50',
    iconColor: 'text-red-500',
    borderColor: 'border-red-100',
  },
  {
    icon: AlertTriangle,
    emoji: '😫',
    title: 'Laundry Konvensional Lama',
    desc: 'Laundry biasa minta waktu 2–3 hari. Sepatu kamu butuh segera dipakai lagi!',
    color: 'bg-orange-50',
    iconColor: 'text-orange-500',
    borderColor: 'border-orange-100',
  },
  {
    icon: Shield,
    emoji: '😰',
    title: 'Takut Sepatu Rusak',
    desc: 'Khawatir bahan sepatu kesayangan rusak? Takut luntur, lecet, atau salah cara cuci.',
    color: 'bg-amber-50',
    iconColor: 'text-amber-500',
    borderColor: 'border-amber-100',
  },
];

export default function Problem() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-problem');
            animElements.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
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
    <section ref={sectionRef} className="py-20 md:py-28 bg-[#F5F7FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-problem text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-red-50 text-red-500 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-red-100">
            Masalah Umum
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Masalah yang <span className="text-red-500">Sering Terjadi</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Kamu pasti pernah merasakan salah satu dari masalah ini kan?
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <div
              key={i}
              className={`anim-problem bg-white rounded-2xl p-6 border ${problem.borderColor} card-shadow card-shadow-hover transition-all duration-300`}
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              <div className={`w-14 h-14 ${problem.color} rounded-2xl flex items-center justify-center mb-5 text-2xl`}>
                {problem.emoji}
              </div>
              <h3 className="text-xl font-bold text-[#0F3A5F] mb-3">{problem.title}</h3>
              <p className="text-gray-500 leading-relaxed">{problem.desc}</p>

              {/* Bottom accent */}
              <div className={`mt-5 pt-5 border-t ${problem.borderColor} flex items-center gap-2`}>
                <problem.icon className={`w-4 h-4 ${problem.iconColor}`} />
                <span className={`text-sm font-semibold ${problem.iconColor}`}>
                  Ini masalah nyata...
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Arrow Down */}
        <div className="text-center mt-12">
          <div className="inline-flex flex-col items-center gap-1 text-gray-400">
            <span className="text-sm font-medium">Tapi ada solusinya 👇</span>
          </div>
        </div>
      </div>
    </section>
  );
}
