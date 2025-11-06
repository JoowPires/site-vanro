import Link from 'next/link'

const FacebookIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h3V2h-3c-3.15 0-4 2.15-4 4v2.5H9v4h3.99V22H14v-8.5z" /></svg>
)
const InstagramIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.055 1.805.248 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.168.422.36 1.057.413 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.055 1.17-.248 1.805-.413 2.227-.217.562-.477.96-.896 1.382-.42.419-.819.679-1.381.896-.422.168-1.057.36-2.227.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.055-1.805-.248-2.227-.413-.562-.217-.96-.477-1.382-.896-.419-.42-.679-.819-.896-1.381-.168.422-.36-1.057-.413-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.055 1.17.248 1.805.413 2.227.217.562.477.96.896 1.382.42-.419.819.679 1.381.896.422.168 1.057.36 2.227.413 1.266.058 1.646.07 4.85.07zM12 7.27c-2.61 0-4.73 2.12-4.73 4.73s2.12 4.73 4.73 4.73 4.73-2.12 4.73-4.73-2.12-4.73-4.73-4.73zm0 7.8c-1.7 0-3.07-1.37-3.07-3.07s1.37-3.07 3.07-3.07 3.07 1.37 3.07 3.07-1.37 3.07-3.07 3.07zM16.96 6.16c-.77 0-1.39.62-1.39 1.39s.62 1.39 1.39 1.39 1.39-.62 1.39-1.39-.62-1.39-1.39-1.39z" /></svg>
)

export default function Footer() {
  return (
    <footer id="contato" className="bg-brand-dark text-brand-light p-10 md:p-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
        <div>
          <h4 className="text-2xl font-heading font-bold text-brand-accent mb-4">
            Tecidos Nobres
          </h4>
          <p className="text-gray-400 font-body text-sm leading-relaxed">
            Sua referência em tecidos de alta qualidade e exclusividade.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold font-body mb-4">Navegação</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-brand-accent transition-colors font-body text-sm">Início</Link></li>
            <li><Link href="#catalogo" className="hover:text-brand-accent transition-colors font-body text-sm">Catálogo</Link></li>
            <li><Link href="#diferenciais" className="hover:text-brand-accent transition-colors font-body text-sm">Diferenciais</Link></li>
            <li><Link href="#depoimentos" className="hover:text-brand-accent transition-colors font-body text-sm">Depoimentos</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold font-body mb-4">Recursos</h4>
          <ul className="space-y-2">
            <li><Link href="#" className="hover:text-brand-accent transition-colors font-body text-sm">Blog</Link></li>
            <li><Link href="#" className="hover:text-brand-accent transition-colors font-body text-sm">FAQ</Link></li>
            <li><Link href="#" className="hover:text-brand-accent transition-colors font-body text-sm">Privacidade</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold font-body mb-4">Entre em Contato</h4>
          <p className="text-gray-400 font-body text-sm mb-2">Email: <a href="mailto:contato@tecidosnobres.com.br" className="hover:text-brand-accent">contato@tecidosnobres.com.br</a></p>
          <p className="text-gray-400 font-body text-sm mb-2">Telefone: <a href="tel:+5511999998888" className="hover:text-brand-accent">(11) 99999-8888</a></p>
          <div className="flex justify-center md:justify-start space-x-4 mt-6">
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-brand-accent"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-brand-accent"><InstagramIcon /></a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 border-t border-gray-700 mt-10 pt-6">
        <p className="font-body text-sm">&copy; {new Date().getFullYear()} Tecidos Nobres. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}