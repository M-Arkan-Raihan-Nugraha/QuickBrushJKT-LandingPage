import { MapPin, Phone, Mail, Heart } from 'lucide-react';

// Instagram SVG Icon
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const WA_NUMBER = '+6285811909151';
const WA_MESSAGE = encodeURIComponent('Halo QuickBrush! Saya ingin tanya-tanya');

export default function Footer() {
  const navLinks = [
    { label: 'Harga', href: '#pricing' },
    { label: 'Layanan', href: '#services' },
    { label: 'Kenapa Kami', href: '#why-us' },
    { label: 'Testimoni', href: '#testimonials' },
    { label: 'Lokasi', href: '#location' },
  ];

  const services = [
    { name: 'Express Clean (1 Jam)', wa: 'order Express Clean' },
    { name: 'Deep Clean', wa: 'order Deep Clean' },
    { name: 'Shoes & Bag Cleaning', wa: 'order Shoes & Bag Cleaning' },
  ];

  return (
    <footer style={{ background: '#0F3A5F' }} className="text-white">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <img src="/images/logo.jpg" alt="QuickBrush Logo" className="h-12 object-contain rounded-xl border border-white/30 shadow-md" />
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Layanan cuci sepatu express #1 di Jakarta. Bersih dalam 1 jam, pickup gratis, 
              hasil terjamin. Percayakan sepatu kesayanganmu pada kami.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#25D366] rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/quickbrush.jkt/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:quickbrush123@gmail.com"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-black text-white text-sm uppercase tracking-widest mb-5">Navigasi</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-[#38BDF8] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2272BB] group-hover:bg-[#38BDF8] transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-black text-white text-sm uppercase tracking-widest mb-4 mt-7">Layanan</h4>
            <ul className="flex flex-col gap-3">
              {services.map((svc) => (
                <li key={svc.name}>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo QuickBrush! Saya mau ${svc.wa}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 text-sm hover:text-[#38BDF8] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2272BB] group-hover:bg-[#38BDF8] transition-colors" />
                    {svc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white text-sm uppercase tracking-widest mb-5">Kontak</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-8 h-8 bg-[#25D366]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/30 transition-colors">
                    <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">WhatsApp</p>
                    <p className="text-white/80 text-sm font-medium group-hover:text-[#38BDF8] transition-colors">
                      +62 858-1190-9151
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a href="mailto:quickbrush123@gmail.com" className="flex items-start gap-3 group">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors">
                    <Mail className="w-3.5 h-3.5 text-white/60" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">Email</p>
                    <p className="text-white/80 text-sm font-medium group-hover:text-[#38BDF8] transition-colors">
                      quickbrush123@gmail.com
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a href="https://www.instagram.com/quickbrush.jkt/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                  <div className="w-8 h-8 bg-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-pink-500/30 transition-colors">
                    <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">Instagram</p>
                    <p className="text-white/80 text-sm font-medium group-hover:text-[#38BDF8] transition-colors">
                      @quickbrush.jkt
                    </p>
                  </div>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#2272BB]/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">Cabang</p>
                  <p className="text-white/80 text-sm font-medium">Veteran – Bintaro</p>
                  <p className="text-white/80 text-sm font-medium">Fatmawati – Cipete</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/40 text-sm text-center sm:text-left">
          © 2026 QuickBrushJKT. All rights reserved.
        </p>
        <p className="text-white/40 text-sm flex items-center gap-1.5">
          Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for Sneaker Lovers
        </p>
      </div>
    </footer>
  );
}
