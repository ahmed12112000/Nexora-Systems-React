import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

const FAQ = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

  const faqs = [
    {
      question: 'Qu\'est-ce que n8n et pourquoi le choisir ?',
      answer: 'n8n est une plateforme d\'automatisation open-source qui vous donne un contrôle total sur vos données. Contrairement à Zapier ou Make, vos données restent chez vous, ce qui garantit une meilleure confidentialité et conformité RGPD. De plus, n8n offre une flexibilité illimitée pour créer des workflows complexes.'
    },
    {
      question: 'Combien coûte une automatisation ?',
      answer: 'Le coût dépend de la complexité du projet. Nous proposons un audit gratuit de 30 minutes pour évaluer vos besoins et vous fournir un devis détaillé. Nos tarifs sont transparents et sans engagement. En moyenne, nos clients voient un retour sur investissement en 2 à 3 mois.'
    },
    {
      question: 'En combien de temps les solutions sont-elles opérationnelles ?',
      answer: 'La plupart des projets sont livrés en 2 à 4 semaines. Les workflows simples peuvent être déployés en quelques jours, tandis que les projets plus complexes nécessitent une phase de conception et de tests plus approfondie. Nous travaillons en cycles itératifs pour vous montrer des résultats rapidement.'
    },
    {
      question: 'Comment gérez-vous le support après livraison ?',
      answer: 'Nous offrons un support réactif 24/7 pour tous nos clients. Cela inclut le monitoring de vos workflows, la correction de bugs, les mises à jour et l\'optimisation continue. Vous avez également accès à une documentation complète et à des sessions de formation si nécessaire.'
    },
    {
      question: 'Mes données sont-elles sécurisées ?',
      answer: 'Absolument. Avec n8n, vos données restent sur vos serveurs ou dans votre cloud privé. Nous ne stockons aucune donnée sensible chez nous. Toutes les connexions sont chiffrées (SSL/TLS) et nous suivons les meilleures pratiques de sécurité. Nous sommes également conformes au RGPD.'
    },
    {
      question: 'Travaillez-vous avec des entreprises hors Tunisie ?',
      answer: 'Oui, nous travaillons avec des clients en France, Belgique, Luxembourg, Suisse et partout ailleurs. Nous nous adaptons à vos fuseaux horaires et communiquons en français ou en anglais selon vos préférences. La distance n\'est pas un obstacle avec les outils de collaboration modernes.'
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative py-24 sm:py-32 bg-[#05060B] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute bottom-0 right-0 w-[50vw] h-[50vh] opacity-30"
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(0, 102, 255, 0.12), transparent 60%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.2)] mb-6"
          >
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">FAQ</span>
          </div>
          
          <h2 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            Questions <span className="gradient-text">fréquentes</span>
          </h2>
          
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg text-[#A7B0C8]"
            style={{ transitionDelay: '0.2s' }}
          >
            Vous vous demandez comment automatiser votre activité ? Voici les réponses aux questions 
            les plus courantes sur nos services.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out"
              style={{ transitionDelay: `${0.1 + index * 0.05}s` }}
            >
              <div 
                className={`bg-[#11152B] border rounded-xl overflow-hidden transition-all duration-300 ${
                  openIndex === index 
                    ? 'border-[rgba(0,240,255,0.3)]' 
                    : 'border-[rgba(0,240,255,0.12)] hover:border-[rgba(0,240,255,0.2)]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                >
                  <span className="text-[#F4F6FF] font-medium pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-[#00F0FF] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#A7B0C8] leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div 
          className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out mt-12 text-center"
          style={{ transitionDelay: '0.5s' }}
        >
          <p className="text-[#A7B0C8] mb-4">Vous avez d'autres questions ?</p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-[#00F0FF] font-medium hover:underline"
          >
            <MessageCircle className="w-5 h-5" />
            Contactez-nous directement
          </button>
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

export default FAQ;
