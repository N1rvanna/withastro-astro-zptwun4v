import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Home, Recycle, Leaf, Factory, FlaskRound as Flask } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Flame,
    title: 'Tecnología Avanzada',
    description: 'Proceso de pirólisis de última generación para la descomposición térmica de residuos.'
  },
  {
    icon: Recycle,
    title: 'Economía Circular',
    description: 'Transformación de residuos en combustibles útiles para aplicaciones industriales.'
  },
  {
    icon: Leaf,
    title: 'Impacto Ambiental',
    description: 'Reducción significativa de emisiones y dependencia de combustibles fósiles.'
  },
  {
    icon: Factory,
    title: 'Eficiencia Industrial',
    description: 'Aprovechamiento energético óptimo de los productos derivados del proceso.'
  }
];

function PyrolysisTreatment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-orange-900 to-red-900">
        <div className="absolute inset-0">
          <img
            src="https://i.postimg.cc/Y28QvJt5/REACTOR3.jpg"
            alt="Tratamiento por Pirólisis"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>

        {/* Return Button */}
        <div className="absolute top-24 left-8">
          <HoverBorderGradient
            as={Link}
            to="/industrial-waste"
            className="bg-transparent"
          >
            <span>Pagina anterior</span>
          </HoverBorderGradient>
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Tratamiento por Pirólisis</h1>
            <p className="text-xl md:text-2xl text-orange-100 max-w-3xl">
              Tecnología avanzada para la transformación sostenible de residuos en energía limpia.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Tecnología de Pirólisis Avanzada</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P. prestamos el servicio de termodestrucción de residuos mediante el proceso de pirólisis, una tecnología avanzada que permite descomponer residuos orgánicos e industriales a altas temperaturas en ausencia de oxígeno. Este proceso no solo elimina de manera segura residuos peligrosos y no peligrosos, sino que también transforma los desechos en productos útiles, alineándose con principios de gestión sostenible y responsable.
            </p>
            <p>
              Como resultado de la pirólisis, se generan aceite pirolítico y gas, los cuales son aprovechados como combustible para equipos industriales, cerrando el ciclo de los materiales y reduciendo la dependencia de combustibles fósiles. Este enfoque está enmarcado en los lineamientos de economía circular, promoviendo la valorización de residuos y contribuyendo a la mitigación del impacto ambiental a través de soluciones energéticas limpias y eficientes.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
            >
              <feature.icon className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-br from-orange-900 to-red-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Proceso de Pirólisis</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Recepción y Preparación</h3>
              <p className="text-orange-100">
                Clasificación y acondicionamiento de residuos para optimizar el proceso de pirólisis.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Descomposición Térmica</h3>
              <p className="text-orange-100">
                Transformación de residuos en ausencia de oxígeno a altas temperaturas.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Recuperación Energética</h3>
              <p className="text-orange-100">
                Obtención y aprovechamiento de aceite pirolítico y gas como combustibles alternativos.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-orange-900 to-red-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Necesita Gestionar sus Residuos de Manera Sostenible?</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Contáctenos para discutir cómo nuestra tecnología de pirólisis puede ayudarle a transformar sus residuos en recursos valiosos.
            </p>
            <HoverBorderGradient
              as={Link}
              to="/request-quote"
              className="bg-transparent"
            >
              <span>Solicitar Cotización</span>
            </HoverBorderGradient>
          </div>
        </div>
      </div>

      {/* Back to Home */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <Link
          to="/"
          className="inline-flex items-center text-orange-600 hover:text-orange-700 text-lg font-semibold"
        >
          <Home className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default PyrolysisTreatment;