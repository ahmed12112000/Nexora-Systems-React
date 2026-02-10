import { useEffect, useRef, useState } from 'react';
import { 
  Settings, 
  Smartphone, 
  Globe, 
  Brain, 
  Rocket, 
  Lightbulb,
  Check,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  color: string;
  slug: string;
}

const Services = ({ onServiceClick }: { onServiceClick: (service: Service) => void }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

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

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 300);
    }
  };

  const services: Service[] = [
    {
      icon: Settings,
      title: 'Smart Automation',
      description: 'Automatisez vos workflows avec n8n et des solutions sur mesure qui fonctionnent 24/7.',
      features: [
        'Intégration n8n avancée',
        'Automatisation des processus métier',
        'Connexion multi-plateformes',
        'Workflows intelligents'
      ],
      color: 'from-[#00F0FF] to-[#00D4FF]',
      slug: 'smart-automation'
    },
    {
      icon: Smartphone,
      title: 'Applications Mobile',
      description: 'Apps natives et cross-platform performantes pour iOS et Android.',
      features: [
        'React Native / Flutter',
        'UI/UX moderne',
        'Performance optimale',
        'iOS & Android'
      ],
      color: 'from-[#27FB5D] to-[#10B981]',
      slug: 'applications-mobile'
    },
    {
      icon: Globe,
      title: 'Solutions Web',
      description: 'Sites web et e-commerce nouvelle génération, rapides et SEO optimisés.',
      features: [
        'E-commerce sur mesure',
        'Progressive Web Apps',
        'Design responsive',
        'SEO optimisé'
      ],
      color: 'from-[#F472B6] to-[#EC4899]',
      slug: 'solutions-web'
    },
    {
      icon: Brain,
      title: 'Systèmes Intelligents',
      description: 'Intelligence artificielle et solutions dopamine pour votre business.',
      features: [
        'AI & Machine Learning',
        'Outils de productivité',
        'Systèmes de recommandation',
        'Analytics avancés'
      ],
      color: 'from-[#A78BFA] to-[#8B5CF6]',
      slug: 'systemes-intelligents'
    },
    {
      icon: Rocket,
      title: 'Transformation Digitale',
      description: 'Modernisez votre infrastructure technologique avec les meilleures pratiques.',
      features: [
        'Migration cloud',
        'Architecture moderne',
        'CI/CD pipelines',
        'DevOps best practices'
      ],
      color: 'from-[#FBBF24] to-[#F59E0B]',
      slug: 'transformation-digitale'
    },
    {
      icon: Lightbulb,
      title: 'Consulting Tech',
      description: 'Conseil stratégique et accompagnement pour votre croissance digitale.',
      features: [
        'Audit technique',
        'Stratégie digitale',
        'Formation équipes',
        'Support continu'
      ],
      color: 'from-[#60A5FA] to-[#3B82F6]',
      slug: 'consulting-tech'
    }
  ];

  const specializations = [
    { name: 'Startups', icon: Rocket },
    { name: 'PME', icon: Globe },
    { name: 'E-Commerce', icon: Smartphone },
    { name: 'Fintech', icon: Brain },
    { name: 'Santé', icon: Settings },
    { name: 'Éducation', icon: Lightbulb },
    { name: 'Immobilier', icon: Globe },
    { name: 'Retail', icon: Smartphone }
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-24 sm:py-32 bg-[#05060B] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0, 102, 255, 0.15), transparent 60%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Specializations Horizontal Scroll */}
        <div className="mb-20">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 mb-8">
            <h3 
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-xl font-semibold text-[#F4F6FF]"
            >
              Nos spécialisations
            </h3>
          </div>
          
          <div className="relative">
            {/* Scroll Buttons */}
            {canScrollLeft && (
              <button 
                onClick={() => scroll('left')}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#11152B] border border-[rgba(0,240,255,0.3)] flex items-center justify-center text-[#00F0FF] hover:bg-[rgba(0,240,255,0.1)] transition-all"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
            )}
            {canScrollRight && (
              <button 
                onClick={() => scroll('right')}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#11152B] border border-[rgba(0,240,255,0.3)] flex items-center justify-center text-[#00F0FF] hover:bg-[rgba(0,240,255,0.1)] transition-all"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            )}

            {/* Scroll Container */}
            <div 
              ref={scrollRef}
              onScroll={checkScroll}
              className="flex gap-4 overflow-x-auto scrollbar-hide px-6 sm:px-8 lg:px-12 pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {specializations.map((spec, index) => (
                <div
                  key={index}
                  className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out flex-shrink-0"
                  style={{ transitionDelay: `${0.05 * index}s` }}
                >
                  <div className="flex items-center gap-3 px-6 py-4 bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-xl hover:border-[rgba(0,240,255,0.3)] hover:bg-[rgba(0,240,255,0.05)] transition-all duration-300 cursor-pointer group">
                    <spec.icon className="w-5 h-5 text-[#00F0FF] group-hover:scale-110 transition-transform" />
                    <span className="text-[#F4F6FF] font-medium whitespace-nowrap">{spec.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <div 
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.2)] mb-6"
            >
              <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">Nos Services</span>
            </div>
            
            <h2 
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
              style={{ transitionDelay: '0.1s' }}
            >
              Des solutions complètes pour{' '}
              <span className="gradient-text">propulser</span> votre entreprise
            </h2>
            
            <p 
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg text-[#A7B0C8]"
              style={{ transitionDelay: '0.2s' }}
            >
              De l'automatisation intelligente aux applications sur mesure, nous créons des solutions 
              qui transforment votre vision en réalité.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out group"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="relative h-full bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-2xl p-6 sm:p-8 hover:border-[rgba(0,240,255,0.3)] transition-all duration-500 overflow-hidden">
                  {/* Top Gradient Line */}
                  <div 
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                  />
                  
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} bg-opacity-20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#F4F6FF] mb-3 group-hover:text-[#00F0FF] transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-[#A7B0C8] mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {service.features.slice(0, 3).map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3 text-sm text-[#A7B0C8]">
                        <div className="w-5 h-5 rounded-full bg-[rgba(0,240,255,0.1)] flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-[#00F0FF]" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <button 
                    onClick={() => onServiceClick(service)}
                    className="flex items-center gap-2 text-[#00F0FF] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <span>En savoir plus</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>

                  {/* Hover Glow */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.08), transparent 50%)'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Services;
export type { Service };
