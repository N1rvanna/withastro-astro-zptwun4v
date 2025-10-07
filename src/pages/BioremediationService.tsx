import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FlaskRound as Flask, Home, Leaf, LineChart, Shield, Recycle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Flask,
    title: 'Tecnología Avanzada',
    description: 'Sistema de biopilas con parámetros técnicos optimizados para máxima eficiencia.'
  },
  {
    icon: Leaf,
    title: 'Proceso Natural',
    description: 'Biorremediación mediante microorganismos especializados y procesos biológicos.'
  },
  {
    icon: LineChart,
    title: 'Control Técnico',
    description: 'Monitoreo constante de aireación, humedad, temperatura y nutrientes.'
  },
  {
    icon: Shield,
    title: 'Cumplimiento Ambiental',
    description: 'Operaciones alineadas con la normativa ambiental vigente.'
  }
];

function BioremediationService() {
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
            src="https://images.unsplash.com/photo-1701979920755-f05bdb40bf86?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Biorremediación"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Biorremediación</h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl">
              Recuperación natural y eficiente de suelos contaminados mediante procesos biológicos avanzados.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Biorremediación Avanzada</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P. ofrecemos el servicio de biorremediación de tierras contaminadas y lodos, una solución ambientalmente responsable para la recuperación de suelos afectados por hidrocarburos, aceites, metales pesados y otros contaminantes. Utilizamos tecnologías basadas en procesos biológicos naturales, potenciados mediante sistemas de biopilas, que permiten acelerar la degradación de los compuestos tóxicos mediante la acción controlada de microorganismos especializados.
            </p>
            <p>
              Nuestras biopilas están diseñadas con parámetros técnicos que garantizan condiciones óptimas de aireación, humedad, temperatura y nutrientes, logrando una reducción eficiente de la carga contaminante en tiempos más cortos. Este servicio cumple con la normativa ambiental colombiana y forma parte de nuestro compromiso con la restauración de suelos degradados, ofreciendo a nuestros clientes una alternativa eficaz y sostenible para el tratamiento de residuos contaminados y la rehabilitación de áreas impactadas.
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
              <feature.icon className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-br from-green-900 to-teal-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Nuestro Proceso</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Evaluación Inicial</h3>
              <p className="text-green-100">
                Análisis detallado del tipo y nivel de contaminación para diseñar el tratamiento óptimo.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Tratamiento Biológico</h3>
              <p className="text-green-100">
                Aplicación de microorganismos especializados y control de condiciones ambientales.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Monitoreo y Verificación</h3>
              <p className="text-green-100">
                Seguimiento continuo del proceso y verificación de resultados mediante análisis de laboratorio.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-green-900 to-teal-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Necesita Recuperar Suelos Contaminados?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Contáctenos para discutir cómo podemos ayudarle con la biorremediación de sus suelos afectados.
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
          <Home className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default BioremediationService;