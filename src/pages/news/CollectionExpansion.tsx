import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Clock, ArrowLeft, Truck, MapPin, Users } from 'lucide-react';
import Footer from '../../components/Footer';
import Navigation from '../../components/Navigation';
import { HoverBorderGradient } from '../../components/HoverBorderGradient';

function CollectionExpansion() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      
      {/* Hero Section */}
      <div className="relative pt-32 bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1668534576765-d9fa656e26c2?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Expansión de Rutas de Recolección"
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
            <span className="bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              Servicios
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Expansión de Rutas de Recolección
          </h1>
          <div className="flex items-center justify-center text-teal-100 text-lg">
            <Clock className="w-5 h-5 mr-2" />
            10 de diciembre, 2024
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Ampliando Nuestro Alcance de Servicio</h2>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              SAIDA S.A. E.S.P. anuncia con orgullo la expansión significativa de sus rutas de recolección para incluir nuevas zonas rurales en San Vicente del Caguán. Esta ampliación del servicio representa un hito importante en nuestro compromiso de brindar servicios de calidad a todas las comunidades de la región.
            </p>

            {/* First Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1668534576765-d9fa656e26c2?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Nuevos vehículos de recolección"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
                En SAIDA, llegamos a donde otros no llegan
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="bg-teal-50 rounded-xl p-6 text-center">
                <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">1.000+ Familias</h3>
                <p className="text-gray-600">Beneficiadas con el nuevo servicio</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">3 nuevos centros poblados</h3>
                <p className="text-gray-600">Los Pozos, Campohermoso y San Juan de Lozada</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <Truck className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Nueva Flota</h3>
                <p className="text-gray-600">Vehículos compactadores adicionales</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Zonas Beneficiadas</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              La expansión incluye las veredas de Los Pozos, Campohermoso y San Juan de Lozada, zonas que anteriormente tenían acceso limitado a servicios de recolección de residuos. Esta ampliación beneficiará directamente a más de 500 familias que ahora contarán con un servicio regular, eficiente y confiable.
            </p>

            {/* Second Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1742396969797-cd7cdedd039b?q=80&w=3174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Comunidades rurales beneficiadas"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
                por un ambiente mas sano 
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Nuevas Inversiones</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Incorporación de nuevo vehículo compactador especializado</li>
              <li>Contratamos mano de obra local</li>
              <li>Optimización de horarios para garantizar puntualidad</li>
              <li>Implementación de rutas eficientes que minimizan el impacto ambiental</li>
              <li>Capacitación especializada para el personal de las nuevas rutas</li>
            </ul>

            {/* Third Image */}
            <div className="my-8">
              <img
                src="https://images.unsplash.com/photo-1602262442764-c14f8db98045?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Equipo de trabajo en las nuevas rutas"
                className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
              <p className="text-sm text-gray-600 mt-2 text-center italic">
                Gestion garantizada de los residuos
              </p>
            </div>

            <div className="bg-gradient-to-r from-teal-100 to-blue-100 rounded-xl p-6 my-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Horarios de Recolección</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-900">Los Pozos</p>
                  <p className="text-gray-600">Lunes y Martes - 6:00 AM</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Campohermoso</p>
                  <p className="text-gray-600">Viernes - 7:00 AM</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">San Juan de Lozada</p>
                  <p className="text-gray-600">Lunes y Martes - 8:30 AM</p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Impacto Social y Ambiental</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Esta expansión no solo mejora la calidad de vida de las familias rurales, sino que también contribuye significativamente a la preservación del medio ambiente en estas zonas. La recolección regular de residuos previene la contaminación de fuentes de agua, suelos y reduce los riesgos para la salud pública.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Tecnología y Eficiencia</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Los nuevos vehículos compactadores están equipados con tecnología GPS para optimizar las rutas y garantizar la puntualidad. Además, cuentan con sistemas de compactación avanzados que permiten transportar mayor cantidad de residuos de manera más eficiente, reduciendo el número de viajes necesarios.
            </p>

            <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-xl p-6 my-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Testimonio de la Comunidad</h4>
              <p className="text-gray-700">
                "Estamos muy agradecidos con SAIDA por traer este servicio a nuestra vereda. Ahora nuestros niños pueden crecer en un ambiente más limpio y saludable. Es un gran paso para el desarrollo de nuestra comunidad."
              </p>
              <p className="text-sm text-gray-600 mt-2 font-medium">- Orfa Gonzalez, Habitante San Juan de lozada</p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Próximas Expansiones</h3>
            <p className="text-gray-700 leading-relaxed">
              SAIDA S.A. E.S.P. continúa evaluando oportunidades para expandir sus servicios a otras zonas rurales del municipio. Nuestro objetivo es garantizar que todas las comunidades tengan acceso a servicios de gestión de residuos de alta calidad, contribuyendo al desarrollo sostenible de toda la región.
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

export default CollectionExpansion;