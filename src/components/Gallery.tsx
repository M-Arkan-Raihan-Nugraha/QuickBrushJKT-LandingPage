import { useEffect, useRef } from 'react';

const shoeImages = [
  { src: '/images/shoes_service/shoe_service.jpg', title: 'Shoe Services' },
  { src: '/images/shoes_service/deep_wash.jpg', title: 'Deep Wash' },
  { src: '/images/shoes_service/recolor.jpg', title: 'Recolor' },
  { src: '/images/shoes_service/sew_glue.jpg', title: 'Sew & Glue' },
  { src: '/images/shoes_service/unyellowing.jpg', title: 'Unyellowing' },
  { src: '/images/shoes_service/upper_wash.jpg', title: 'Upper Wash' },
];

const bagImages = [
  { src: '/images/bags_service/bag_service.jpg', title: 'Bag Services' },
  { src: '/images/bags_service/bag_wash.jpg', title: 'Bag Wash' },
  { src: '/images/bags_service/recolor.jpg', title: 'Bag Recolor' },
  { src: '/images/bags_service/repair.jpg', title: 'Bag Repair' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-gal');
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
    <section id="services" ref={sectionRef} className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-gal text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-blue-50 text-[#2272BB] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-100">
            Layanan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Pilihan <span className="text-gradient">Layanan Terbaik</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Pilih layanan yang sesuai dengan kebutuhan sepatu dan tas kesayangan Anda.
          </p>
        </div>

        {/* Shoes Gallery */}
        <div className="mb-20">
          <h3 className="anim-gal text-2xl font-black text-[#0F3A5F] mb-8 flex items-center gap-3"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}>
            <span className="text-3xl">👟</span> Layanan Sepatu
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {shoeImages.map((img, i) => (
              <div
                key={i}
                className="anim-gal group relative aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <p className="text-white text-xs font-bold">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bags Gallery */}
        <div>
          <h3 className="anim-gal text-2xl font-black text-[#0F3A5F] mb-8 flex items-center gap-3"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}>
            <span className="text-3xl">👜</span> Layanan Tas
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bagImages.map((img, i) => (
              <div
                key={i}
                className="anim-gal group relative aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
              >
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <p className="text-white text-xs font-bold">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
