import { useEffect, useRef } from 'react';
import { MessageSquare, Lightbulb, Code, Rocket } from 'lucide-react';

const Method = () => {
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

  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Audit & Diagnostic',
      description: 'On analyse vos processus métier et identifie les quick wins. 30 minutes pour comprendre vos besoins et définir les priorités.',
      color: 'from-[#00F0FF] to-[#00D4FF]'
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Architecture & Conception',
      description: 'Je conçois l\'architecture technique et les workflows optimaux pour votre cas d\'usage. Validation ensemble avant développement.',
      color: 'from-[#27FB5D] to-[#10B981]'
    },
    {
      number: '03',
      icon: Code,
      title: 'Développement',
      description: 'Je configure votre instance et développe vos workflows sur-mesure. Développement itératif avec points de validation réguliers.',
      color: 'from-[#F472B6] to-[#EC4899]'
    },
    {
      number: '04',
      icon: Rocket,
      title: 'Livraison & Suivi',
      description: 'Tests, mise en prod, documentation. Monitoring continu et support réactif pour garantir la pérennité de vos automatisations.',
      color: 'from-[#FBBF24] to-[#F59E0B]'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="method"
      className="relative py-24 sm:py-32 bg-[#05060B] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/2 left-0 -translate-y-1/2 w-[50vw] h-[70vh] opacity-30"
          style={{
            background: 'radial-gradient(circle at 30% 50%, rgba(0, 240, 255, 0.12), transparent 60%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.2)] mb-6"
          >
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">Méthode</span>
          </div>
          
          <h2 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            Comment ça <span className="gradient-text">marche</span> ?
          </h2>
          
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg text-[#A7B0C8]"
            style={{ transitionDelay: '0.2s' }}
          >
            En tant qu'expert en automatisation et développement, j'accompagne les entreprises B2B 
            dans leur transformation digitale. Chaque solution est conçue sur-mesure pour s'intégrer 
            parfaitement à vos outils existants.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out group relative"
              style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Connector Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-gradient-to-r from-[rgba(0,240,255,0.3)] to-transparent z-0" />
              )}

              <div className="relative bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-2xl p-6 hover:border-[rgba(0,240,255,0.3)] transition-all duration-500 overflow-hidden h-full">
                {/* Step Number */}
                <div className={`text-5xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent mb-4 opacity-50`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-[#F4F6FF] mb-3 group-hover:text-[#00F0FF] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[#A7B0C8] text-sm leading-relaxed">
                  {step.description}
                </p>

                {/* Hover Glow */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.06), transparent 50%)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Method;
