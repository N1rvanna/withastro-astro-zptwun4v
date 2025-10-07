import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Home, Truck, FileCheck, Shield, Recycle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Building2,
    title: 'Escombrera Licenciada',
    description: 'Instalaciones autorizadas para la disposición segura de RCD.'
  },
  {
    icon: Truck,
    title: 'Gestión Integral',
    description: 'Recepción, clasificación y disposición técnica de residuos.'
  },
  {
    icon: Shield,
    title: 'Control Ambiental',
    description: 'Monitoreo y prevención de impactos ambientales.'
  },
  {
    icon: FileCheck,
    title: 'Cumplimiento Legal',
    description: 'Operaciones alineadas con la normativa colombiana vigente.'
  }
];

function EscombreraService() {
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
            src="https://images.unsplash.com/photo-1711618732595-0c517e08d40c?q=80&w=2006&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Servicio de Escombrera"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Servicio de Escombrera</h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl">
              Disposición final autorizada y responsable de Residuos de Construcción y Demolición (RCD).
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Gestión Responsable de RCD</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P. contamos con una escombrera licenciada para la disposición final de Residuos de Construcción y Demolición (RCD), cumpliendo con todos los requisitos legales y ambientales exigidos por la normativa colombiana. Este servicio está orientado a empresas constructoras, entidades públicas y privadas, así como a generadores particulares que requieren una alternativa segura, controlada y autorizada para el manejo de sus residuos inertes y no peligrosos derivados de actividades de construcción, remodelación, demolición o excavación.
            </p>
            <p>
              Nuestra escombrera garantiza un proceso de recepción, clasificación y disposición técnica de los RCD, evitando impactos negativos sobre el entorno y reduciendo los riesgos de contaminación. Con infraestructura adecuada, personal capacitado y un firme compromiso con la sostenibilidad, facilitamos a nuestros clientes el cumplimiento de sus obligaciones ambientales, promoviendo el orden y control en la gestión de residuos de obra civil en todo el territorio donde operamos.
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

        {/* Services Section */}
        <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Nuestros Servicios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Recepción de RCD</h3>
              <p className="text-gray-200">
                Proceso controlado de recepción y verificación de residuos de construcción y demolición.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Clasificación Técnica</h3>
              <p className="text-gray-200">
                Separación y clasificación de materiales según su tipo y potencial de aprovechamiento.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Disposición Final</h3>
              <p className="text-gray-200">
                Disposición técnica y controlada en áreas específicamente designadas y autorizadas.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Control Ambiental</h3>
              <p className="text-gray-200">
                Monitoreo continuo para prevenir impactos ambientales y garantizar una operación sostenible.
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

export default EscombreraService;