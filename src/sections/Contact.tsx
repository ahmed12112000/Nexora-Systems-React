import { useState, useEffect, useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  Clock,
  MessageSquare,
  User,
  Briefcase,
  ArrowRight
} from 'lucide-react';

declare global {
  interface Window {
    emailjs: {
      send: (serviceId: string, templateId: string, templateParams: Record<string, string>) => Promise<void>;
    };
  }
}

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowSuccess(false);
    setShowError(false);

    try {
      await window.emailjs.send(
        'service_46l8ek3',
        'template_ulsok0e',
        {
          to_email: '',
          from_name: formData.name,
          from_email: formData.email,
          reply_to: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service,
          message: formData.message
        }
      );
      
      setShowSuccess(true);

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });

      // Auto-hide after 7 seconds
      setTimeout(() => setShowSuccess(false), 7000);
    } catch (error) {
      console.error('Email error:', error);
      setShowError(true);
      setTimeout(() => setShowError(false), 7000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hmed.mgh@gmail.com',
      href: 'mailto:'
    },
    {
      icon: Phone,
      label: 'Téléphone',
      value: '+216 53 396 182',
      href: 'tel:+21653396182'
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Tunis, Tunisie',
      href: '#'
    },
    {
      icon: Clock,
      label: 'Disponibilité',
      value: 'Lun - Sam: 9h00 - 18h00',
      href: '#'
    }
  ];

  const services = [
    { value: '', label: 'Sélectionnez un service' },
    { value: 'smart-automation', label: 'Smart Automation' },
    { value: 'mobile-app', label: 'Application Mobile' },
    { value: 'web-solution', label: 'Solution Web' },
    { value: 'ai-systems', label: 'Systèmes Intelligents' },
    { value: 'digital-transformation', label: 'Transformation Digitale' },
    { value: 'tech-consulting', label: 'Consulting Tech' }
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 sm:py-32 bg-[#05060B] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div 
          className="absolute top-1/2 left-0 -translate-y-1/2 w-[50vw] h-[70vh] opacity-40"
          style={{
            background: 'radial-gradient(circle at 30% 50%, rgba(0, 240, 255, 0.15), transparent 60%)',
            filter: 'blur(80px)'
          }}
        />
        <div 
          className="absolute bottom-0 right-0 w-[40vw] h-[50vh] opacity-30"
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(0, 102, 255, 0.12), transparent 60%)',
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
            <span className="text-sm text-[#00F0FF] mono tracking-wider uppercase">Dernière étape</span>
          </div>
          
          <h2 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F6FF] mb-6"
            style={{ transitionDelay: '0.1s' }}
          >
            Prêt à <span className="gradient-text">automatiser</span> vos processus ?
          </h2>
          
          <p 
            className="reveal opacity-0 translate-y-8 transition-all duration-700 ease-out text-lg text-[#A7B0C8]"
            style={{ transitionDelay: '0.2s' }}
          >
            30 minutes pour identifier vos premiers quick wins et calculer votre ROI potentiel. 
            Rejoignez les entreprises qui ont déjà transformé leur activité avec Nexora.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Cards */}
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="reveal opacity-0 translate-x-[-20px] transition-all duration-700 ease-out group"
                  style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
                >
                  <a 
                    href={info.href}
                    className="flex items-center gap-4 p-4 bg-[#11152B] border border-[rgba(0,240,255,0.12)] rounded-xl hover:border-[rgba(0,240,255,0.3)] hover:translate-x-2 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[rgba(0,240,255,0.08)] flex items-center justify-center group-hover:bg-[rgba(0,240,255,0.15)] transition-colors">
                      <info.icon className="w-5 h-5 text-[#00F0FF]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#A7B0C8] mb-0.5">{info.label}</div>
                      <div className="text-[#F4F6FF] font-medium text-sm">{info.value}</div>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div 
              className="reveal opacity-0 translate-x-[-20px] transition-all duration-700 ease-out"
              style={{ transitionDelay: '0.5s' }}
            >
              <h3 className="text-sm font-semibold text-[#F4F6FF] mb-3">Réseaux Sociaux</h3>
              <div className="flex gap-2">
                {['Facebook', 'LinkedIn', 'GitHub'].map((social, index) => (
                  <button
                    key={index}
                    className="px-3 py-2 bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.15)] rounded-lg text-xs text-[#A7B0C8] hover:text-[#00F0FF] hover:border-[rgba(0,240,255,0.3)] transition-all duration-300"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>

            {/* Support Badge */}
            <div 
              className="reveal opacity-0 translate-x-[-20px] transition-all duration-700 ease-out"
              style={{ transitionDelay: '0.6s' }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[rgba(39,251,93,0.1)] to-[rgba(16,185,129,0.05)] border border-[rgba(39,251,93,0.2)] rounded-lg">
                <div className="w-2 h-2 rounded-full bg-[#27FB5D] animate-pulse" />
                <span className="text-xs text-[#27FB5D]">Support disponible 24/7</span>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div 
            className="reveal opacity-0 translate-x-[20px] transition-all duration-700 ease-out lg:col-span-3"
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="relative bg-[#11152B] border border-[rgba(0,240,255,0.15)] rounded-2xl p-6 sm:p-8">
              {/* Success Message */}
              {showSuccess && (
                <div className="mb-6 p-4 bg-gradient-to-r from-[rgba(39,251,93,0.1)] to-[rgba(16,185,129,0.05)] border border-[rgba(39,251,93,0.3)] rounded-xl flex items-start gap-4 animate-fade-in">
                  <div className="w-10 h-10 rounded-full bg-[#27FB5D] flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-[#05060B]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#27FB5D] mb-1">Message Envoyé !</h4>
                    <p className="text-sm text-[#A7B0C8]">Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.</p>
                  </div>
                  <button 
                    onClick={() => setShowSuccess(false)}
                    className="text-[#A7B0C8] hover:text-[#F4F6FF] transition-colors"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* Error Message */}
              {showError && (
                <div className="mb-6 p-4 bg-gradient-to-r from-[rgba(239,68,68,0.1)] to-[rgba(220,38,38,0.05)] border border-[rgba(239,68,68,0.3)] rounded-xl flex items-start gap-4 animate-fade-in">
                  <div className="w-10 h-10 rounded-full bg-[#EF4444] flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#EF4444] mb-1">Erreur d'Envoi</h4>
                    <p className="text-sm text-[#A7B0C8]">Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.</p>
                  </div>
                  <button 
                    onClick={() => setShowError(false)}
                    className="text-[#A7B0C8] hover:text-[#F4F6FF] transition-colors"
                  >
                    ×
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Email Row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#F4F6FF] mb-2">
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#00F0FF]" />
                        Nom Complet *
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Votre nom"
                      className="input-field"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#F4F6FF] mb-2">
                      <span className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-[#00F0FF]" />
                        Email *
                      </span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="votre@email.com"
                      className="input-field"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Phone & Company Row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#F4F6FF] mb-2">
                      <span className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#00F0FF]" />
                        Téléphone
                      </span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+216 XX XXX XXX"
                      className="input-field"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#F4F6FF] mb-2">
                      <span className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#00F0FF]" />
                        Entreprise
                      </span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Nom de votre entreprise"
                      className="input-field"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Service Select */}
                <div>
                  <label className="block text-sm font-medium text-[#F4F6FF] mb-2">
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#00F0FF]" />
                      Service Souhaité *
                    </span>
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="input-field cursor-pointer"
                    disabled={isSubmitting}
                  >
                    {services.map((service, index) => (
                      <option key={index} value={service.value} className="bg-[#11152B]">
                        {service.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-[#F4F6FF] mb-2">
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#00F0FF]" />
                      Message *
                    </span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Décrivez votre projet..."
                    className="input-field resize-none"
                    disabled={isSubmitting}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#0066FF] text-[#05060B] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#05060B]/30 border-t-[#05060B] rounded-full animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>Réserver mon audit gratuit</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                {/* Trust Badges */}
                <div className="flex justify-center gap-6 text-xs text-[#A7B0C8]">
                  <span>100% gratuit</span>
                  <span>•</span>
                  <span>30 minutes</span>
                  <span>•</span>
                  <span>Sans engagement</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Contact;
