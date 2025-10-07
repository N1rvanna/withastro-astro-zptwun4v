import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Droplet, Factory, Leaf, Battery, TreePine, Home } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const achievements = [
  {
    icon: Recycle,
    title: '1,000+ Toneladas',
    description: 'De plásticos reciclados y convertidos en combustible para nuestras operaciones'
  },
  {
    icon: Droplet,
    title: '100%',
    description: 'Agua de fuentes sostenibles mediante captación de agua de lluvia'
  },
  {
    icon: Factory,
    title: 'Cero Residuos',
    description: '100% de los residuos operativos tratados y eliminados adecuadamente'
  },
  {
    icon: Leaf,
    title: 'Carbono Neutral',
    description: 'Operaciones autosostenibles mediante el uso de aceite pirolítico'
  }
];

const initiatives = [
  {
    icon: Battery,
    title: 'Tecnología de Pirólisis',
    description: 'Conversión de plásticos residuales en combustible reutilizable mediante procesamiento térmico avanzado'
  },
  {
    icon: Droplet,
    title: 'Gestión del Agua',
    description: 'Sistemas innovadores de captación y tratamiento de agua de lluvia'
  },
  {
    icon: Factory,
    title: 'Procesamiento de Residuos',
    description: 'Tratamiento y transformación completa de residuos operativos'
  },
  {
    icon: TreePine,
    title: 'Impacto Ambiental',
    description: 'Minimización de la huella de carbono mediante prácticas sostenibles'
  },
  {
    icon: Recycle,
    title: 'Economía Circular',
    description: 'Transformación de residuos en recursos y energía valiosos'
  },
  {
    icon: Leaf,
    title: 'Futuro Sostenible',
    description: 'Impulsando la innovación en responsabilidad ambiental'
  }
];

function RecyclingPrograms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-green-900 to-teal-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1613792962823-946490e6fbd7?q=80&w=5340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Innovación en Reciclaje"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Innovación en Reciclaje</h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl">
              Liderando el camino en la gestión sostenible de residuos a través de soluciones innovadoras de reciclaje.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestro Compromiso con la Sostenibilidad</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P., estamos comprometidos con la reducción de nuestra huella de carbono y la optimización de los recursos disponibles. Por ello, hemos desarrollado un programa de reciclaje que nos permite transformar los residuos en nuevas oportunidades, minimizando el impacto ambiental de nuestras operaciones.
            </p>
            <p className="mb-6">
              Aseguramos que el 100% de los residuos generados en nuestras propias operaciones sean tratados y eliminados. El agua contaminada se somete a un proceso de tratamiento para su posterior reutilización, mientras que los residuos sólidos se convierten en plásticos y gases reutilizables, garantizando que nuestras operaciones sean limpias y sostenibles.
            </p>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nuestros Logros</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
              >
                <achievement.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Initiatives Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nuestras Iniciativas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
              >
                <initiative.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{initiative.title}</h3>
                <p className="text-gray-600">{initiative.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-green-900 to-teal-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">Únete a Nuestro Viaje de Sostenibilidad</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Asóciate con nosotros para crear un futuro más sostenible a través de soluciones innovadoras de reciclaje.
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
          className="inline-flex items-center text-green-600 hover:text-green-700 text-lg font-semibold"
        >
          ← Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default RecyclingPrograms;