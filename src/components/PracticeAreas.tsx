import { motion } from 'motion/react';
import { Scale, Briefcase, Building2, Shield, FileText, Gavel } from 'lucide-react';

const areas = [
  {
    title: 'Direito Civil',
    description: 'Atuação estratégica em contencioso cível, contratos, responsabilidade civil e sucessões.',
    icon: <Scale className="w-8 h-8 text-gold-500" />,
  },
  {
    title: 'Direito Empresarial',
    description: 'Assessoria jurídica para empresas, fusões, aquisições, governança corporativa e compliance.',
    icon: <Briefcase className="w-8 h-8 text-gold-500" />,
  },
  {
    title: 'Direito Trabalhista',
    description: 'Defesa de interesses corporativos em litígios trabalhistas e consultoria preventiva.',
    icon: <Building2 className="w-8 h-8 text-gold-500" />,
  },
  {
    title: 'Direito Penal Empresarial',
    description: 'Representação em crimes do colarinho branco, fraudes corporativas e investigações.',
    icon: <Shield className="w-8 h-8 text-gold-500" />,
  },
  {
    title: 'Direito Tributário',
    description: 'Planejamento tributário, defesas em execuções fiscais e recuperação de créditos.',
    icon: <FileText className="w-8 h-8 text-gold-500" />,
  },
  {
    title: 'Resolução de Conflitos',
    description: 'Mediação, arbitragem e negociações complexas para soluções ágeis e eficientes.',
    icon: <Gavel className="w-8 h-8 text-gold-500" />,
  },
];

export default function PracticeAreas() {
  return (
    <section id="areas" className="py-24 lg:py-32 bg-graphite-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-gold-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
            Especialidades
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Áreas de Atuação
          </h2>
          <div className="w-24 h-[1px] bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-graphite-950 p-10 border border-white/5 hover:border-gold-500/50 transition-colors duration-500 group"
            >
              <div className="mb-6 transform group-hover:-translate-y-2 transition-transform duration-500">
                {area.icon}
              </div>
              <h3 className="text-xl font-serif text-white mb-4">{area.title}</h3>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                {area.description}
              </p>
              <div className="mt-8">
                <a href="#contato" className="text-gold-500 text-xs uppercase tracking-widest flex items-center group-hover:text-white transition-colors">
                  Saiba mais
                  <span className="ml-2 w-4 h-[1px] bg-gold-500 group-hover:bg-white transition-colors"></span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
