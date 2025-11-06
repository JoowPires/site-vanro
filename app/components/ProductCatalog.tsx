import ProductCard from './ProductCard'

const tecidos = [
  {
    id: 1,
    nome: 'Aqui pode colocar o que quiser',
    descricao: 'Linho 100% puro com certificação, ideal para roupas de verão, estofamento e cortinas.',
    imagem: '/images/produto-linho.jpg',
  },
  {
    id: 2,
    nome: 'Aqui também',
    descricao: 'Seda luxuosa com padronagem jacquard delicada, perfeita para alta costura.',
    imagem: '/images/produto-seda.jpg',
  },
  {
    id: 3,
    nome: 'nesse tambem',
    descricao: 'Algodão de fibra longa, extremamente macio e resistente. Excelente para camisaria de luxo.',
    imagem: '/images/produto-algodao.jpg',
  },
  {
    id: 4,
    nome: 'E no site todos',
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