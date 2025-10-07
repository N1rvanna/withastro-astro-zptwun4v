import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Users, Calendar, Award, Leaf, Building2, FileText } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const milestones = [
  {
    year: '2012',
    title: 'Fundación',
    description: 'Inicio de operaciones en San Vicente del Caguán, Caquetá.'
  },
  {
    year: '2015',
    title: 'Expansión Regional',
    description: 'Cobertura departamental.'
  },
  {
    year: '2018',
    title: 'Innovación Tecnológica',
    description: 'Implementación de tecnología de pirólisis para tratamiento de residuos.'
  },
  {
    year: '2023',
    title: 'Liderazgo Ambiental',
    description: 'Reconocimiento como líder en gestión sostenible de residuos.'
  }
];

const values = [
  {
    icon: Leaf,
    title: 'Sostenibilidad',
    description: 'Compromiso con prácticas ambientalmente responsables.'
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Impacto positivo en el desarrollo local.'
  },
  {
    icon: Building2,
    title: 'Innovación',
    description: 'Adopción de tecnologías avanzadas.'
  },
  {
    icon: Award,
    title: 'Excelencia',
    description: 'Altos estándares de calidad en servicio.'
  }
];

function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552879890-3a06dd3a06c2?q=80&w=3743&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Sobre nosotros"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>

        {/* Return to Main Page Button */}
        <div className="absolute top-8 left-8">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-white/90 backdrop-blur-sm text-teal-900 rounded-full hover:bg-white transition-all duration-300 shadow-lg"
          >
            <Home className="w-5 h-5 mr-2" />
            <span className="font-semibold">Volver a la Página Principal</span>
          </Link>
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Sobre Nosotros</h1>
            <p className="text-xl md:text-2xl text-teal-100 max-w-3xl">
              Liderando el camino hacia un futuro más sostenible en la gestión de residuos.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Historia</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              Saida S.A. E.S.P. es una empresa con sede en Caquetá, fundada en 2012, dedicada al tratamiento y disposición final de residuos. Con una visión de responsabilidad ambiental, implementamos tratamientos innovadores enfocados en la economía circular, asegurando soluciones sostenibles para la gestión de residuos.
            </p>
            <p>
              A lo largo de nuestra trayectoria, nos hemos consolidado como líderes en el sector, implementando tecnologías avanzadas y prácticas sostenibles que nos permiten ofrecer soluciones integrales para la gestión de residuos, siempre con un compromiso inquebrantable con el medio ambiente y el desarrollo de nuestra región.
            </p>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nuestra Trayectoria</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-teal-600 mb-4">{milestone.year}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                <p className="text-gray-600">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-br from-teal-900 to-blue-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
              >
                <value.icon className="w-12 h-12 text-teal-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-teal-100">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Misión</h3>
            <p className="text-gray-600">
              Proporcionar soluciones innovadoras y sostenibles para la gestión de residuos, contribuyendo al bienestar de nuestra comunidad y la preservación del medio ambiente a través de prácticas responsables y tecnología avanzada.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Visión</h3>
            <p className="text-gray-600">
              Ser reconocidos como líderes regionales en la gestión sostenible de residuos, estableciendo nuevos estándares de excelencia en prácticas ambientales y contribuyendo activamente al desarrollo de una economía circular.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-teal-900 to-blue-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Quieres Conocer Más?</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Descubre cómo podemos ayudarte con soluciones sostenibles para la gestión de residuos.
            </p>
            <HoverBorderGradient
              as={Link}
              to="/request-quote"
              className="bg-transparent"
            >
              <span>Solicitar Información</span>
            </HoverBorderGradient>
          </div>
        </div>
      </div>

      {/* Back to Home */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <Link
          to="/"
          className="inline-flex items-center text-teal-600 hover:text-teal-700 text-lg font-semibold"
        >
          <Home className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default AboutUs;