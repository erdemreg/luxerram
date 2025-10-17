export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Logo and tagline */}
          <div className="md:col-span-2">
            <h3 className="font-playfair text-2xl sm:text-3xl mb-3 sm:mb-4 tracking-widest">
              LUXERRAM
            </h3>
            <p className="text-white/70 leading-relaxed max-w-md text-sm sm:text-base">
              Ultra-luxury creative agency crafting premium branding, social media production, and strategic consulting.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-inter font-semibold uppercase tracking-wider text-xs sm:text-sm mb-3 sm:mb-4">
              Hızlı Linkler
            </h4>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <a href="#about" className="text-white/70 hover:text-luxury-gold transition-colors text-sm">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/70 hover:text-luxury-gold transition-colors text-sm">
                  Hizmetler
                </a>
              </li>
              <li>
                <a href="#showcase" className="text-white/70 hover:text-luxury-gold transition-colors text-sm">
                  Çalışmalar
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-luxury-gold transition-colors text-sm">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-inter font-semibold uppercase tracking-wider text-xs sm:text-sm mb-3 sm:mb-4">
              Yasal
            </h4>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <a href="/privacy" className="text-white/70 hover:text-luxury-gold transition-colors text-sm">
                  Gizlilik Politikası
                </a>
              </li>
              <li>
                <a href="/terms" className="text-white/70 hover:text-luxury-gold transition-colors text-sm">
                  Hizmet Şartları
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-white/50 text-xs sm:text-sm">
            © {new Date().getFullYear()} LUXERRAM — Firman İçin Değer.
          </p>
          <div className="flex gap-6">
            <a
              href="https://instagram.com/luxerram"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-luxury-gold transition-colors text-xs sm:text-sm uppercase tracking-wider"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com/company/luxerram"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-luxury-gold transition-colors text-xs sm:text-sm uppercase tracking-wider"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

