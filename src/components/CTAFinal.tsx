import { useEffect, useRef } from 'react';

const WA_NUMBER = '+6281290363691';
const WA_MESSAGE = encodeURIComponent('Halo QuickBrush! Saya mau cuci sepatu sekarang');

export default function CTAFinal() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-cta');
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
    <section
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #2272BB 0%, #0F3A5F 100%)' }}
    >
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10 bg-white -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 bg-[#38BDF8] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      
      {/* Dots Pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div
          className="anim-cta inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 text-sm font-semibold text-white mb-8"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="w-2 h-2 bg-[#38BDF8] rounded-full animate-pulse" />
          Booking Sekarang, Selesai Hari Ini!
        </div>

        {/* Headline */}
        <h2
          className="anim-cta text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-6"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          Sepatu Kotor?<br />
          <span className="text-[#38BDF8]">Jangan Tunggu</span> Lama.
        </h2>

        {/* Sub */}
        <p
          className="anim-cta text-white/80 text-xl mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          Booking sekarang, selesai dalam <strong className="text-white">1 jam</strong>.<br />
          Free pickup. Hasil bersih dijamin.
        </p>

        {/* Big CTA Button */}
        <div
          className="anim-cta flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-black text-xl px-10 py-5 rounded-2xl shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <svg className="w-7 h-7 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Chat WhatsApp Sekarang
          </a>
        </div>

        {/* Trust Tags */}
        <div
          className="anim-cta flex flex-wrap justify-center gap-3 mt-10"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          {[
            { icon: '⚡', text: 'Respon dalam 5 menit' },
            { icon: '🚚', text: 'Free pickup 5 KM' },
            { icon: '💰', text: 'Harga terjangkau' },
            { icon: '🛡️', text: 'Garansi bersih' },
          ].map((tag) => (
            <span
              key={tag.text}
              className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium text-white"
            >
              <span>{tag.icon}</span>
              {tag.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
