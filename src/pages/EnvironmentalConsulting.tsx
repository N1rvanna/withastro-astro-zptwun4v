import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TreePine, Home, FileText, ClipboardCheck, LineChart, Users, Award } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const services = [
  {
    icon: FileText,
    title: 'Evaluaciones de Impacto Ambiental',
    description: 'Estudios detallados para evaluar y mitigar los impactos ambientales de proyectos y operaciones.'
  },
  {
    icon: ClipboardCheck,
    title: 'Auditorías Ambientales',
    description: 'Evaluaciones sistemáticas para verificar el cumplimiento de normas y regulaciones ambientales.'
  },
  {
    icon: LineChart,
    title: 'Estudios de Línea Base',
    description: 'Análisis exhaustivos del estado actual del medio ambiente antes de iniciar proyectos.'
  },
  {
    icon: Users,
    title: 'Capacitación Especializada',
    description: 'Programas de formación en gestión ambiental y prácticas sostenibles.'
  },
  {
    icon: Award,
    title: 'Gestión de Permisos',
    description: 'Asesoramiento y apoyo en la obtención de licencias y permisos ambientales.'
  },
  {
    icon: TreePine,
    title: 'Planes de Manejo Ambiental',
    description: 'Desarrollo e implementación de estrategias para la gestión sostenible de recursos.'
  }
];

function EnvironmentalConsulting() {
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
            src="https://images.unsplash.com/photo-1622541228926-ead8a35fbdd7?q=80&w=2612&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Consultoría Ambiental"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">SAIDA S.A. E.S.P. Consultoría Ambiental</h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl">
              Soluciones expertas para la gestión ambiental sostenible y el cumplimiento regulatorio.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Overview Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Consultoría Ambiental Integral</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              En SAIDA S.A. E.S.P., ofrecemos servicios de consultoría ambiental diseñados para garantizar el cumplimiento normativo, minimizar los impactos ambientales y promover el desarrollo sostenible. Realizamos evaluaciones y estudios ambientales como Evaluaciones de Impacto Ambiental (EIA), auditorías ambientales y estudios de línea base, proporcionando información clave para la toma de decisiones responsable.
            </p>
            <p>
              Además, brindamos asesoría en gestión ambiental y cumplimiento normativo, apoyando en la obtención de permisos y licencias, así como en la implementación de planes de gestión, remediación y manejo de residuos. Complementamos nuestro servicio con capacitaciones especializadas, sensibilizando a empresas y comunidades sobre la importancia de la sostenibilidad y la conservación ambiental.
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
                <service.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-br from-green-900 to-teal-900 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Beneficios de Nuestra Consultoría</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Cumplimiento Normativo</h3>
              <p className="text-green-100">
                Aseguramos que su organización cumpla con todas las regulaciones ambientales aplicables, evitando sanciones y protegiendo su reputación.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Eficiencia Operativa</h3>
              <p className="text-green-100">
                Optimizamos sus procesos para reducir el consumo de recursos y minimizar el impacto ambiental, generando ahorros significativos.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Gestión de Riesgos</h3>
              <p className="text-green-100">
                Identificamos y mitigamos riesgos ambientales potenciales antes de que se conviertan en problemas costosos.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-3">Sostenibilidad a Largo Plazo</h3>
              <p className="text-green-100">
                Desarrollamos estrategias que equilibran el crecimiento económico con la responsabilidad ambiental.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-green-900 to-teal-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Listo para Mejorar su Gestión Ambiental?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Contacte con nuestro equipo de expertos para discutir cómo podemos ayudar a su organización a alcanzar sus objetivos de sostenibilidad.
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

export default EnvironmentalConsulting;