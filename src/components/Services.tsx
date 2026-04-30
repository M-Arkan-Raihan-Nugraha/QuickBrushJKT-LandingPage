import { useEffect, useRef } from 'react';

const WA_NUMBER = '+6281290363691';

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-svc');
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
    <section id="services" ref={sectionRef} className="py-20 md:py-28 bg-[#F5F7FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-svc text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-blue-50 text-[#2272BB] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-100">
            Harga
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Daftar <span className="text-gradient">Harga Layanan</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Dari cuci cepat 1 jam hingga perawatan premium — semua ada di sini.
          </p>
        </div>

        {/* Price List Image */}
        <div 
          className="anim-svc flex justify-center w-full"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <img 
            src="/images/price.jpg" 
            alt="Price List QuickBrush" 
            className="w-full max-w-2xl rounded-3xl shadow-2xl object-contain border border-gray-100"
          />
        </div>

        {/* Bottom Note */}
        <div
          className="anim-svc text-center mt-12"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <p className="text-gray-400 text-sm">
            Harga dapat berbeda berdasarkan jenis & ukuran sepatu. 
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo QuickBrush! Saya mau tanya info harga lengkap')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2272BB] font-semibold ml-1 hover:underline"
            >
              Chat kami untuk info harga lengkap →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
