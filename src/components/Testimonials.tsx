import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rizky Pratama',
    role: 'Mahasiswa UI – Sneaker Enthusiast',
    avatar: '👨‍🎓',
    avatarBg: 'from-blue-400 to-blue-600',
    rating: 5,
    text: 'Gila cepet banget! Bawa Nike Air Force 1 putih yang udah item abis, balik lagi kayak baru keluar box. Emang beneran 1 jam selesai, nggak bohong. Langsung jadi langganan tetap!',
    shoes: 'Nike Air Force 1',
    service: 'Express Clean',
    verified: true,
  },
  {
    name: 'Dinda Aulia',
    role: 'Marketing Manager – Karyawan Swasta',
    avatar: '👩‍💼',
    avatarBg: 'from-pink-400 to-rose-500',
    rating: 5,
    text: 'Sibuk banget kerja, nggak sempet urusin sepatu. QuickBrush bener-bener solusi! Pickup ke kantor, balik dalam 2 jam udah bersih. Pelayanannya ramah banget, pake banget deh!',
    shoes: 'Adidas Stan Smith',
    service: 'Deep Clean',
    verified: true,
  },
  {
    name: 'Fajar Hidayat',
    role: 'Content Creator – Jakarta Selatan',
    avatar: '🧑‍💻',
    avatarBg: 'from-purple-400 to-purple-600',
    rating: 5,
    text: 'Akhirnya nemu tempat cuci sepatu yang bisa dipercaya! New Balance 550 saya kondisinya parah, balik kayak beli baru. Harganya juga reasonable banget. 10/10 recommended!',
    shoes: 'New Balance 550',
    service: 'Deep Clean',
    verified: true,
  },
  {
    name: 'Budi Santoso',
    role: 'Software Engineer – Bintaro',
    avatar: '👨‍💻',
    avatarBg: 'from-green-400 to-emerald-600',
    rating: 5,
    text: 'Udah nyoba beberapa tempat laundry sepatu, QuickBrush paling yang. Proses cepat, hasil bersih, packaging rapi. Free pickup juga bener-bener ada, bukan cuma promo kosong!',
    shoes: 'Vans Old Skool',
    service: 'Express Clean',
    verified: true,
  },
  {
    name: 'Sari Puspita',
    role: 'Guru – Fatmawati',
    avatar: '👩‍🏫',
    avatarBg: 'from-orange-400 to-orange-600',
    rating: 5,
    text: 'Paket shoes & bag-nya worth it banget! Sepatu dan tas saya dicuci sekaligus, hasil keduanya bersih sempurna. Hemat waktu dan hemat biaya. Terima kasih QuickBrush!',
    shoes: 'Converse + Tote Bag',
    service: 'Shoes & Bag Cleaning',
    verified: true,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [active]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const animElements = entry.target.querySelectorAll('.anim-testi');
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
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-28 bg-[#F5F7FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          className="anim-testi text-center mb-16"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="inline-block bg-yellow-50 text-yellow-600 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-yellow-200">
            ⭐ Testimoni Pelanggan
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F3A5F] mb-4">
            Apa Kata <span className="text-gradient">Mereka?</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Ribuan pelanggan sudah percaya. Ini cerita mereka.
          </p>
        </div>

        {/* Featured Testimonial (Large) */}
        <div
          className="anim-testi mb-8"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <div className="relative bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-blue-50 overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote className="w-24 h-24 text-[#2272BB]" />
            </div>

            <div className="relative">
              <div className="flex items-start gap-5 mb-6">
                {/* Avatar */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${testimonials[active].avatarBg} flex items-center justify-center text-3xl flex-shrink-0 shadow-lg`}>
                  {testimonials[active].avatar}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-black text-[#0F3A5F] text-lg">{testimonials[active].name}</h3>
                    {testimonials[active].verified && (
                      <span className="bg-blue-100 text-[#2272BB] text-xs font-bold px-2 py-0.5 rounded-full">✓ Verified</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{testimonials[active].role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 italic">
                "{testimonials[active].text}"
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-50 text-[#2272BB] text-xs font-semibold px-3 py-1 rounded-full">
                  👟 {testimonials[active].shoes}
                </span>
                <span className="bg-green-50 text-green-600 text-xs font-semibold px-3 py-1 rounded-full">
                  ✅ {testimonials[active].service}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Controls & Dots */}
        <div
          className="anim-testi flex items-center justify-between mb-6"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <button
            onClick={prev}
            className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-[#2272BB] hover:text-white hover:border-[#2272BB] transition-all shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 h-2.5 bg-[#2272BB]' : 'w-2.5 h-2.5 bg-gray-200'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-[#2272BB] hover:text-white hover:border-[#2272BB] transition-all shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mini Cards Grid */}
        <div
          className="anim-testi grid sm:grid-cols-3 gap-4 mt-4"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          {testimonials.slice(0, 3).map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
                active === i
                  ? 'border-[#2272BB] bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-blue-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-lg`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-[#0F3A5F] text-sm">{t.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, ri) => (
                      <Star key={ri} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-500 text-xs line-clamp-2">"{t.text}"</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
