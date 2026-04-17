import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';

/**
 * Nestory Landing Page - Modern Luxury Design
 * Dark navy background with warm gold accents
 * Bilingual support: English + Portuguese (PT-BR)
 * Smooth animations and refined typography
 */

// Translation content
const translations = {
  en: {
    tagline: 'The nest of stories',
    nav: {
      features: 'Features',
      howItWorks: 'How it Works',
      pricing: 'Pricing',
      contact: 'Contact',
    },
    downloadCTA: 'Download on the App Store',
    hero: {
      headline: 'Bedtime stories that spark wonder',
      subheadline: 'A curated library of bedtime stories for children — classics, myths, fables and more. In English, Portuguese, Spanish and Dutch.',
      learnMore: 'Learn more ↓',
    },
    features: {
      headline: 'Everything your child needs for a perfect night',
      items: [
        {
          title: 'Rich Story Library',
          description: '27+ curated stories across 7 categories — classics, mythology, fables, folklore, adventure and more.',
          icon: '📚',
        },
        {
          title: 'Multilingual',
          description: 'Stories available in English, Portuguese, Spanish and Dutch. Language auto-detected.',
          icon: '🌍',
        },
        {
          title: 'Age-Appropriate',
          description: 'Filter stories by age range — tailored for each child\'s stage of development.',
          icon: '🎯',
        },
        {
          title: 'Favorites & History',
          description: 'Bookmark favorites and pick up right where you left off — every night.',
          icon: '⭐',
        },
        {
          title: 'Adjustable Font',
          description: 'Comfortable reading with adjustable font size for parents and children.',
          icon: '🔤',
        },
        {
          title: 'Safe & Ad-Free',
          description: 'No ads, no distractions. A calm, focused reading environment for your child.',
          icon: '🔒',
        },
      ],
    },
    howItWorks: {
      headline: 'Simple as a bedtime routine',
      steps: [
        {
          title: 'Download the app',
          description: 'Download Nestory free from the App Store.',
        },
        {
          title: 'Set up your child\'s profile',
          description: 'Enter your child\'s name, age and preferred language. Nestory personalizes the experience.',
        },
        {
          title: 'Read together, every night',
          description: 'Browse the library, pick a story, and create a magical bedtime ritual.',
        },
      ],
    },
    pricing: {
      headline: 'Start free. Upgrade anytime.',
      plans: [
        {
          name: 'Free',
          description: 'Access a selection of stories at no cost. Forever.',
          price: '$0',
          cta: 'Download Free',
          badge: null,
        },
        {
          name: 'Monthly',
          description: 'Full access to all stories and future content.',
          price: '$1.99 / month',
          cta: 'Get Premium',
          badge: 'Popular',
        },
        {
          name: 'Annual',
          description: 'All premium features at the best price. Save over 16%.',
          price: '$19.99 / year',
          cta: 'Get Annual Plan',
          badge: 'Best Value',
        },
      ],
    },
    contact: {
      headline: 'Get in touch',
      subheadline: 'Questions, feedback, or partnership inquiries? We\'d love to hear from you.',
      form: {
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        submit: 'Send Message',
        subjectOptions: ['Support', 'Partnership', 'Feedback', 'Other'],
      },
    },
    footer: {
      tagline: 'The nest of stories',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      available: 'Available on the App Store',
      copyright: '© 2026 Nestory. All rights reserved.',
    },
  },
  pt: {
    tagline: 'O ninho das histórias',
    nav: {
      features: 'Recursos',
      howItWorks: 'Como Funciona',
      pricing: 'Preços',
      contact: 'Contato',
    },
    downloadCTA: 'Baixar na App Store',
    hero: {
      headline: 'Histórias para dormir que despertam magia',
      subheadline: 'Uma biblioteca de histórias para dormir — clássicas, mitológicas, fábulas e mais. Em português, inglês, espanhol e holandês.',
      learnMore: 'Saiba mais ↓',
    },
    features: {
      headline: 'Tudo que seu filho precisa para uma boa noite',
      items: [
        {
          title: 'Biblioteca Rica',
          description: 'Mais de 27 histórias em 7 categorias — clássicas, mitologia, fábulas, folclore, aventura e mais.',
          icon: '📚',
        },
        {
          title: 'Multilíngue',
          description: 'Histórias em inglês, português, espanhol e holandês. Idioma detectado automaticamente.',
          icon: '🌍',
        },
        {
          title: 'Para Cada Idade',
          description: 'Filtre histórias por faixa etária — adaptado para cada fase do desenvolvimento.',
          icon: '🎯',
        },
        {
          title: 'Favoritos e Histórico',
          description: 'Salve favoritos e continue de onde parou — toda noite.',
          icon: '⭐',
        },
        {
          title: 'Fonte Ajustável',
          description: 'Leitura confortável com tamanho de fonte ajustável para pais e filhos.',
          icon: '🔤',
        },
        {
          title: 'Seguro e Sem Anúncios',
          description: 'Sem anúncios, sem distrações. Um ambiente tranquilo e focado para o seu filho.',
          icon: '🔒',
        },
      ],
    },
    howItWorks: {
      headline: 'Simples como uma rotina de dormir',
      steps: [
        {
          title: 'Baixe o app',
          description: 'Baixe o Nestory gratuitamente na App Store.',
        },
        {
          title: 'Configure o perfil do seu filho',
          description: 'Informe o nome, idade e idioma do seu filho. O Nestory personaliza a experiência.',
        },
        {
          title: 'Leiam juntos, toda noite',
          description: 'Explore a biblioteca, escolha uma história e crie um ritual mágico de sono.',
        },
      ],
    },
    pricing: {
      headline: 'Comece grátis. Assine quando quiser.',
      plans: [
        {
          name: 'Grátis',
          description: 'Acesse uma seleção de histórias sem custo. Para sempre.',
          price: '$0',
          cta: 'Baixar Grátis',
          badge: null,
        },
        {
          name: 'Mensal',
          description: 'Acesso completo a todas as histórias e conteúdos futuros.',
          price: '$1.99 / mês',
          cta: 'Obter Premium',
          badge: 'Popular',
        },
        {
          name: 'Anual',
          description: 'Todos os recursos premium pelo melhor preço. Economize mais de 16%.',
          price: '$19.99 / ano',
          cta: 'Obter Plano Anual',
          badge: 'Melhor Valor',
        },
      ],
    },
    contact: {
      headline: 'Entre em contato',
      subheadline: 'Dúvidas, sugestões ou parcerias? Adoraríamos ouvir você.',
      form: {
        name: 'Nome',
        email: 'Email',
        subject: 'Assunto',
        message: 'Mensagem',
        submit: 'Enviar Mensagem',
        subjectOptions: ['Suporte', 'Parceria', 'Sugestão', 'Outro'],
      },
    },
    footer: {
      tagline: 'O ninho das histórias',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Uso',
      available: 'Disponível na App Store',
      copyright: '© 2026 Nestory. Todos os direitos reservados.',
    },
  },
};

const APP_STORE_URL = 'https://apps.apple.com/app/id6761245565';
const LEGAL_URL = 'https://nestory-legal.vercel.app';

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'pt'>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[language];

  // Detect browser language on mount
  useEffect(() => {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('pt')) {
      setLanguage('pt');
    }
  }, []);

  // Handle scroll for sticky nav
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="container flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-accent-foreground font-display text-sm">N</span>
            </div>
            <span className="font-display text-xl text-foreground">Nestory</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground/80 hover:text-accent transition-colors">
              {t.nav.features}
            </a>
            <a href="#how-it-works" className="text-foreground/80 hover:text-accent transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#pricing" className="text-foreground/80 hover:text-accent transition-colors">
              {t.nav.pricing}
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-accent transition-colors">
              {t.nav.contact}
            </a>
          </div>

          {/* Language Toggle & CTA */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 transition-colors ${
                  language === 'en'
                    ? 'text-accent font-medium'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                EN
              </button>
              <span className="text-foreground/40">|</span>
              <button
                onClick={() => setLanguage('pt')}
                className={`px-2 py-1 transition-colors ${
                  language === 'pt'
                    ? 'text-accent font-medium'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                PT
              </button>
            </div>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-block btn-primary text-sm"
            >
              {t.downloadCTA}
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-b border-border">
            <div className="container py-4 flex flex-col gap-4">
              <a href="#features" className="text-foreground/80 hover:text-accent">
                {t.nav.features}
              </a>
              <a href="#how-it-works" className="text-foreground/80 hover:text-accent">
                {t.nav.howItWorks}
              </a>
              <a href="#pricing" className="text-foreground/80 hover:text-accent">
                {t.nav.pricing}
              </a>
              <a href="#contact" className="text-foreground/80 hover:text-accent">
                {t.nav.contact}
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center w-full"
              >
                {t.downloadCTA}
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310419663028559714/ka3Ax2eR3DGpSKcLjtS43R/nestory-hero-starry-night-BXTDUj7gmW6hcaewij7yyC.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/60" />

        <div className="container relative z-10 text-center">
          <div data-animate className="opacity-0">
            <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6 text-foreground">
              {t.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              {t.hero.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {t.downloadCTA}
              </a>
              <a
                href="#features"
                className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
              >
                {t.hero.learnMore}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div data-animate className="opacity-0 text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
              {t.features.headline}
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {t.features.items.map((item, idx) => (
              <div
                key={idx}
                data-animate
                className="opacity-0 card-luxury"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-heading text-xl mb-3 text-accent">{item.title}</h3>
                <p className="text-foreground/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-32 bg-card/30">
        <div className="container">
          <div data-animate className="opacity-0 text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
              {t.howItWorks.headline}
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {t.howItWorks.steps.map((step, idx) => (
              <div key={idx} data-animate className="opacity-0 text-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-6 font-display text-2xl">
                  {idx + 1}
                </div>
                <h3 className="font-heading text-xl mb-3 text-foreground">{step.title}</h3>
                <p className="text-foreground/80 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div data-animate className="opacity-0 text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
              {t.pricing.headline}
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {t.pricing.plans.map((plan, idx) => (
              <div
                key={idx}
                data-animate
                className={`opacity-0 card-luxury relative ${
                  plan.badge ? 'md:scale-105 md:shadow-2xl md:shadow-accent/20' : ''
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium">
                    {plan.badge}
                  </div>
                )}
                <h3 className="font-heading text-2xl mb-2 text-foreground">{plan.name}</h3>
                <p className="text-foreground/80 mb-6 text-sm">{plan.description}</p>
                <div className="text-3xl font-display text-accent mb-6">{plan.price}</div>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center block py-3 rounded-md font-medium transition-all duration-300 ${
                    plan.badge
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-card/30">
        <div className="container max-w-2xl">
          <div data-animate className="opacity-0 text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-foreground">
              {t.contact.headline}
            </h2>
            <p className="text-foreground/80 text-lg">{t.contact.subheadline}</p>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>

          <form
            data-animate
            className="opacity-0 space-y-6"
            action="https://formspree.io/f/xyzqwert"
            method="POST"
          >
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                {t.contact.form.name}
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                placeholder={t.contact.form.name}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                {t.contact.form.email}
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                {t.contact.form.subject}
              </label>
              <select
                name="subject"
                className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              >
                {t.contact.form.subjectOptions.map((option) => (
                  <option key={option} value={option} className="bg-background">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                {t.contact.form.message}
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                placeholder={t.contact.form.message}
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary"
            >
              {t.contact.form.submit}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-accent-foreground font-display text-xs">N</span>
                </div>
                <span className="font-display text-lg text-foreground">Nestory</span>
              </div>
              <p className="text-foreground/60 text-sm">{t.footer.tagline}</p>
            </div>

            <div>
              <p className="text-foreground/60 text-sm mb-4">{t.footer.available}</p>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img
                  src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&releaseDate=1234567890000"
                  alt="Download on the App Store"
                  className="h-10"
                />
              </a>
            </div>

            <div className="text-right">
              <div className="flex flex-col gap-2">
                <a
                  href={LEGAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-accent text-sm transition-colors"
                >
                  {t.footer.privacy}
                </a>
                <a
                  href={LEGAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-accent text-sm transition-colors"
                >
                  {t.footer.terms}
                </a>
              </div>
            </div>
          </div>

          <div className="section-divider mb-8" />

          <p className="text-center text-foreground/60 text-sm">{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
