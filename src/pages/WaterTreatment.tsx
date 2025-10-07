import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Home, FlaskRound as Flask, Leaf, Award, Recycle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Flask,
    title: 'Gas Energy Mixing',
    description: 'Sistema avanzado de flotación y floculación que proporciona resultados superiores.'
  },
  {
    icon: Leaf,
    title: 'Responsabilidad Ambiental',
    description: 'Compromiso con prácticas sostenibles y protección del medio ambiente.'
  },
  {
    icon: Award,
    title: 'Eficiencia Comercial',
    description: 'Soluciones optimizadas que garantizan resultados efectivos.'
  },
  {
    icon: Recycle,
    title: 'Precios Competitivos',
    description: 'Excelente relación calidad-precio en todos nuestros servicios.'
  }
];

function WaterTreatment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-blue-900 to-teal-900">
        <div className="absolute inset-0">
          <img
            src="https://i.postimg.cc/mrZ61hkQ/piscinas.jpg"
            alt="Tratamiento de Aguas"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Tratamiento de Aguas</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl">
              Soluciones avanzadas para el tratamiento de aguas residuales domésticas e industriales.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Tecnología Avanzada de Tratamiento</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P. ofrecemos un servicio especializado de tratamiento de aguas residuales domésticas e industriales utilizando tecnología innovadora. Este sistema combina procesos avanzados de flotación, floculación y mezcla energética con microburbujas, logrando una separación altamente eficiente de sólidos, grasas, aceites y otros contaminantes presentes en el agua. Gracias a esta tecnología, alcanzamos niveles de depuración superiores a los métodos convencionales, optimizando tiempos de operación y reduciendo el uso de productos químicos.

Nuestro servicio está diseñado para empresas que buscan cumplir con la normativa ambiental vigente, mejorar sus procesos hídricos y reducir su huella ecológica, todo con un enfoque de responsabilidad ambiental y eficiencia comercial. Además, ofrecemos soluciones a la medida, con precios competitivos, acompañamiento técnico continuo y un firme compromiso con la sostenibilidad y la innovación tecnológica en el tratamiento de aguas.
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

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-blue-900 to-teal-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Necesita Tratamiento de Aguas?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Contáctenos para discutir cómo podemos ayudarle con sus necesidades de tratamiento de aguas residuales.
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

export default WaterTreatment;