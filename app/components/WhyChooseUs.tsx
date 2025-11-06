import React from 'react'

const IconePlaceholder = ({ simbolo }: { simbolo: string }) => (
    <div className="flex items-center justify-center w-12 h-12 bg-brand-accent text-white rounded-full mb-4 text-2xl font-bold font-heading">
      {simbolo}
    </div>
)

const differentials = [
  {
    icon: <IconePlaceholder simbolo="Q" />,
    title: 'Qualidade Superior',
    description: 'Selecionamos apenas os melhores fornecedores, garantindo tecidos com durabilidade e acabamento impecáveis.',
  },
  {
    icon: <IconePlaceholder simbolo="E" />,
    title: 'Coleções Exclusivas',
    description: 'Oferecemos uma curadoria única de tecidos, muitos importados, que você não encontrará em outro lugar.',
  },
  {
    icon: <IconePlaceholder simbolo="S" />,
    title: 'Sustentabilidade',
    description: 'Priorizamos tecidos produzidos de forma ética e sustentável, com respeito ao meio ambiente.',
  },
  {
    icon: <IconePlaceholder simbolo="A" />,
    title: 'Atendimento Personalizado',
    description: 'Nossa equipe está pronta para auxiliar você na escolha ideal para o seu projeto.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="diferenciais" className="py-20 bg-brand-secondary">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-primary mb-16">
          Por Que Escolher a Tecidos Nobres?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {differentials.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              {item.icon}
              <h3 className="text-2xl font-heading font-semibold text-brand-dark mb-3">
                {item.title}
              </h3>
              <p className="text-gray-text font-body leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}