import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';

const team = [
  {
    name: 'Dr. Arthur Valente',
    role: 'Sócio Fundador',
    specialty: 'Direito Empresarial & Fusões',
    bio: 'Mestre em Direito Comercial pela USP, com mais de 25 anos de experiência na estruturação de grandes negócios e litígios societários.',
    image: 'https://picsum.photos/seed/lawyer1/600/800',
  },
  {
    name: 'Dra. Helena Montenegro',
    role: 'Sócia Diretora',
    specialty: 'Direito Civil & Sucessões',
    bio: 'Doutora em Direito Civil, especialista em planejamento patrimonial e sucessório para famílias de alto patrimônio.',
    image: 'https://picsum.photos/seed/lawyer2/600/800',
  },
  {
    name: 'Dr. Carlos Drummond',
    role: 'Sócio',
    specialty: 'Direito Penal Empresarial',
    bio: 'Ex-promotor de justiça, atua exclusivamente na defesa de executivos e corporações em investigações complexas.',
    image: 'https://picsum.photos/seed/lawyer3/600/800',
  },
];

export default function Team() {
  return (
    <section id="equipe" className="py-24 lg:py-32 bg-graphite-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-gold-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">
            Nossos Especialistas
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Corpo Jurídico
          </h2>
          <div className="w-24 h-[1px] bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-transparent to-transparent opacity-80"></div>
                
                {/* Social Links on Hover */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex justify-center space-x-4">
                  <a href="#" className="w-10 h-10 bg-gold-500 flex items-center justify-center text-graphite-950 hover:bg-white transition-colors">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gold-500 flex items-center justify-center text-graphite-950 hover:bg-white transition-colors">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
              
              <div className="text-left">
                <h3 className="text-2xl font-serif text-white mb-1">{member.name}</h3>
                <p className="text-gold-500 text-xs uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-gray-400 font-light text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>
                <p className="text-white text-xs font-semibold uppercase tracking-wider border-t border-white/10 pt-4 inline-block">
                  {member.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
