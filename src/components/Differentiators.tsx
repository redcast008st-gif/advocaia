import { motion } from 'motion/react';
import { Award, Users, Target, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'Atendimento Personalizado',
    description: 'Cada caso é único. Dedicamos tempo para entender profundamente as necessidades e objetivos de nossos clientes.',
    icon: <Users className="w-6 h-6 text-graphite-950" />,
  },
  {
    title: 'Alta Taxa de Sucesso',
    description: 'Nosso histórico de vitórias em casos complexos reflete a qualidade técnica e a dedicação de nossa equipe.',
    icon: <Target className="w-6 h-6 text-graphite-950" />,
  },
  {
    title: 'Experiência Comprovada',
    description: 'Décadas de atuação nos tribunais superiores e em negociações de alto impacto no cenário nacional.',
    icon: <Award className="w-6 h-6 text-graphite-950" />,
  },
  {
    title: 'Transparência e Ética',
    description: 'Comunicação clara sobre riscos, custos e andamento processual, pautada pela mais estrita ética profissional.',
    icon: <ShieldCheck className="w-6 h-6 text-graphite-950" />,
  },
];

export default function Differentiators() {
  return (
    <section id="diferenciais" className="py-24 lg:py-32 bg-graphite-950 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-graphite-900/50 skew-x-12 transform origin-top-right"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
              Por que nos escolher
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              O Padrão <span className="italic text-gold-500">Veritas</span> de Excelência
            </h2>
            <p className="text-gray-400 font-light leading-relaxed mb-10 max-w-lg">
              Não somos apenas advogados; somos estrategistas. Nosso compromisso é entregar resultados excepcionais através de uma abordagem meticulosa, inovadora e implacável na defesa de seus interesses.
            </p>
            
            <div className="flex items-center space-x-8">
              <div>
                <p className="text-4xl font-serif text-white mb-1">98<span className="text-gold-500">%</span></p>
                <p className="text-xs uppercase tracking-widest text-gray-500">Clientes Satisfeitos</p>
              </div>
              <div className="w-[1px] h-12 bg-white/10"></div>
              <div>
                <p className="text-4xl font-serif text-white mb-1">5k<span className="text-gold-500">+</span></p>
                <p className="text-xs uppercase tracking-widest text-gray-500">Casos Resolvidos</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-graphite-900 p-8 border border-white/5 relative group"
              >
                <div className="w-12 h-12 bg-gold-500 flex items-center justify-center mb-6 rounded-sm">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-serif text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Hover effect line */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold-500 transition-all duration-500 group-hover:w-full"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
