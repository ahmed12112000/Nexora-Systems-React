import { X, Check, ArrowRight, Calendar, Mail } from 'lucide-react';
import type { Service } from './Services';

interface ServiceDetailProps {
  service: Service | null;
  onClose: () => void;
}

const ServiceDetail = ({ service, onClose }: ServiceDetailProps) => {
  if (!service) return null;

  const serviceDetails: Record<string, { 
    fullDescription: string;
    benefits: string[];
    process: string[];
    technologies: string[];
    ctaText: string;
  }> = {
    'smart-automation': {
      fullDescription: 'Transformez votre entreprise avec des workflows automatisés intelligents. Nous utilisons n8n, la plateforme d\'automatisation open-source leader en Europe, pour créer des solutions sur mesure qui éliminent les tâches répétitives et libèrent votre temps pour l\'essentiel.',
      benefits: [
        'Réduction de 80% des tâches répétitives',
        'Intégration avec plus de 400 applications',
        'Hébergement sécurisé et conforme RGPD',
        'Monitoring et alertes en temps réel',
        'Support technique réactif 24/7'
      ],
      process: [
        'Audit de vos processus actuels',
        'Conception des workflows optimisés',
        'Développement et tests',
        'Déploiement et formation',
        'Maintenance et évolution'
      ],
      technologies: ['n8n', 'Zapier', 'Make', 'Python', 'Node.js', 'REST APIs'],
      ctaText: 'Automatiser mes processus'
    },
    'applications-mobile': {
      fullDescription: 'Développez des applications mobiles performantes qui délightent vos utilisateurs. De la conception UI/UX au déploiement sur les stores, nous créons des apps natives et cross-platform qui répondent parfaitement à vos besoins métiers.',
      benefits: [
        'Performance native sur iOS et Android',
        'Interface utilisateur moderne et intuitive',
        'Synchronisation temps réel',
        'Push notifications intelligentes',
        'Analytics et tracking intégrés'
      ],
      process: [
        'Workshop de définition du besoin',
        'Conception UX/UI',
        'Développement itératif',
        'Tests et optimisation',
        'Publication et maintenance'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Expo'],
      ctaText: 'Créer mon application'
    },
    'solutions-web': {
      fullDescription: 'Créez une présence web impactante avec des sites et applications web modernes, rapides et SEO-optimisés. Que ce soit un site vitrine, un e-commerce ou une application web complexe, nous livrons des solutions qui convertissent.',
      benefits: [
        'Temps de chargement optimisés',
        'SEO technique avancé',
        'Design responsive parfait',
        'Sécurité renforcée',
        'Facilité de maintenance'
      ],
      process: [
        'Analyse de vos objectifs',
        'Design et prototypage',
        'Développement front-end',
        'Intégration back-end',
        'Tests et mise en ligne'
      ],
      technologies: ['React', 'Next.js', 'Vue.js', 'Node.js', 'PostgreSQL', 'AWS'],
      ctaText: 'Lancer mon projet web'
    },
    'systemes-intelligents': {
      fullDescription: 'Intégrez l\'intelligence artificielle dans votre business pour prendre des décisions éclairées, automatiser l\'analyse de données et offrir des expériences personnalisées à vos clients. De l\'IA générative au machine learning, nous exploitons les technologies les plus avancées.',
      benefits: [
        'Automatisation des décisions complexes',
        'Analyse prédictive des données',
        'Personnalisation à grande échelle',
        'Réduction des coûts opérationnels',
        'Avantage compétitif durable'
      ],
      process: [
        'Identification des use cases IA',
        'Collecte et préparation des données',
        'Développement des modèles',
        'Intégration et déploiement',
        'Monitoring et amélioration'
      ],
      technologies: ['OpenAI', 'TensorFlow', 'Python', 'LangChain', 'Pinecone', 'Hugging Face'],
      ctaText: 'Intégrer l\'IA dans mon business'
    },
    'transformation-digitale': {
      fullDescription: 'Accompagnez la mutation digitale de votre entreprise avec une approche structurée et pragmatique. Nous vous aidons à moderniser votre infrastructure, adopter les meilleures pratiques DevOps et préparer votre organisation pour l\'avenir.',
      benefits: [
        'Infrastructure cloud optimisée',
        'Déploiement continu (CI/CD)',
        'Scalabilité et résilience',
        'Réduction des coûts IT',
        'Agilité organisationnelle'
      ],
      process: [
        'Audit de l\'existant',
        'Définition de la roadmap',
        'Migration et modernisation',
        'Formation des équipes',
        'Accompagnement continu'
      ],
      technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
      ctaText: 'Transformer mon entreprise'
    },
    'consulting-tech': {
      fullDescription: 'Bénéficiez de l\'expertise de nos consultants pour faire les bons choix technologiques. Que vous ayez besoin d\'un audit, d\'une stratégie digitale ou d\'un accompagnement ponctuel, nous sommes là pour vous guider.',
      benefits: [
        'Conseil indépendant et objectif',
        'Expertise multi-technologies',
        'Vision à long terme',
        'ROI mesurable',
        'Transfert de compétences'
      ],
      process: [
        'Compréhension de vos enjeux',
        'Analyse et recommandations',
        'Plan d\'action détaillé',
        'Accompagnement mise en œuvre',
        'Suivi et ajustements'
      ],
      technologies: ['Architecture', 'Stratégie', 'Agile', 'Scrum', 'OKR', 'KPIs'],
      ctaText: 'Bénéficier d\'un conseil'
    }
  };

  const details = serviceDetails[service.slug] || serviceDetails['smart-automation'];

  const scrollToContact = () => {
    onClose();
    setTimeout(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[rgba(5,6,11,0.9)] backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#11152B] border border-[rgba(0,240,255,0.2)] rounded-2xl overflow-hidden animate-modal-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[rgba(0,240,255,0.1)] border border-[rgba(0,240,255,0.2)] flex items-center justify-center text-[#A7B0C8] hover:text-[#F4F6FF] hover:bg-[rgba(0,240,255,0.2)] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-[rgba(0,240,255,0.1)]">
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F6FF]">{service.title}</h2>
                <p className="text-[#A7B0C8]">{service.description}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Full Description */}
            <div>
              <p className="text-[#A7B0C8] leading-relaxed text-lg">{details.fullDescription}</p>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="text-lg font-semibold text-[#F4F6FF] mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[rgba(0,240,255,0.1)] flex items-center justify-center">
                  <Check className="w-4 h-4 text-[#00F0FF]" />
                </span>
                Bénéfices
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {details.benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 bg-[rgba(0,240,255,0.05)] border border-[rgba(0,240,255,0.1)] rounded-lg"
                  >
                    <div className="w-5 h-5 rounded-full bg-[rgba(39,251,93,0.2)] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#27FB5D]" />
                    </div>
                    <span className="text-sm text-[#A7B0C8]">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <h3 className="text-lg font-semibold text-[#F4F6FF] mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[rgba(0,240,255,0.1)] flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-[#00F0FF]" />
                </span>
                Notre Processus
              </h3>
              <div className="space-y-3">
                {details.process.map((step, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#0066FF] flex items-center justify-center text-[#05060B] font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-[#A7B0C8]">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-lg font-semibold text-[#F4F6FF] mb-4">Technologies Utilisées</h3>
              <div className="flex flex-wrap gap-2">
                {details.technologies.map((tech, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1.5 bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.15)] rounded-full text-sm text-[#A7B0C8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 border-t border-[rgba(0,240,255,0.1)]">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={scrollToContact}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-[#00F0FF] to-[#0066FF] text-[#05060B] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  {details.ctaText}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="mailto:hmed.mgh@gmail.com"
                  className="px-6 py-4 bg-transparent border border-[rgba(0,240,255,0.3)] text-[#F4F6FF] font-semibold rounded-xl hover:border-[rgba(0,240,255,0.55)] hover:text-[#00F0FF] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Nous écrire
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-modal-in {
          animation: modalIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ServiceDetail;
