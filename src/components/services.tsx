import { Zap, Shield, Clock, Lightbulb, Plug, Settings } from 'lucide-react';

const services = [
  {
    icon: Lightbulb,
    title: 'Instalación de Iluminación',
    description: 'Instalación y actualización de sistemas de iluminación LED, lámparas decorativas y soluciones de iluminación inteligente.',
  },
  {
    icon: Plug,
    title: 'Instalación de Tomacorrientes',
    description: 'Instalación de enchufes, tomacorrientes USB y sistemas de carga para vehículos eléctricos.',
  },
  {
    icon: Settings,
    title: 'Tableros Eléctricos',
    description: 'Instalación y actualización de tableros eléctricos, breakers y sistemas de protección.',
  },
  {
    icon: Zap,
    title: 'Mantenimiento Preventivo',
    description: 'Revisiones periódicas de instalaciones eléctricas para garantizar seguridad y eficiencia.',
  },
  {
    icon: Shield,
    title: 'Sistemas de Protección',
    description: 'Instalación de sistemas de tierra, supresores de picos y protección contra sobrecargas.',
  },
  {
    icon: Clock,
    title: 'Emergencias 24/7',
    description: 'Servicio de atención de emergencias eléctricas disponible las 24 horas del día.',
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Nuestros Servicios</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios eléctricos profesionales para tu hogar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
