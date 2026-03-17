import { Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-graphite-950 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="font-serif text-2xl tracking-wider text-white mb-6 block">
              VERITAS <span className="text-gold-500">&</span> CO.
            </a>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
              Excelência jurídica, ética inabalável e resultados extraordinários para clientes exigentes.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#sobre" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Sobre o Escritório</a></li>
              <li><a href="#areas" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Áreas de Atuação</a></li>
              <li><a href="#equipe" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Nossa Equipe</a></li>
              <li><a href="#contato" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-6">Áreas de Atuação</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Direito Civil</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Direito Empresarial</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Direito Trabalhista</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold-500 text-sm transition-colors">Direito Penal Empresarial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-4">
              Receba atualizações jurídicas relevantes para o seu negócio.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="bg-graphite-900 border border-white/20 px-4 py-2 text-white text-sm focus:outline-none focus:border-gold-500 w-full"
              />
              <button
                type="submit"
                className="bg-gold-500 text-graphite-950 px-4 py-2 text-sm font-semibold hover:bg-gold-400 transition-colors"
              >
                Assinar
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Veritas & Co. Advogados. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Política de Privacidade</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Termos de Uso</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Avisos Legais</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
