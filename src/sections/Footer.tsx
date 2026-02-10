import { Zap, Linkedin, Github, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Smart Automation', href: '#services' },
      { label: 'Applications Mobile', href: '#services' },
      { label: 'Solutions Web', href: '#services' },
      { label: 'Systèmes Intelligents', href: '#services' }
    ],
    company: [
      { label: 'À Propos', href: '#about' },
      { label: 'Résultats', href: '#results' },
      { label: 'Méthode', href: '#method' },
      { label: 'Contact', href: '#contact' }
    ],
    legal: [
      { label: 'Mentions légales', href: '#' },
      { label: 'Confidentialité', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' }
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#05060B] border-t border-[rgba(0,240,255,0.1)] overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] opacity-20"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 102, 255, 0.15), transparent 60%)',
          filter: 'blur(80px)'
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            {/* Logo */}
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 mb-4 group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#0066FF] flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300">
                <Zap className="w-4 h-4 text-[#05060B]" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-[#F4F6FF]">Nexora</span>
                <span className="text-lg font-bold text-[#00F0FF]">Systems</span>
              </div>
            </a>

            <p className="text-sm text-[#A7B0C8] leading-relaxed mb-4">
              Votre expert en automatisation et développement pour transformer votre entreprise.
            </p>

            {/* Social Links */}
            <div className="flex gap-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.15)] flex items-center justify-center text-[#A7B0C8] hover:text-[#00F0FF] hover:border-[rgba(0,240,255,0.3)] transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-[#F4F6FF] font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-[#F4F6FF] font-semibold mb-4 text-sm">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-[#F4F6FF] font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-[#A7B0C8]">hmed.mgh@gmail.com</li>
              <li className="text-[#A7B0C8]">+216 53 396 182</li>
              <li className="text-[#A7B0C8]">Tunis, Tunisie</li>
            </ul>
            <div className="mt-4 text-xs text-[#A7B0C8]">
              Zones d'intervention :
              <div className="flex flex-wrap gap-2 mt-1">
                {['Tunisie', 'France', 'Belgique', 'Luxembourg'].map((zone, i) => (
                  <span key={i} className="px-2 py-0.5 bg-[rgba(0,240,255,0.08)] rounded text-[#00F0FF]">
                    {zone}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.15)] to-transparent mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#A7B0C8]">
            © {currentYear} Nexora Systems. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(link.href)}
                className="text-sm text-[#A7B0C8] hover:text-[#00F0FF] transition-colors duration-300"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
