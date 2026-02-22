import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  HardHat, 
  MapPin, 
  FileText, 
  Phone, 
  ChevronDown, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle2,
  BookOpen
} from 'lucide-react';

const navItems = [
  { name: 'Startseite', href: '#' },
  { name: 'Gewerke', href: '#gewerke' },
  { name: 'NRW', href: '#nrw' },
  { name: 'Angebot anfordern', href: '#angebot' },
  { name: 'Vertragsprüfung', href: '#pruefung' },
  { name: 'Wissen', href: '#wissen' },
  { name: 'Termin/Kontakt', href: '#kontakt' },
];

const features = [
  {
    title: 'Spezialisiert auf Gewerke',
    description: 'Maßgeschneiderte Deckungskonzepte für Bau- und Ausbauhandwerker.',
    icon: HardHat,
  },
  {
    title: 'Regional in NRW',
    description: 'Persönliche Ansprechpartner und schnelle Hilfe direkt vor Ort.',
    icon: MapPin,
  },
  {
    title: 'Kostenlose Vertragsprüfung',
    description: 'Wir decken Lücken auf und optimieren Ihre bestehenden Policen.',
    icon: FileText,
  },
];

const faqs = [
  {
    question: 'Welche Versicherungen sind für Handwerker Pflicht?',
    answer: 'Die Betriebshaftpflicht ist unerlässlich. Je nach Gewerk können weitere Absicherungen wie eine Bauleistungs- oder Umweltschadensversicherung sinnvoll oder sogar vorgeschrieben sein.',
  },
  {
    question: 'Wie läuft die Vertragsprüfung ab?',
    answer: 'Sie senden uns Ihre aktuellen Policen. Wir analysieren diese auf Deckungslücken und Prämienoptimierung und stellen Ihnen ein transparentes Ergebnis vor.',
  },
  {
    question: 'Warum ein Makler aus NRW?',
    answer: 'Kurze Wege, Kenntnis der regionalen Gegebenheiten und persönliche Erreichbarkeit im Schadensfall machen den Unterschied, wenn es schnell gehen muss.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)] font-sans">
      {/* Header */}
      <header className="bg-[var(--color-base)] shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <ShieldCheck className="h-8 w-8 text-[var(--color-primary)]" strokeWidth={2} />
              <span className="font-heading font-bold text-2xl text-[var(--color-primary)] tracking-tight">
                BauKlar<span className="text-[var(--color-secondary)]">360</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="flex lg:hidden">
              <button
                type="button"
                className="text-[var(--color-text)] hover:text-[var(--color-primary)] p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menü öffnen"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[var(--color-base)] border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-4 space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-3 text-base font-medium text-[var(--color-text)] hover:bg-gray-50 hover:text-[var(--color-primary)] rounded-md"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-[var(--color-primary)] text-[var(--color-base)] overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            {/* Abstract pattern or background image placeholder */}
            <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-10">
            <div className="max-w-3xl">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6"
              >
                Klartext bei Versicherungen fürs Handwerk.
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl font-sans"
              >
                Sachliche Beratung, passgenaue Deckungskonzepte und schnelle Hilfe im Schadensfall – exklusiv für das Bau- und Ausbauhandwerk in NRW.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a 
                  href="#angebot" 
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md bg-[var(--color-cta)] text-white hover:bg-orange-500 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-primary)] focus:ring-[var(--color-cta)]"
                >
                  Angebot anfordern
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
                <a 
                  href="#pruefung" 
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-primary)] focus:ring-white"
                >
                  Kostenlose Vertragsprüfung
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="gewerke" className="py-20 bg-[var(--color-bg)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-heading font-bold text-[var(--color-primary)] mb-4">
                Warum BauKlar360?
              </h2>
              <p className="text-lg text-gray-600">
                Wir kennen die Risiken auf der Baustelle. Keine Standardlösungen, sondern Absicherung, die genau zu Ihrem Gewerk passt.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-[var(--color-base)] p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 text-[var(--color-primary)]">
                    <feature.icon className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-3 text-[var(--color-text)]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Info / Process Section */}
        <section id="pruefung" className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-[var(--color-primary)] mb-6">
                  Ihre Policen auf dem Prüfstand
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Viele Handwerksbetriebe sind über- oder unterversichert. Wir prüfen Ihre bestehenden Verträge objektiv und sachlich.
                </p>
                <ul className="space-y-4">
                  {[
                    'Identifikation von Deckungslücken',
                    'Streichung überflüssiger Bausteine',
                    'Prämienoptimierung bei gleicher oder besserer Leistung',
                    'Transparente Gegenüberstellung'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="h-6 w-6 text-[var(--color-secondary)] mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <a 
                    href="#kontakt" 
                    className="inline-flex items-center font-semibold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
                  >
                    Jetzt Termin vereinbaren
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="bg-[var(--color-bg)] rounded-2xl p-8 lg:p-12 relative">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-[var(--color-secondary)] opacity-10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-[var(--color-primary)] opacity-10 rounded-full blur-2xl"></div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-4 relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--color-text)]">Unterlagen senden</h4>
                      <p className="text-sm text-gray-500">Einfach per Mail oder Upload</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-4 relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--color-text)]">Analyse durch Experten</h4>
                      <p className="text-sm text-gray-500">Wir prüfen das Kleingedruckte</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-[var(--color-secondary)]/30 relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 bg-[var(--color-secondary)]/10 rounded-full flex items-center justify-center text-[var(--color-secondary)] flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--color-text)]">Klares Ergebnis</h4>
                      <p className="text-sm text-gray-500">Entscheidungsgrundlage für Sie</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ / Wissen Section */}
        <section id="wissen" className="py-20 bg-[var(--color-bg)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <BookOpen className="h-10 w-10 text-[var(--color-primary)] mx-auto mb-4" strokeWidth={1.5} />
              <h2 className="text-3xl font-heading font-bold text-[var(--color-primary)] mb-4">
                Wissen & Häufige Fragen
              </h2>
              <p className="text-gray-600">
                Kurz und knapp beantwortet. Kein Fachchinesisch.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-[var(--color-base)] border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    aria-expanded={openFaq === index}
                  >
                    <span className="font-semibold text-[var(--color-text)] pr-8">{faq.question}</span>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0 text-gray-400"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-5 text-gray-600 border-t border-gray-100 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="kontakt" className="py-20 bg-[var(--color-primary)] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-heading font-bold mb-6">
              Sprechen Sie mit uns.
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Vereinbaren Sie einen unverbindlichen Termin oder fordern Sie direkt ein Angebot an.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="tel:+49000000000" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md bg-white text-[var(--color-primary)] hover:bg-gray-100 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-primary)] focus:ring-white"
              >
                <Phone className="mr-2 h-5 w-5" />
                0800 123 456 78
              </a>
              <a 
                href="mailto:kontakt@bauklar360.de" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md bg-[var(--color-cta)] text-white hover:bg-orange-500 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-primary)] focus:ring-[var(--color-cta)]"
              >
                Nachricht senden
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-gray-400" strokeWidth={2} />
            <span className="font-heading font-bold text-xl text-gray-400 tracking-tight">
              BauKlar360
            </span>
          </div>
          
          <div className="text-sm text-gray-500 text-center md:text-left">
            BauKlar360 ist eine spezialisierte Marke der VersiFlex Versicherungsmakler GmbH.
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#impressum" className="text-gray-500 hover:text-[var(--color-primary)] transition-colors">
              Impressum
            </a>
            <a href="#datenschutz" className="text-gray-500 hover:text-[var(--color-primary)] transition-colors">
              Datenschutz
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
