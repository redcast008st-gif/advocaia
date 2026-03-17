import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "A atuação do escritório foi decisiva para a reestruturação da nossa empresa. Profissionalismo ímpar e visão estratégica que vai muito além do jurídico.",
    author: "Roberto Almeida",
    role: "CEO, Grupo Almeida",
  },
  {
    quote: "Encontramos na Veritas & Co. não apenas advogados, mas verdadeiros parceiros de negócios. A segurança que nos transmitem é inestimável.",
    author: "Carolina Ferraz",
    role: "Diretora Jurídica, TechCorp",
  },
  {
    quote: "A precisão técnica e a discrição no trato de assuntos sensíveis do nosso patrimônio familiar confirmam a excelência deste escritório.",
    author: "Família Nogueira",
    role: "Clientes de Planejamento Sucessório",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-graphite-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-gold-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
            Reconhecimento
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            A Palavra de Nossos Clientes
          </h2>
          <div className="w-24 h-[1px] bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-graphite-900 p-10 relative"
            >
              <Quote className="w-10 h-10 text-gold-500/20 absolute top-6 left-6" />
              <div className="relative z-10">
                <p className="text-gray-300 font-serif italic text-lg leading-relaxed mb-8 pt-4">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-white/10 pt-6">
                  <p className="text-white font-medium uppercase tracking-wider text-sm">{testimonial.author}</p>
                  <p className="text-gold-500 text-xs uppercase tracking-widest mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
