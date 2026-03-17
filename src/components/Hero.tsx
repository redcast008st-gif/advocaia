import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/law/1920/1080"
          alt="Escritório de Advocacia"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-graphite-950/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-graphite-950 via-graphite-950/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <span className="text-gold-500 uppercase tracking-[0.3em] text-sm font-medium mb-6 block">
            Excelência & Tradição
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
            A Defesa <span className="italic text-gold-500">Intransigente</span><br />
            dos Seus Direitos
          </h1>
          <p className="mt-4 text-xl text-gray-300 font-light leading-relaxed mb-12">
            Combinamos décadas de experiência com estratégias jurídicas inovadoras para proteger seu patrimônio, sua empresa e sua liberdade.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <a
              href="#contato"
              className="px-8 py-4 bg-gold-500 text-graphite-950 hover:bg-gold-400 transition-colors duration-300 text-sm uppercase tracking-widest font-semibold w-full sm:w-auto text-center"
            >
              Agendar Consulta
            </a>
            <a
              href="#sobre"
              className="px-8 py-4 border border-white/30 text-white hover:border-gold-500 hover:text-gold-500 transition-colors duration-300 text-sm uppercase tracking-widest w-full sm:w-auto text-center"
            >
              Conheça o Escritório
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-400 uppercase tracking-widest mb-2">Rolar</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-gold-500 absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
