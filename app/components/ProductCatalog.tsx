import ProductCard from './ProductCard'

const tecidos = [
  {
    id: 1,
    nome: 'Linho Belga Premium',
    descricao: 'Linho 100% puro com certificação, ideal para roupas de verão, estofamento e cortinas.',
    imagem: '/images/produto-linho.jpg',
  },
  {
    id: 2,
    nome: 'Seda Pura Jacquard',
    descricao: 'Seda luxuosa com padronagem jacquard delicada, perfeita para alta costura.',
    imagem: '/images/produto-seda.jpg',
  },
  {
    id: 3,
    nome: 'Algodão Egípcio 400 Fios',
    descricao: 'Algodão de fibra longa, extremamente macio e resistente. Excelente para camisaria de luxo.',
    imagem: '/images/produto-algodao.jpg',
  },
  {
    id: 4,
    nome: 'Viscose Crepe Estampada',
    descricao: 'Viscose com textura crepe, caimento fluido e estampas exclusivas.',
    imagem: '/images/produto-viscose.jpg',
  },
]

export default function ProductCatalog() {
  return (
    <section id="catalogo" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center text-brand-primary mb-16">
          Nossa Coleção Exclusiva
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {tecidos.map((tecido) => (
            <ProductCard key={tecido.id} {...tecido} />
          ))}
        </div>
      </div>
    </section>
  )
}