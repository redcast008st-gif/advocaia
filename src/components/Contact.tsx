import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="py-24 lg:py-32 bg-graphite-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
              Fale Conosco
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Agende uma Consulta Estratégica
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-12">
              Estamos à disposição para entender seu caso e apresentar as melhores soluções jurídicas. Preencha o formulário ou entre em contato pelos nossos canais diretos.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-graphite-950 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Endereço</h4>
                  <p className="text-gray-400 text-sm font-light">Av. Brigadeiro Faria Lima, 3477<br />14º Andar - Itaim Bibi, São Paulo - SP</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-graphite-950 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Telefone</h4>
                  <p className="text-gray-400 text-sm font-light">+55 (11) 3000-0000</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-graphite-950 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">E-mail</h4>
                  <p className="text-gray-400 text-sm font-light">contato@veritasco.com.br</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-green-600 text-white hover:bg-green-700 transition-colors duration-300 text-sm uppercase tracking-widest font-semibold"
              >
                <MessageCircle className="w-5 h-5 mr-3" />
                Atendimento via WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-graphite-950 p-10 border border-white/5"
          >
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Nome Completo</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-graphite-900 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">E-mail Corporativo</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-graphite-900 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Telefone</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full bg-graphite-900 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="(11) 90000-0000"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Mensagem Breve</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-graphite-900 border-b border-white/20 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  placeholder="Como podemos ajudar?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gold-500 text-graphite-950 hover:bg-gold-400 transition-colors duration-300 text-sm uppercase tracking-widest font-semibold mt-4"
              >
                Enviar Mensagem
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 w-full h-[400px] bg-graphite-950 border border-white/5 relative grayscale hover:grayscale-0 transition-all duration-700"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.784464522434!2d-46.68652172378905!3d-23.57613566213768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5776d630d70f%3A0x6e7883d6a2f8d8b1!2sAv.%20Brg.%20Faria%20Lima%2C%203477%20-%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004538-133!5e0!3m2!1spt-BR!2sbr!4v1709841000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do Escritório"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
