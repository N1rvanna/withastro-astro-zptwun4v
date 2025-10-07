import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Truck, Home, Shield, Clock, Award, Users } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Truck,
    title: 'Flota Especializada',
    description: 'Vehículos VACTOR, compactadores, volquetas selladas y turbos refrigerados para todo tipo de residuos.'
  },
  {
    icon: Shield,
    title: 'Cumplimiento Ambiental',
    description: 'Operaciones autorizadas y reguladas bajo estrictos estándares ambientales.'
  },
  {
    icon: Clock,
    title: 'Respuesta Oportuna',
    description: 'Servicio eficiente y puntual adaptado a las necesidades de cada cliente.'
  },
  {
    icon: Users,
    title: 'Personal Capacitado',
    description: 'Equipo profesional con experiencia en manejo seguro de residuos.'
  }
];

function TransportationService() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-blue-900 to-gray-900">
        <div className="absolute inset-0">
          <img
            src="https://i.postimg.cc/FK6G3BtZ/CARROS2.jpg"
            alt="Transporte de Residuos"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Transporte de Residuos</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl">
              Servicio integral de recolección y transporte con flota especializada y personal capacitado.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Servicio Integral de Transporte</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P. ofrecemos un servicio integral de recolección, transporte y manejo de residuos adaptado a las necesidades específicas de cada cliente, con una flota moderna y especializada que garantiza eficiencia operativa y cumplimiento ambiental. Contamos con vehículos tipo VACTOR, equipados con sistemas de vacío para la succión y transporte de lodos, trampas de grasa, residuos de PTARD, sistemas de alcantarillado y pozos sépticos, ideales para la atención de servicios industriales y municipales con altos estándares técnicos.
            </p>
            <p>
              Nuestra gama de vehículos incluye también compactadores para la prestación del servicio público de aseo en áreas urbanas y rurales, volquetas selladas para el transporte seguro de lodos, volquetas abiertas para el manejo de escombros, y turbos refrigeradas, especialmente acondicionadas para el transporte de residuos de atención en salud y otras actividades que requieren control térmico. Todos nuestros vehículos están debidamente autorizados, operados por personal capacitado, y listos para responder de manera oportuna y segura a los desafíos logísticos de nuestros clientes en todo el territorio nacional.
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
              <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Services Section */}
        <div className="bg-gradient-to-br from-blue-900 to-gray-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Nuestra Flota</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Vehículos VACTOR</h3>
              <p className="text-blue-100">
                Equipados con sistemas de vacío para succión y transporte de lodos, trampas de grasa y residuos de PTARD.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Compactadores</h3>
              <p className="text-blue-100">
                Para servicio público de aseo en áreas urbanas y rurales con máxima eficiencia.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Volquetas Especializadas</h3>
              <p className="text-blue-100">
                Selladas para lodos y abiertas para escombros, garantizando transporte seguro.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Turbos Refrigerados</h3>
              <p className="text-blue-100">
                Acondicionados para residuos que requieren control térmico y manejo especial.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-blue-900 to-gray-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Necesita Servicios de Transporte Especializado?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Contáctenos para discutir cómo podemos ayudarle con sus necesidades de transporte de residuos.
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
          className="inline-flex items-center text-blue-600 hover:text-blue-700 text-lg font-semibold"
        >
          <Home className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default TransportationService;