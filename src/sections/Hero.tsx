import { useEffect, useRef } from 'react';
import { ArrowRight, Play, Shield, Clock, MessageCircle } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: '50+', label: 'Projets livrés' },
    { value: '100%', label: 'Satisfaction client' },
    { value: '24/7', label: 'Support disponible' }
  ];

  const trustBadges = [
    { icon: MessageCircle, label: 'Sans engagement' },
    { icon: Clock, label: 'Réponse sous 24h' },
    { icon: Shield, label: 'RGPD compliant' }
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05060B] pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Cyan Glow */}
        <div 
          className="absolute left-[-10%] top-[20%] w-[70vw] h-[70vh] opacity-60"
          style={{
            background: 'radial-gradient(circle at 40% 50%, rgba(0, 240, 255, 0.22), transparent 60%)',
            filter: 'blur(60px)'
          }}
        />
        
        {/* Secondary Glow */}
        <div 
          className="absolute right-[-20%] bottom-[10%] w-[50vw] h-[50vh] opacity-40"
          style={{
            background: 'radial-gradient(circle at center, rgba(0, 102, 255, 0.2), transparent 60%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Location Tag */}
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            <span className="text-sm text-[#A7B0C8] tracking-wide">
              Tunisie · France · Belgique · Luxembourg
            </span>
          </div>

          {/* Badge */}
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.2)] mb-8"
            style={{ transitionDelay: '0.15s' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">Expert n8n certifié</span>
          </div>

          {/* Headline */}
          <h1 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
            style={{ transitionDelay: '0.2s' }}
          >
            <span className="text-[#F4F6FF]">Automatisez votre</span>
            <br />
            <span className="gradient-text">entreprise</span>
            <span className="text-[#F4F6FF]"> avec</span>
            <br />
            <span className="gradient-text">Nexora Systems</span>
          </h1>

          {/* Subheadline */}
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg sm:text-xl text-[#A7B0C8] leading-relaxed mb-4 max-w-2xl mx-auto"
            style={{ transitionDelay: '0.3s' }}
          >
            Expert en <span className="text-[#00F0FF]">workflows B2B</span>,{' '}
            <span className="text-[#00F0FF]">processus métier</span> et{' '}
            <span className="text-[#00F0FF]">intégrations sur-mesure</span>.
          </p>

          {/* Description */}
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-base text-[#A7B0C8] mb-10"
            style={{ transitionDelay: '0.35s' }}
          >
            Divisez vos tâches répétitives par 10. Résultats en 2 semaines.
          </p>

          {/* CTA Buttons */}
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out flex flex-wrap justify-center gap-4 mb-10"
            style={{ transitionDelay: '0.4s' }}
          >
            <button 
              onClick={() => scrollToSection('#contact')}
              className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#0066FF] text-[#05060B] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 flex items-center gap-2 group"
            >
              Audit Gratuit · 30 min
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('#results')}
              className="px-8 py-4 bg-transparent border border-[rgba(0,240,255,0.3)] text-[#F4F6FF] font-semibold rounded-xl hover:border-[rgba(0,240,255,0.55)] hover:text-[#00F0FF] transition-all duration-300 flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              Voir les résultats
            </button>
          </div>

          {/* Trust Badges */}
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out flex flex-wrap justify-center gap-6 mb-16"
            style={{ transitionDelay: '0.5s' }}
          >
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-[#A7B0C8]">
                <badge.icon className="w-4 h-4 text-[#00F0FF]" />
                {badge.label}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            style={{ transitionDelay: '0.6s' }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-[#A7B0C8]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#05060B] to-transparent" />

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) scale(1) !important;
        }
      `}</style>
    </section>
  );
};

export default Hero;
