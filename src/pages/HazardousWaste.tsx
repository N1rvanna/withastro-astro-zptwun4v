import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FlaskRound as Flask, Flame, Leaf, ShieldCheck, Microscope, Recycle, Home } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Destrucción Segura de Patógenos',
    description: 'Eliminación completa de materiales infecciosos y patógenos mediante procesamiento térmico avanzado.'
  },
  {
    icon: Leaf,
    title: 'Cero Emisiones',
    description: 'Sin emisiones contaminantes como la incineración tradicional, evitando la liberación de dioxinas y furanos nocivos.'
  },
  {
    icon: Flame,
    title: 'Proceso Autosostenible',
    description: 'El combustible generado alimenta el proceso de pirólisis, creando un sistema con huella de carbono cero.'
  },
  {
    icon: Microscope,
    title: 'Experiencia en Residuos Peligrosos',
    description: 'Manejo y tratamiento especializado de todo tipo de materiales médicos y peligrosos.'
  },
  {
    icon: Flask,
    title: 'Tecnología Avanzada',
    description: 'Tecnología de pirólisis de última generación para una óptima descomposición de residuos y recuperación de energía.'
  },
  {
    icon: Recycle,
    title: 'Economía Circular',
    description: 'Conversión de residuos en energía útil manteniendo la responsabilidad ambiental.'
  }
];

function HazardousWaste() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-purple-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://i.postimg.cc/524fBW6H/IMG-0567.png"
            alt="Gestión de Residuos Peligrosos"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Gestión de Residuos Peligrosos</h1>
            <p className="text-xl md:text-2xl text-purple-100 max-w-3xl">
              Tecnología de pirólisis avanzada para el tratamiento seguro y sostenible de residuos peligrosos.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Tecnología Innovadora de Pirólisis</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              La pirólisis es un proceso térmico en el que los residuos se descomponen en ausencia de oxígeno, transformándolos en gases, aceites y carbono.
            </p>
            <p className="mb-6">
              Para los residuos peligrosos, ofrece ventajas clave como la destrucción segura de patógenos y materiales infecciosos, reduciendo los riesgos para la salud. Además, no genera emisiones contaminantes como la incineración tradicional, minimizando la liberación de dioxinas y furanos.
            </p>
            <p>
              Desde una perspectiva ambiental, el combustible generado en la pirólisis puede utilizarse para alimentar el propio proceso, creando un sistema autosostenible con huella de carbono cero, convirtiéndolo en una solución limpia y eficiente para la gestión de residuos.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Beneficios Clave</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
              >
                <benefit.icon className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Nuestro Proceso</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Recolección</h3>
              <p className="text-purple-100">
                Recolección y transporte seguro de residuos peligrosos utilizando contenedores y vehículos especializados.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Tratamiento</h3>
              <p className="text-purple-100">
                El proceso avanzado de pirólisis descompone los residuos en componentes útiles mientras elimina los patógenos.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Recuperación</h3>
              <p className="text-purple-100">
                Recuperación de energía y disposición sostenible de materiales procesados, manteniendo estándares ambientales.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Listo para Implementar una Gestión Sostenible de Residuos?</h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Asóciese con nosotros para obtener soluciones seguras, eficientes y ambientalmente responsables en la gestión de residuos peligrosos.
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
          className="inline-flex items-center text-purple-600 hover:text-purple-700 text-lg font-semibold"
        >
          ← Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default HazardousWaste;