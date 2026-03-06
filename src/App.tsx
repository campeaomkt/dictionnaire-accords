/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  BookOpen, 
  Printer, 
  CheckCircle2, 
  ChevronDown, 
  Star, 
  ShieldCheck, 
  Keyboard, 
  Layers, 
  Download,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// --- Types & Constants ---

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

const chordVariations = [
  "Majeur", "Mineur", "7èmes (Dominantes)", "Maj7", "m7", "m7(b5)", "dim7", 
  "sus4", "7sus4", "6ths", "m6", "9ths", "add9", "m9", "Maj9", "11ths", "m11", 
  "13ths", "7(b9)", "7(#9)", "7(b5)", "7(#5)", "Maj7(#11)", "m(Maj7)", "dim", "aug"
];

const features: Feature[] = [
  {
    icon: <Layers className="w-6 h-6 text-emerald-600" />,
    title: "312 Diagrammes Détaillés",
    description: "Visualisation claire de chaque position sur le clavier pour un apprentissage immédiat."
  },
  {
    icon: <Music className="w-6 h-6 text-emerald-600" />,
    title: "26 Variations par Tonalité",
    description: "Des triades de base aux extensions les plus complexes (9èmes, 11èmes, 13èmes)."
  },
  {
    icon: <Printer className="w-6 h-6 text-emerald-600" />,
    title: "Format A4 Prêt à Imprimer",
    description: "Spécialement conçu pour votre pupitre physique sans complications."
  },
  {
    icon: <Keyboard className="w-6 h-6 text-emerald-600" />,
    title: "Visualisation sur Clavier Virtuel",
    description: "Graphiques intuitifs qui imitent la vue réelle d'un piano ou d'un clavier."
  }
];

const faqs: FAQItem[] = [
  {
    question: "Comment recevoir le matériel ?",
    answer: "Immédiatement après votre achat, vous recevrez un e-mail avec le lien de téléchargement direct du PDF. Vous pouvez le sauvegarder sur n'importe quel appareil."
  },
  {
    question: "Est-ce adapté aux débutants ?",
    answer: "Absolument ! Le dictionnaire comprend tout, des accords les plus basiques aux plus avancés, vous permettant de progresser à votre rythme."
  },
  {
    question: "Puis-je l'imprimer ?",
    answer: "Oui, le fichier est optimisé au format A4 haute résolution pour que l'impression soit nette et professionnelle."
  },
  {
    question: "Et si j'ai des questions sur les accords ?",
    answer: "Le guide est purement visuel et explicite, conçu pour être une référence rapide pendant que vous pratiquez ou composez."
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Music className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-stone-900">Eliab Campos <span className="text-emerald-600">Keys</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Caractéristiques</a>
            <a href="#chords" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Accords</a>
            <a href="#author" className="text-sm font-medium text-stone-600 hover:text-emerald-600 transition-colors">Auteur</a>
            <a href="#pricing" className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200">
              Obtenir Maintenant
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600 p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-stone-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#features" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-stone-600">Caractéristiques</a>
              <a href="#chords" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-stone-600">Accords</a>
              <a href="#author" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-stone-600">Auteur</a>
              <a href="#pricing" onClick={() => setIsOpen(false)} className="block w-full text-center bg-emerald-600 text-white py-3 rounded-xl font-bold">Obtenir Maintenant</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-emerald-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Star className="w-3 h-3 fill-current" />
              Guide Visuel Ultime
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-[1.1] mb-6">
              Maîtrisez le Clavier avec le Guide d'Accords le Plus <span className="text-emerald-600">Complet et Visuel</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-xl leading-relaxed">
              Oubliez les recherches interminables sur internet. Ayez 312 diagrammes professionnels prêts à imprimer et élevez votre niveau musical dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#pricing" 
                className="animate-pulse-custom bg-emerald-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-200"
              >
                Télécharger le Dictionnaire <ArrowRight className="w-5 h-5" />
              </a>
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/${i+10}/100/100`} 
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-stone-500">+500 musiciens l'utilisent déjà</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white p-4 rounded-[2rem] shadow-2xl border border-stone-100 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="aspect-[3/4] bg-stone-100 rounded-[1.5rem] overflow-hidden relative group">
                <img 
                  src="https://eliabcamposteclas.com/wp-content/uploads/2026/03/ChatGPT-Image-2-de-mar.-de-2026-18_24_19.jpg" 
                  alt="Dictionnaire d'Accords - Eliab Campos" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-200 rounded-full blur-3xl opacity-30 -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-400 rounded-full blur-3xl opacity-20 -z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProblemSolution = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
            Fatigué de perdre votre rythme en cherchant des accords ?
          </h2>
          <p className="text-lg text-stone-600">
            De nombreux musiciens sont frustrés lorsqu'ils oublient une position complexe ou ne trouvent pas de diagrammes clairs en ligne. Ils perdent un temps précieux qui devrait être consacré au jeu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-stone-50 border border-stone-100"
          >
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
              <X className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-4">Le Problème Commun</h3>
            <ul className="space-y-3 text-stone-600">
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                Recherches Google lentes qui coupent votre inspiration.
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                Diagrammes confus ou incorrects.
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                Manque d'organisation par tonalités et variations.
              </li>
            </ul>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-emerald-50 border border-emerald-100"
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold mb-4">Notre Solution</h3>
            <ul className="space-y-3 text-stone-600">
              <li className="flex gap-3">
                <span className="text-emerald-600 font-bold">•</span>
                Accès instantané à 312 accords organisés.
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-600 font-bold">•</span>
                Design visuel optimisé pour un apprentissage rapide.
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-600 font-bold">•</span>
                Matériel physique : Imprimez et placez sur votre pupitre.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-stone-900">Qu'y a-t-il dans le Dictionnaire ?</h2>
          <p className="text-stone-600 mt-4">Tout ce dont vous avez besoin pour maîtriser l'harmonie en un seul endroit.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-lg font-bold text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ChordList = () => {
  return (
    <section id="chords" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Variations Incluses dans les 12 Tonalités</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {chordVariations.map((chord, index) => (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                  {chord}
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-stone-400 text-sm">Et bien d'autres combinaisons essentielles pour le musicien moderne.</p>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/20 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/10 blur-[100px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

const Author = () => {
  return (
    <section id="author" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-stone-900 mb-6">À propos de l'Auteur</h2>
            <h3 className="text-2xl font-bold text-emerald-600 mb-4">Eliab Campos Keys</h3>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              Musicien et éducateur avec des années d'expérience dans la transformation de la compréhension de l'harmonie par les claviéristes. Son approche visuelle a aidé des centaines d'étudiants à surmonter la barrière de la théorie complexe.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-yellow-500">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-stone-500 font-medium">Autorité en Éducation Musicale</span>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <img 
                src="https://eliabcamposteclas.com/wp-content/uploads/2025/01/PERFIL-2-ELIAB.jpg" 
                alt="Eliab Campos Keys" 
                className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl hidden lg:block">
                <p className="text-4xl font-black mb-1">10+</p>
                <p className="text-xs font-bold uppercase tracking-widest">Années d'Expérience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Investissez dans votre Talent Musical</h2>
          <p className="text-stone-600">Accès immédiat et à vie au matériel complet.</p>
        </div>

        <div className="max-w-lg mx-auto">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-[3rem] shadow-2xl border-2 border-emerald-600 overflow-hidden relative"
          >
            <div className="bg-emerald-600 py-4 text-center text-white text-sm font-bold uppercase tracking-widest">
              Offre de Lancement
            </div>
            <div className="p-10 md:p-12">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-stone-900 mb-2">Dictionnaire d'Accords</h3>
                <p className="text-stone-500 text-sm">Guide Visuel Complet en PDF</p>
              </div>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl md:text-5xl font-black text-stone-900">4,90 €</span>
                <span className="text-xl text-stone-400 line-through">27,00 €</span>
                <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg text-xs font-bold">82% DE RÉDUCTION</span>
              </div>

              <ul className="space-y-4 mb-10">
                {[
                  "312 Diagrammes haute résolution",
                  "26 Variations dans toutes les tonalités",
                  "Format A4 prêt à imprimer",
                  "Accès à vie",
                  "Mises à jour gratuites"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-stone-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="https://pay.hotmart.com/J104722835D?checkoutMode=10&hideBillet=1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 text-white py-5 rounded-2xl text-xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-3 mb-6"
              >
                Acheter Maintenant <Download className="w-6 h-6" />
              </a>

              <div className="flex items-center justify-center gap-6 text-stone-400">
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-6 h-6" />
                  <span className="text-[10px] font-bold uppercase">Paiement Sécurisé</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Star className="w-6 h-6" />
                  <span className="text-[10px] font-bold uppercase">Garantie de 7 jours</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">Foire Aux Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-stone-100 rounded-2xl overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-stone-50 transition-colors"
              >
                <span className="font-bold text-stone-900">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-stone-400 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-stone-600 leading-relaxed">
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
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Music className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Eliab Campos <span className="text-emerald-600">Keys</span></span>
          </div>
          <div className="text-stone-400 text-sm">
            © {new Date().getFullYear()} Eliab Campos Keys. Tous droits réservés.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Conditions</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <FeaturesGrid />
        <ChordList />
        <Author />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
