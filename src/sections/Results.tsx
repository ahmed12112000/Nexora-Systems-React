import { useEffect, useRef } from 'react';
import { TrendingUp, Users, Clock, Zap, ArrowRight } from 'lucide-react';

const Results = () => {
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

  const caseStudies = [
    {
      metric: '3.4x',
      metricLabel: 'plus de leads',
      client: 'SaaS Tunisie',
      title: 'Lead Gen AI Autonome',
      description: 'Scraping LinkedIn + enrichissement Apollo + emails GPT-4 personnalisés. Pipeline 100% automatisé.',
      icon: Users,
      color: 'from-[#00F0FF] to-[#0066FF]'
    },
    {
      metric: '90%',
      metricLabel: 'de relances en moins',
      client: 'Fiduciaire Suisse',
      title: 'Collecte KYC Automatisée',
      description: 'Relances WhatsApp + Email. OCR validation. Archivage GED automatique. Conformité totale.',
      icon: TrendingUp,
      color: 'from-[#27FB5D] to-[#10B981]'
    },
    {
      metric: '12h',
      metricLabel: 'économisées/semaine',
      client: 'Fintech Luxembourg',
      title: 'Réconciliation Bancaire',
      description: 'Agrégation Stripe + Qonto + Spendesk. Rapprochement auto. Alertes anomalies Slack.',
      icon: Clock,
      color: 'from-[#F472B6] to-[#EC4899]'
    },
    {
      metric: 'Temps réel',
      metricLabel: 'synchronisation',
      client: 'E-com Belgique',
      title: 'Stocks Omnicanal',
      description: 'Shopify + Amazon + ERP synchronisés. Alertes rupture prédictives. Zéro survente.',
      icon: Zap,
      color: 'from-[#FBBF24] to-[#F59E0B]'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="results"
      className="relative py-24 sm:py-32 bg-[#05060B] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0, 102, 255, 0.12), transparent 60%)',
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
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">Études de cas</span>
          </div>
          
          <h2 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            Résultats concrets avec{' '}
            <span className="gradient-text">Nexora</span>
          </h2>
          
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg text-[#A7B0C8]"
            style={{ transitionDelay: '0.2s' }}
          >
            Des automatisations et développements qui génèrent du ROI mesurable dès le premier mois. 
            Chaque projet est adapté aux besoins spécifiques de votre entreprise.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out group"
              style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
            >
              <div className="relative h-full bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-2xl p-6 sm:p-8 hover:border-[rgba(0,240,255,0.3)] transition-all duration-500 overflow-hidden">
                {/* Top Row - Metric & Client */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${study.color} bg-clip-text text-transparent mb-1`}>
                      {study.metric}
                    </div>
                    <div className="text-sm text-[#A7B0C8]">{study.metricLabel}</div>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${study.color} bg-opacity-20 flex items-center justify-center`}>
                    <study.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Client Tag */}
                <div className="inline-block px-3 py-1 bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.15)] rounded-full text-xs text-[#00F0FF] mb-4">
                  {study.client}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-[#F4F6FF] mb-3 group-hover:text-[#00F0FF] transition-colors">
                  {study.title}
                </h3>
                <p className="text-[#A7B0C8] text-sm leading-relaxed">
                  {study.description}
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

        {/* CTA */}
        <div 
          className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-center"
          style={{ transitionDelay: '0.5s' }}
        >
          <p className="text-[#A7B0C8] mb-6">Un projet similaire en tête ?</p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#0066FF] text-[#05060B] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 inline-flex items-center gap-2 group"
          >
            Réserver mon audit gratuit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="flex justify-center gap-6 mt-6 text-sm text-[#A7B0C8]">
            <span>100% gratuit</span>
            <span>•</span>
            <span>30 minutes</span>
            <span>•</span>
            <span>Sans engagement</span>
          </div>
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

export default Results;
