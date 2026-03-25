import { Zap } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1772817259738-941b9f5f30b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHJlc2lkZW50aWFsJTIwd29ya3xlbnwxfHx8fDE3NzM5NDA4NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-700/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="bg-yellow-400 p-4 rounded-full">
            <Zap className="w-12 h-12 text-blue-900" />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl mb-6">Servicios Eléctricos Domiciliarios</h1>
        <p className="text-xl md:text-2xl mb-8 text-blue-100">
          Soluciones profesionales y seguras para tu hogar
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#contacto" 
            className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg hover:bg-yellow-300 transition-colors"
          >
            Solicitar Presupuesto
          </a>
          <a 
            href="#servicios" 
            className="bg-white/10 text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/30"
          >
            Ver Servicios
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </div>
  );
}
