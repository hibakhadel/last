import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Zap, Mail } from 'lucide-react';

const e = React.createElement;

export default function Contact() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return e('div', { className: 'min-h-screen bg-white' },
    e(Navbar),
    e('main', { className: 'pt-20' },
      e('section', { className: 'bg-gray-50 py-16 px-4' },
        e('div', { className: 'container mx-auto flex flex-col items-center justify-center gap-8' },
          e('h2', { className: 'text-3xl md:text-4xl font-bold text-gray-900 text-center' }, 'Contactez-nous'),
          e('p', { className: 'text-gray-500 text-center max-w-xl' }, 'Une question, une commande ou besoin d’aide ? Contactez-nous facilement via WhatsApp ou Email.'),
          e('div', { className: 'flex flex-col md:flex-row gap-6 w-full max-w-3xl' },
            e('a', {
              href: `https://wa.me/212665453546?text=${encodeURIComponent("Bonjour! Je souhaite vous contacter.")}`,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-6 px-8 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 text-xl hover:-translate-y-1'
            },
              e(Zap, { size: 24, fill: 'white' }),
              'WhatsApp'
            ),
            e('a', {
              href: `mailto:hibakhadel17@gmail.com?subject=${encodeURIComponent("Contact Website")}&body=${encodeURIComponent("Bonjour,\n\nJe souhaite vous contacter.")}`,
              className: 'flex-1 bg-black hover:bg-gray-800 text-white font-bold py-6 px-8 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 text-xl hover:-translate-y-1'
            },
              e(Mail, { size: 24 }),
              'Email'
            )
          ),
          e('p', { className: 'text-gray-400 text-center mt-2 text-sm' }, 'Si vous n’avez pas d’application mail configurée, copiez l’email : thedigitalstudioservices@gmail.com')
        )
      )
    ),
    e(Footer)
  );
}
