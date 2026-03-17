import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="sobre" className="py-24 lg:py-32 bg-graphite-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden relative">
              <img
                src="https://picsum.photos/seed/office/800/1000"
                alt="Interior do escritório"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 right-0 bg-graphite-900 p-8 border-t border-l border-white/10 hidden md:block">
                <p className="text-6xl font-serif text-gold-500 mb-2">25+</p>
                <p className="text-sm uppercase tracking-widest text-gray-400">Anos de<br/>Experiência</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
              Nossa História
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Autoridade e Precisão em Cada Detalhe
            </h2>
            
            <div className="space-y-6 text-gray-400 font-light leading-relaxed">
              <p>
                Fundado com o propósito de oferecer uma advocacia artesanal e altamente especializada, o Veritas & Co. consolidou-se como referência na resolução de conflitos complexos e na estruturação de negócios seguros.
              </p>
              <p>
                Nossa missão transcende a mera prestação de serviços jurídicos. Atuamos como parceiros estratégicos de nossos clientes, antecipando riscos e construindo soluções personalizadas que garantem tranquilidade e resultados efetivos.
              </p>
              <p>
                Pautados pela ética inegociável, transparência absoluta e excelência técnica, construímos relações de confiança duradouras, representando os interesses de corporações e indivíduos com o mais alto grau de comprometimento.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <h3 className="text-white font-serif text-xl mb-2">Missão</h3>
                <p className="text-sm text-gray-400 font-light">Proteger direitos e viabilizar negócios com excelência e segurança jurídica.</p>
              </div>
              <div>
                <h3 className="text-white font-serif text-xl mb-2">Valores</h3>
                <p className="text-sm text-gray-400 font-light">Ética, Lealdade, Combatividade e Aperfeiçoamento contínuo.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
