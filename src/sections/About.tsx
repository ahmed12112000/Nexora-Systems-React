import { useEffect, useRef } from 'react';
import { Target, Zap, Handshake, TrendingUp, Users, Award } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Target,
      title: 'Notre Vision',
      description: 'Démocratiser l\'accès à l\'innovation technologique pour toutes les entreprises',
      color: 'from-[#00F0FF] to-[#00D4FF]'
    },
    {
      icon: Zap,
      title: 'Notre Approche',
      description: 'Solutions sur mesure, performance maximale, innovation continue',
      color: 'from-[#27FB5D] to-[#10B981]'
    },
    {
      icon: Handshake,
      title: 'Nos Valeurs',
      description: 'Excellence, transparence, et engagement envers votre réussite',
      color: 'from-[#F472B6] to-[#EC4899]'
    }
  ];

  const highlights = [
    { icon: TrendingUp, value: '50+', label: 'Projets Livrés' },
    { icon: Users, value: '100%', label: 'Satisfaction Client' },
    { icon: Award, value: '5+', label: 'Ans d\'Expérience' }
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-32 bg-[#05060B] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(0, 102, 255, 0.15), transparent 70%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.2)] mb-6"
          >
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">À Propos</span>
          </div>
          
          <h2 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            Pourquoi choisir{' '}
            <span className="gradient-text">Nexora Systems</span> ?
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left Column - Text Content */}
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out"
            style={{ transitionDelay: '0.2s' }}
          >
            <p className="text-lg text-[#A7B0C8] leading-relaxed mb-6">
              Nous sommes une société de développement logiciel spécialisée dans les technologies de pointe. 
              Notre mission est de transformer vos idées en solutions digitales innovantes qui propulsent votre business.
            </p>
            <p className="text-lg text-[#A7B0C8] leading-relaxed mb-8">
              Avec une expertise approfondie en automatisation intelligente, développement d'applications et 
              systèmes sur mesure, nous créons des solutions qui non seulement répondent à vos besoins actuels, 
              mais anticipent aussi les défis de demain.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4">
              {highlights.map((item, index) => (
                <div 
                  key={index}
                  className="text-center p-4 bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-xl"
                >
                  <item.icon className="w-6 h-6 text-[#00F0FF] mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{item.value}</div>
                  <div className="text-xs text-[#A7B0C8]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Values Cards */}
          <div className="space-y-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="reveal opacity-0 translate-x-8 transition-all duration-700 ease-out group"
                style={{ transitionDelay: `${0.2 + index * 0.15}s` }}
              >
                <div className="relative bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-2xl p-6 hover:border-[rgba(0,240,255,0.3)] hover:translate-x-2 transition-all duration-300 overflow-hidden">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <value.icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-lg font-bold text-[#F4F6FF] mb-2">
                        {value.title}
                      </h3>
                      <p className="text-[#A7B0C8] leading-relaxed text-sm">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div 
          className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out"
          style={{ transitionDelay: '0.6s' }}
        >
          <div className="relative bg-gradient-to-br from-[rgba(0,240,255,0.1)] to-[rgba(0,102,255,0.05)] border border-[rgba(0,240,255,0.25)] rounded-2xl p-8 sm:p-10 overflow-hidden text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F6FF] mb-4">
                Prêt à transformer votre business ?
              </h3>
              <p className="text-[#A7B0C8] mb-8">
                Discutons de votre projet et voyons comment nous pouvons vous aider à atteindre vos objectifs.
              </p>
              <button 
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#0066FF] text-[#05060B] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300"
              >
                Réserver mon audit gratuit
              </button>
            </div>

            {/* Background Glow */}
            <div 
              className="absolute top-0 right-0 w-64 h-64 opacity-50"
              style={{
                background: 'radial-gradient(circle, rgba(0, 240, 255, 0.2), transparent 70%)',
                filter: 'blur(40px)'
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) !important;
        }
      `}</style>
    </section>
  );
};

export default About;
