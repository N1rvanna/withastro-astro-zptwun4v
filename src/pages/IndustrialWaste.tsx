import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Factory, Flame, Droplet, Truck, FlaskRound as Flask, Recycle, Home } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const services = [
  {
    icon: Flame,
    title: 'Tratamiento por Pirólisis',
    description: 'Transformación avanzada de residuos mediante tecnología de pirólisis, convirtiendo residuos industriales en combustible reutilizable.',
    path: '/pyrolysistreatment'
  },
  {
    icon: Flask,
    title: 'Biorremediación',
    description: 'Tratamiento especializado de diversos productos químicos industriales y materiales peligrosos utilizando métodos de última generación.',
    path: '/bioremediationservice'
  },
  {
    icon: Droplet,
    title: 'Gestión de Aguas Residuales',
    description: 'Tratamiento integral de aguas residuales domesticas e industriales, incluyendo succión de PTAR y mantenimiento de trampas de grasa.',
    path: '/watertreatment'
  },
  {
    icon: Truck,
    title: 'Servicios de Transporte',
    description: 'Recolección y transporte seguro de residuos líquidos utilizando vehículos vactor y equipos especializados.',
    path: '/transportationservice'
  },
  {
    icon: Factory,
    title: 'Celda de Seguridad',
    description: 'Residuos que por sus características, no pueden ser tratados ni aprovechados y que representan un riesgo significativo para la salud humana y el ambiente.',
    path: '/securitycell'
  },
  {
    icon: Recycle,
    title: 'Servicio de Escombrera',
    description: 'Residuos de Construccion y Demolicion RCD.',
    path: '/escombreraservice'
  }
];

const wasteTypes = [
  'Residuos contaminados con hidrocarburos',
  'Suelos contaminados',
  'Aguas residuales industriales',
  'Fluidos acuosos residenciales',
  'Lodos de corte base aceite',
  'Lodos de corte base agua',
  'Residuos químicos',
  'Lodos industriales'
];

function IndustrialWaste() {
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
            src="https://i.postimg.cc/zGjkVKgm/IMG-0552.png"
            alt="Gestión de Residuos Industriales"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>

        {/* Back to Home Button */}
        <div className="absolute top-24 left-8">
          <HoverBorderGradient
            as={Link}
            to="/"
            className="bg-transparent"
          >
            <span>Volver al inicio</span>
          </HoverBorderGradient>
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Gestión de Residuos Industriales</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl">
              Soluciones avanzadas para desafíos complejos de residuos industriales, garantizando responsabilidad ambiental y sostenibilidad.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Soluciones Integrales para Residuos Industriales</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SADA S.A. E.S.P., ofrecemos un servicio especializado en la destrucción de residuos líquidos o sólidos y el tratamiento de aguas residuales domésticas e industriales, asegurando una gestión segura y ambientalmente responsable. Implementamos tecnologías avanzadas como pirólisis, estabilización en landfarming y disposición final en celdas de seguridad, garantizando el manejo adecuado de todo tipo de residuos industriales.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nuestros Servicios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
              >
                <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <HoverBorderGradient
                  as={Link}
                  to={service.path}
                  className="bg-transparent"
                >
                  <span>Conocer más →</span>
                </HoverBorderGradient>
              </div>
            ))}
          </div>
        </div>

        {/* Waste Types Section */}
        <div className="bg-gradient-to-br from-blue-900 to-gray-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Tipos de Residuos que Manejamos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wasteTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
              >
                <p className="text-lg text-white">{type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-blue-900 to-gray-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Listo para Transformar su Gestión de Residuos?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Asóciese con nosotros para obtener soluciones innovadoras y sostenibles de residuos industriales que protegen tanto su negocio como el medio ambiente.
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
          ← Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default IndustrialWaste;