import Image from 'next/image'
import Link from 'next/link'

interface ProductCardProps {
  id: number;
  nome: string;
  descricao: string;
  imagem: string;
}

export default function ProductCard({ id, nome, descricao, imagem }: ProductCardProps) {
  return (
    <div
      className="bg-brand-light rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
    >
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={imagem}
          alt={nome}
          fill={true}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-heading font-semibold text-brand-primary mb-2">
          {nome}
        </h3>
        <p className="text-gray-text font-body mb-4 line-clamp-3">{descricao}</p>
        <Link
          href={`/produtos/${id}`}
          className="text-brand-accent font-semibold font-body hover:underline text-lg"
        >
          Ver detalhes
        </Link>
      </div>
    </div>
  )
}