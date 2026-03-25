import { CheckCircle, Award, Users, Clock } from 'lucide-react';

const features = [
  {
    icon: CheckCircle,
    title: 'Certificados',
    description: 'Técnicos certificados y con licencia profesional',
  },
  {
    icon: Award,
    title: '10+ Años',
    description: 'Experiencia en servicios eléctricos residenciales',
  },
  {
    icon: Users,
    title: '500+ Clientes',
    description: 'Clientes satisfechos con nuestro trabajo',
  },
  {
    icon: Clock,
    title: 'Puntualidad',
    description: 'Respetamos tu tiempo y cumplimos plazos',
  },
];

export function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1769013649427-31c0d746bd7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2FsJTIwcGFuZWwlMjB3aXJpbmd8ZW58MXx8fHwxNzczODY0NzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Electrical work"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl mb-6">¿Por Qué Elegirnos?</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Somos una empresa especializada en servicios eléctricos domiciliarios, 
              comprometidos con la seguridad, calidad y satisfacción de nuestros clientes. 
              Contamos con un equipo de profesionales certificados y equipamiento de última generación.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-1">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
