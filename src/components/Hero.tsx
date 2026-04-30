import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const WA_NUMBER = '+6281290363691';
const WA_MESSAGE = encodeURIComponent('Halo QuickBrush! Saya ingin cuci sepatu');

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-item');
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
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #2272BB 0%, #0F3A5F 100%)' }}
    >
      {/* Decorative Circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-10 bg-white pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-10 bg-[#38BDF8] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full opacity-5 bg-white pointer-events-none" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            {/* Badge */}

            {/* Headline */}
            <h1
              className="anim-item text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-4"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              QUICK BRUSH<br />
              <span className="text-[#38BDF8]">SHOES CARE & BAGS SPA</span>{' '}
              <span className="inline-block animate-float">⚡</span>
              <br />
            </h1>

            {/* Subheadline */}
            <p
              className="anim-item text-lg text-white/80 mb-8 leading-relaxed max-w-md"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              Solusi tercepat untuk sepatu bersih tanpa ribet.
              Antar-jemput gratis hingga 5 KM.
            </p>

            {/* CTA Buttons */}
            <div
              className="anim-item flex flex-col sm:flex-row gap-3 mb-8"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa text-white font-bold px-8 py-4 rounded-2xl text-base flex items-center justify-center gap-3 shadow-lg"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Chat WhatsApp
              </a>
              <a
                href="#services"
                className="bg-white/15 backdrop-blur-sm border-2 border-white/30 text-white font-bold px-8 py-4 rounded-2xl text-base flex items-center justify-center gap-2 hover:bg-white/25 transition-all"
              >
                Lihat Layanan
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Badges */}
            <div
              className="anim-item flex flex-wrap gap-3"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              {[
                { icon: '⚡', text: 'Express 1 Jam' },
                { icon: '🚚', text: 'Free Pickup' },
                { icon: '⭐', text: 'Trusted Service' },
              ].map((badge) => (
                <span
                  key={badge.text}
                  className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <span>{badge.icon}</span>
                  {badge.text}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Hero Image Card */}
          <div
            className="anim-item hidden md:block"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/images/hero-shoes.jpg"
                  alt="Cuci Sepatu QuickBrush Jakarta"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3A5F]/60 via-transparent to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl">
                  ✨
                </div>
                <div>
                  <p className="text-2xl font-black text-[#0F3A5F]">1000+</p>
                  <p className="text-xs text-gray-500 font-medium">Sepatu Dibersihkan</p>
                </div>
              </div>

              {/* Floating Time Card */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-2xl">
                  ⚡
                </div>
                <div>
                  <p className="text-2xl font-black text-[#0F3A5F]">1 Jam</p>
                  <p className="text-xs text-gray-500 font-medium">Selesai Express</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-xs font-medium">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  );
}
