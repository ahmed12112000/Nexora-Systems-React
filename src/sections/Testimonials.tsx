import { useEffect, useRef } from 'react';
import { Quote, Star, ArrowRight } from 'lucide-react';

const Testimonials = () => {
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

  const testimonials = [
    {
      quote: "Nexora a transformé notre façon de travailler. L'automatisation qu'ils ont mise en place nous fait gagner 15 heures par semaine. Un investissement qui s'est rentabilisé en 2 mois.",
      author: 'Ahmed Ben Ali',
      role: 'CEO, TechStart Tunisie',
      rating: 5,
      avatar: 'AB'
    },
    {
      quote: "Une équipe professionnelle et réactive. Notre application mobile a dépassé toutes nos attentes en termes de performance et design. Je les recommande vivement.",
      author: 'Sarah Mansouri',
      role: 'Directrice Marketing, EcoStore',
      rating: 5,
      avatar: 'SM'
    },
    {
      quote: "Le support 24/7 est un vrai plus. Ils sont toujours disponibles pour résoudre nos problèmes rapidement. Une collaboration sur le long terme qui porte ses fruits.",
      author: 'Karim Trabelsi',
      role: 'CTO, DataFlow Solutions',
      rating: 5,
      avatar: 'KT'
    }
  ];

  return (
    <section
      ref={sectionRef}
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
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">Témoignages</span>
          </div>
          
          <h2 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            Ils <span className="gradient-text">automatisent</span> avec Nexora
          </h2>
          
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg text-[#A7B0C8]"
            style={{ transitionDelay: '0.2s' }}
          >
            Startups, PME et entreprises qui ont franchi le pas pour transformer leur activité. 
            Découvrez comment ils optimisent leurs workflows au quotidien.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out group"
              style={{ transitionDelay: `${0.1 + index * 0.15}s` }}
            >
              <div className="relative h-full bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-2xl p-6 hover:border-[rgba(0,240,255,0.25)] transition-all duration-500">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[rgba(0,240,255,0.08)] flex items-center justify-center">
                  <Quote className="w-5 h-5 text-[#00F0FF]" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#F4F6FF] leading-relaxed mb-6 text-sm">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-[rgba(0,240,255,0.1)]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#0066FF] flex items-center justify-center text-[#05060B] font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-[#F4F6FF] text-sm">{testimonial.author}</div>
                    <div className="text-xs text-[#A7B0C8]">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div 
          className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-center"
          style={{ transitionDelay: '0.5s' }}
        >
          <p className="text-[#A7B0C8] mb-4">Vous aussi, rejoignez nos clients satisfaits</p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-[#00F0FF] font-medium hover:underline"
          >
            Discuter de votre projet
            <ArrowRight className="w-4 h-4" />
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

export default Testimonials;
