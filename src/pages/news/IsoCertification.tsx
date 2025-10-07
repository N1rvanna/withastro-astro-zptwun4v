import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Clock, ArrowLeft, Award, Shield, CheckCircle } from 'lucide-react';
import Footer from '../../components/Footer';
import Navigation from '../../components/Navigation';
import { HoverBorderGradient } from '../../components/HoverBorderGradient';

function IsoCertification() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      
      {/* Hero Section */}
      <div className="relative pt-32 bg-gradient-to-br from-green-900 to-teal-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Certificación ISO 14001"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>

        {/* Back Button */}
        <div className="absolute top-24 left-8">
          <HoverBorderGradient
            as={Link}
            to="/news"
            className="bg-transparent"
          >
            <span className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a Noticias
            </span>
          </HoverBorderGradient>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 text-center py-16">
          <div className="mb-4">
            <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              Certificaciones
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Certificación Ambiental ISO 14001
          </h1>
          <div className="flex items-center justify-center text-green-100 text-lg">
            <Clock className="w-5 h-5 mr-2" />
            5 de diciembre, 2024
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Un Reconocimiento a Nuestro Compromiso Ambiental</h2>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              SAIDA S.A. E.S.P. ha obtenido la prestigiosa certificación ISO 14001, un reconocimiento internacional que valida nuestro sistema de gestión ambiental y nuestro compromiso inquebrantable con las mejores prácticas ambientales. Esta certificación representa un hito significativo en nuestra trayectoria hacia la excelencia ambiental.
            </p>

            {/* First Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Ceremonia de certificación ISO 14001"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">ISO 14001</h3>
                <p className="text-gray-600">Certificación internacional de gestión ambiental</p>
              </div>
              <div className="bg-teal-50 rounded-xl p-6 text-center">
                <Shield className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Auditoría Externa</h3>
                <p className="text-gray-600">Evaluación rigurosa por organismo certificador</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <CheckCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Mejora Continua</h3>
                <p className="text-gray-600">Compromiso con la optimización constante</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">¿Qué es la ISO 14001?</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              La ISO 14001 es una norma internacional que especifica los requisitos para un sistema de gestión ambiental efectivo. Esta certificación demuestra que una organización ha implementado un marco sistemático para gestionar sus responsabilidades ambientales de manera que contribuya al pilar ambiental de la sostenibilidad.
            </p>

            {/* Second Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1585871746932-e133d3fedf4d?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Equipo de gestión ambiental"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Proceso de Certificación</h3>
            <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-xl p-6 my-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Etapas del Proceso</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <p className="font-medium text-gray-900">Evaluación Inicial</p>
                    <p className="text-gray-600 text-sm">Análisis exhaustivo de nuestros procesos ambientales</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <p className="font-medium text-gray-900">Implementación del Sistema</p>
                    <p className="text-gray-600 text-sm">Desarrollo e implementación de políticas y procedimientos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <p className="font-medium text-gray-900">Auditoría Externa</p>
                    <p className="text-gray-600 text-sm">Evaluación rigurosa por organismo certificador acreditado</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</div>
                  <div>
                    <p className="font-medium text-gray-900">Certificación</p>
                    <p className="text-gray-600 text-sm">Obtención del certificado tras cumplir todos los requisitos</p>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Beneficios de la Certificación</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Mejora continua en el desempeño ambiental de nuestras operaciones</li>
              <li>Reducción del impacto ambiental y optimización del uso de recursos</li>
              <li>Cumplimiento riguroso de la legislación ambiental vigente</li>
              <li>Fortalecimiento de la confianza de clientes y stakeholders</li>
              <li>Identificación y gestión proactiva de riesgos ambientales</li>
              <li>Promoción de la responsabilidad ambiental en toda la organización</li>
            </ul>

            {/* Third Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Instalaciones con certificación ambiental"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Nuestros Compromisos Ambientales</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="bg-green-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Gestión de Residuos</h4>
                <p className="text-gray-700 text-sm">Implementación de tecnologías limpias y procesos eficientes para el tratamiento de residuos.</p>
              </div>
              <div className="bg-teal-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Conservación de Recursos</h4>
                <p className="text-gray-700 text-sm">Optimización del uso de agua, energía y materias primas en todos nuestros procesos.</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Prevención de la Contaminación</h4>
                <p className="text-gray-700 text-sm">Medidas proactivas para prevenir la contaminación del aire, agua y suelo.</p>
              </div>
              <div className="bg-indigo-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Educación Ambiental</h4>
                <p className="text-gray-700 text-sm">Programas de capacitación y sensibilización para empleados y comunidades.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-6 my-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Declaración de Compromiso</h4>
              <p className="text-gray-700">
                "La obtención de la certificación ISO 14001 reafirma nuestro compromiso con la protección del medio ambiente y el desarrollo sostenible. Continuaremos trabajando incansablemente para ser líderes en gestión ambiental responsable, contribuyendo a un futuro más verde para las próximas generaciones."
              </p>
              <p className="text-sm text-gray-600 mt-2 font-medium">- Dirección General SAIDA S.A. E.S.P.</p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Impacto en la Comunidad</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Esta certificación no solo beneficia a nuestra organización, sino que también tiene un impacto positivo directo en las comunidades que servimos. Al mantener los más altos estándares ambientales, contribuimos a la preservación de los recursos naturales de la región y al bienestar de las futuras generaciones.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Próximos Pasos</h3>
            <p className="text-gray-700 leading-relaxed">
              Con la certificación ISO 14001 en nuestro haber, continuaremos fortaleciendo nuestro sistema de gestión ambiental. Nuestros próximos objetivos incluyen la implementación de nuevas tecnologías verdes, la expansión de nuestros programas de educación ambiental y la búsqueda de certificaciones adicionales que refuercen nuestro liderazgo en sostenibilidad.
            </p>
          </div>
        </article>

        {/* Related News */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Noticias Relacionadas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/news/pyrolysis-technology" className="group">
              <div className="bg-gray-50 rounded-xl p-4 group-hover:bg-gray-100 transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Nueva Tecnología de Pirólisis</h4>
                <p className="text-gray-600 text-sm">Implementamos tecnología de última generación...</p>
              </div>
            </Link>
            <Link to="/news/collection-expansion" className="group">
              <div className="bg-gray-50 rounded-xl p-4 group-hover:bg-gray-100 transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Expansión de Rutas de Recolección</h4>
                <p className="text-gray-600 text-sm">Ampliamos nuestro servicio a nuevas zonas rurales...</p>
              </div>
            </Link>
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

export default IsoCertification;