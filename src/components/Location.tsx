import { useEffect, useRef } from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const locations = [
  {
    name: 'QuickBrush Veteran – Bintaro',
    address: 'Jl. Depsos Raya No.22B 8, RT.8/RW.1, Bintaro, Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12330, Indonesia',
    area: 'Bintaro · Pesanggrahan · Ciputat',
    hours: 'Setiap Hari: 10.00–22.00',
    phone: '+62 858-1190-9151',
    mapUrl: 'https://maps.app.goo.gl/DvHXBNACddeFZzKo6',
    gradient: 'from-[#2272BB] to-[#38BDF8]',
    emoji: '🏪',
  },
  {
    name: 'QuickBrush Fatmawati – Cipete',
    address: 'Jl. Cipete Utara No.99, RT.13/RW.7, Cipete Utara, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12410',
    area: 'Cipete · Lebak Bulus · Kebayoran Baru',
    hours: 'Setiap Hari: 8.00 am–8.00 pm',
    phone: '+62 855-9119-1322',
    mapUrl: 'https://maps.app.goo.gl/7hX5sBifVaf8dz3V7',
    gradient: 'from-[#0F3A5F] to-[#2272BB]',
    emoji: '🏬',
  },
];

export default function Location() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-loc');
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
    <section id="location" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-loc text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-blue-50 text-[#2272BB] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-blue-100">
            📍 Cabang Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Temukan Kami di <span className="text-gradient">Jakarta</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            2 cabang strategis di Jakarta Selatan. Atau hubungi kami untuk free pickup ke lokasi kamu!
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {locations.map((loc, i) => (
            <div
              key={i}
              className="anim-loc bg-[#F5F7FA] rounded-3xl overflow-hidden border border-gray-100 card-shadow card-shadow-hover transition-all duration-300"
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
            >
              {/* Top Banner */}
              <div className={`bg-gradient-to-r ${loc.gradient} p-6 text-white`}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl">{loc.emoji}</span>
                </div>
                <h3 className="text-xl font-black mb-1">{loc.name}</h3>
                <p className="text-white/80 text-sm">{loc.area}</p>
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex flex-col gap-4 mb-6">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-[#2272BB]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">Alamat</p>
                      <p className="text-gray-700 text-sm font-medium">{loc.address}</p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">Jam Operasional</p>
                      <p className="text-gray-700 text-sm font-medium whitespace-pre-line">{loc.hours}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">Telepon</p>
                      <a href={`tel:${loc.phone}`} className="text-[#2272BB] text-sm font-semibold hover:underline">
                        {loc.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Map Button */}
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl font-bold text-sm bg-[#2272BB] text-white hover:bg-[#0F3A5F] transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <Navigation className="w-4 h-4" />
                  View on Maps
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Pickup Banner */}
        <div
          className="anim-loc rounded-3xl p-6 md:p-8 border-2 border-dashed border-[#2272BB]/30 bg-blue-50 text-center"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <p className="text-4xl mb-3">🚚</p>
          <h3 className="text-xl font-black text-[#0F3A5F] mb-2">Tidak ada waktu ke cabang?</h3>
          <p className="text-gray-500 mb-5">
            Kami siap pickup & delivery ke lokasi kamu!<br />
            <strong className="text-[#2272BB]">Gratis dalam radius 5 KM</strong> dari cabang terdekat.
          </p>
          <a
            href={`https://wa.me/+6281290363691?text=${encodeURIComponent('Halo QuickBrush! Saya mau request pickup ke lokasi saya')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-wa text-white font-bold px-6 py-3 rounded-2xl shadow-lg"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Request Pickup Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
