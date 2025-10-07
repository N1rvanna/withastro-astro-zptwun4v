import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home, Lock, FileCheck, AlertTriangle, LineChart } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Shield,
    title: 'Confinamiento Seguro',
    description: 'Sistemas de impermeabilización multicapa y control riguroso para residuos peligrosos.'
  },
  {
    icon: Lock,
    title: 'Control Permanente',
    description: 'Monitoreo continuo y gestión controlada de residuos estabilizados.'
  },
  {
    icon: FileCheck,
    title: 'Cumplimiento Normativo',
    description: 'Operaciones alineadas con la normativa ambiental colombiana vigente.'
  },
  {
    icon: LineChart,
    title: 'Monitoreo Ambiental',
    description: 'Seguimiento constante de parámetros ambientales y control de lixiviados.'
  }
];

function SecurityCell() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1717667745934-53091623e8ee?q=80&w=3024&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Celda de Seguridad"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Celda de Seguridad</h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl">
              Disposición final segura y controlada para residuos peligrosos que requieren confinamiento especial.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Disposición Final Especializada</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P. ofrecemos el servicio especializado de disposición final en Celda de Seguridad, destinado a aquellos residuos peligrosos que, por su naturaleza, no pueden ser destruidos, tratados ni aprovechados mediante otros procesos. Esta solución está diseñada para residuos que representan un alto riesgo para la salud humana y el medio ambiente, y que requieren un confinamiento seguro, controlado y permanente. Se trata de residuos estabilizados y previamente clasificados como compatibles, que no generan reacciones químicas peligrosas entre sí.
            </p>
            <p>
              Nuestra Celda de Seguridad aplica rigurosos métodos y obras de ingeniería, incluyendo sistemas de impermeabilización multicapa, control de lixiviados y monitoreo ambiental, con el objetivo de evitar cualquier tipo de filtración o dispersión de contaminantes al suelo, aire o cuerpos de agua. Este servicio cumple con la normativa ambiental colombiana y forma parte de nuestra apuesta por una gestión responsable de residuos peligrosos, brindando a nuestros clientes una opción segura, legal y técnica para el manejo de residuos que no pueden ser dispuestos por otros medios.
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
              <feature.icon className="w-12 h-12 text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Technical Details Section */}
        <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Características Técnicas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Sistema de Impermeabilización</h3>
              <p className="text-gray-200">
                Múltiples capas de protección que previenen la filtración de contaminantes al suelo y aguas subterráneas.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Control de Lixiviados</h3>
              <p className="text-gray-200">
                Sistema avanzado de recolección y tratamiento de lixiviados para prevenir impactos ambientales.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Monitoreo Ambiental</h3>
              <p className="text-gray-200">
                Seguimiento continuo de parámetros ambientales para garantizar la seguridad de la operación.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Clasificación de Residuos</h3>
              <p className="text-gray-200">
                Estricto control de compatibilidad para prevenir reacciones químicas indeseadas.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Necesita Disposición Final Segura?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Contáctenos para discutir sus necesidades de disposición de residuos peligrosos de manera segura y responsable.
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
          className="inline-flex items-center text-gray-600 hover:text-gray-700 text-lg font-semibold"
        >
          <Home className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default SecurityCell;