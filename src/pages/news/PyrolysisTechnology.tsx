import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Clock, ArrowLeft, Flame, Recycle, Leaf } from 'lucide-react';
import Footer from '../../components/Footer';
import Navigation from '../../components/Navigation';
import { HoverBorderGradient } from '../../components/HoverBorderGradient';

function PyrolysisTechnology() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      
      {/* Hero Section */}
      <div className="relative pt-32 bg-gradient-to-br from-orange-900 to-red-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Nueva Tecnología de Pirólisis"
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
            <span className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              Tecnología
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Nueva Tecnología de Pirólisis Implementada
          </h1>
          <div className="flex items-center justify-center text-orange-100 text-lg">
            <Clock className="w-5 h-5 mr-2" />
            15 de diciembre, 2024
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Innovación en Gestión de Residuos</h2>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              En un paso significativo hacia la innovación en gestión de residuos, SAIDA S.A. E.S.P. ha implementado tecnología de pirólisis en sus instalaciones principales. Esta tecnología revolucionaria representa un avance crucial en nuestro compromiso con la sostenibilidad ambiental y la economía circular.
            </p>

            {/* First Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1654455102902-f8404da2c52a?q=80&w=2013&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Instalaciones de pirólisis modernas"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
                Termodestruccion de los residuos y posterior gasificacion
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="bg-orange-50 rounded-xl p-6 text-center">
                <Flame className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Proceso Térmico</h3>
                <p className="text-gray-600">Descomposición a altas temperaturas sin oxígeno</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <Recycle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Productos Útiles</h3>
                <p className="text-gray-600">Aceite pirolítico y gas combustible</p>
              </div>
              <div className="bg-teal-50 rounded-xl p-6 text-center">
                <Leaf className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Impacto Ambiental</h3>
                <p className="text-gray-600">Reducción significativa de residuos</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">¿Qué es la Pirólisis?</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              La pirólisis es un proceso térmico avanzado que permite la descomposición de residuos orgánicos e industriales a altas temperaturas en ausencia de oxígeno. Este proceso innovador transforma los desechos en productos valiosos como aceite pirolítico y gas combustible, que pueden ser utilizados como fuentes de energía alternativa.
            </p>

            {/* Second Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1627436712678-960862eac951?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Proceso de pirólisis en acción"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
                Proceso de pirólisis transformando residuos en energía útil
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Beneficios de la Nueva Tecnología</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Reducción del 90% en el volumen de residuos procesados</li>
              <li>Generación de combustibles alternativos para uso industrial</li>
              <li>Eliminación segura de contaminantes y patógenos</li>
              <li>Contribución a la economía circular mediante la valorización de residuos</li>
              <li>Reducción significativa de emisiones de gases de efecto invernadero</li>
            </ul>

            {/* Third Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Juntos contribuimos por un medio ambiente mas sano"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
                Equipo técnico especializado monitoreando los procesos de pirólisis
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Impacto en la Región</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              La implementación de esta tecnología posiciona a SAIDA S.A. E.S.P. como líder en innovación ambiental en el departamento del Caquetá. Esta inversión no solo mejora nuestra capacidad de procesamiento, sino que también genera oportunidades de empleo especializado y contribuye al desarrollo sostenible de la región.
            </p>

            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-6 my-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Compromiso con el Futuro</h4>
              <p className="text-gray-700">
                "Esta nueva tecnología representa nuestro compromiso con la innovación y la sostenibilidad. Estamos transformando la manera en que gestionamos los residuos, convirtiendo desafíos ambientales en oportunidades de desarrollo sostenible."
              </p>
              <p className="text-sm text-gray-600 mt-2 font-medium">- Dirección General SAIDA S.A. E.S.P.</p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Próximos Pasos</h3>
            <p className="text-gray-700 leading-relaxed">
              En los próximos meses, continuaremos optimizando el proceso y expandiendo la capacidad de tratamiento. También estamos desarrollando alianzas estratégicas con universidades e instituciones de investigación para seguir innovando en tecnologías de gestión de residuos.
            </p>
          </div>
        </article>

        {/* Related News */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Noticias Relacionadas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/news/collection-expansion" className="group">
              <div className="bg-gray-50 rounded-xl p-4 group-hover:bg-gray-100 transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Expansión de Rutas de Recolección</h4>
                <p className="text-gray-600 text-sm">Ampliamos nuestro servicio a nuevas zonas rurales...</p>
              </div>
            </Link>
            <Link to="/news/iso-certification" className="group">
              <div className="bg-gray-50 rounded-xl p-4 group-hover:bg-gray-100 transition-colors">
                <h4 className="font-semibold text-gray-900 mb-2">Certificación ISO 14001</h4>
                <p className="text-gray-600 text-sm">Obtuvimos la certificación por nuestro compromiso ambiental...</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Back to Home */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <Link
          to="/"
          className="inline-flex items-center text-orange-600 hover:text-orange-700 text-lg font-semibold"
        >
          <Home className="w-5 h-5 mr-2" />
          Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default PyrolysisTechnology;