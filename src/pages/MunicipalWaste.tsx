import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Recycle, 
  Leaf, 
  Award, 
  Home, 
  Calendar, 
  Download, 
  MapPin, 
  FileText,
  Truck,
  Brush,
  FileEdit,
  DollarSign,
  UserPlus,
  Building,
  MessageSquare,
  Clock
} from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const features = [
  {
    icon: Building2,
    title: 'Instalaciones de Tratamiento Avanzadas',
    description: 'Operaciones de relleno sanitario de última generación con tecnología moderna de procesamiento de residuos.'
  },
  {
    icon: Recycle,
    title: 'Economía Circular',
    description: 'Implementación pionera de prácticas de economía circular en el departamento.'
  },
  {
    icon: Leaf,
    title: 'Impacto Ambiental',
    description: 'Minimizando la huella ambiental a través de prácticas responsables de gestión de residuos.'
  },
  {
    icon: Award,
    title: '14+ Años de Experiencia',
    description: 'Trayectoria comprobada de excelencia en la gestión de residuos municipales.'
  }
];

const utilities = [
  { 
    icon: Truck, 
    title: 'Rutas de Recolección', 
    description: 'Ver nuestro horario y rutas de recolección de residuos',
    path: '/collection-routes'
  },
  { 
    icon: Brush, 
    title: 'Rutas de Barrido', 
    description: 'Consultar horarios de limpieza y mantenimiento de calles',
    comingSoon: true
  },
  { 
    icon: FileEdit, 
    title: 'Escribir una Solicitud PQR', 
    description: 'Enviar peticiones, quejas o reclamos',
    path: '/write-request'
  },
  { 
    icon: DollarSign, 
    title: 'Consultar Tarifas', 
    description: 'Ver nuestras tarifas y precios actuales',
    downloadLabel: 'Junio 2025',
    downloadPath: '/assets/Metodologia-Tarifaria-SAIDA-Junio2025-Publicacion2.pdf'
  },
  { 
    icon: UserPlus, 
    title: 'Únete a Nuestro Equipo', 
    description: 'Explora oportunidades laborales con nosotros', 
    path: '/join-our-team' 
  },
  { 
    icon: Building, 
    title: 'Puntos de Limpieza Urbana', 
    description: 'Encuentra ubicaciones designadas de limpieza urbana',
    comingSoon: true
  },
];

function MunicipalWaste() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDownloadCCU = () => {
    const pdfUrl = '/assets/CCU-SAIDA.pdf';
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'CCU-SAIDA.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadRates = () => {
    const pdfUrl = '/assets/Metodologia-Tarifaria-SAIDA-Junio2025-Publicacion2.pdf';
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Metodologia-Tarifaria-SAIDA-Junio2025-Publicacion2.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://i.postimg.cc/cHQqqvPD/IMG-0563.png"
            alt="Gestión de Residuos Municipales"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Gestión de Residuos Municipales</h1>
            <p className="text-xl md:text-2xl text-teal-100 max-w-3xl">
              Soluciones avanzadas para la gestión sostenible de residuos urbanos, sirviendo a San Vicente del Caguán y más allá.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Description */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestro Compromiso con la Excelencia</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                En SADA S.A. E.S.P., llevamos más de 14 años comprometidos con la gestión responsable de residuos, asegurando su disposición final bajo los más altos estándares ambientales. Actualmente operamos el relleno sanitario en el municipio de San Vicente del Caguán, donde implementamos procesos avanzados para minimizar el impacto ambiental y contribuir al bienestar de la comunidad.
              </p>
              <p>
                Nos enorgullece ser pioneros en la implementación de políticas de economía circular en el departamento, promoviendo el aprovechamiento de residuos y fomentando prácticas sostenibles que transforman los desechos en nuevas oportunidades. En SADA S.A. E.S.P., trabajamos cada día para ofrecer soluciones innovadoras y responsables en la gestión integral de residuos, porque creemos en un futuro más limpio y sostenible para todos.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 transform hover:-translate-y-1 transition-all duration-300"
              >
                <feature.icon className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Household Solid Waste Section */}
        <section id="utilities" className="relative py-24 bg-gradient-to-br from-teal-900 to-blue-900 mt-16 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1920')] opacity-10 bg-cover bg-center"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-6">Servicio Publico de Aseo</h2>
              <p className="text-xl text-gray-200 max-w-4xl mx-auto">
                En nuestro sitio web, encontrará información clave sobre el servicio de aseo público, incluyendo detalles sobre rutas de recolección, barrido y puntos asignados para la nueva actividad de limpieza urbana, que incluye poda, corte de césped, lavado de espacios públicos y recolección de residuos. Además, puede enviar solicitudes, quejas y reclamos, así como enviar su hoja de vida si desea unirse a nuestro equipo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {utilities.map((utility, index) => (
                <div
                  key={index}
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-8 transition-all duration-300 text-left w-full relative"
                >
                  <div className="flex items-center mb-6">
                    <utility.icon className="w-12 h-12 text-teal-300 group-hover:text-teal-200 transition-colors" />
                    <h3 className="text-2xl font-semibold text-white ml-4">{utility.title}</h3>
                  </div>
                  <p className="text-gray-300 text-lg mb-6">{utility.description}</p>
                  
                  {/* Coming Soon Button */}
                  {utility.comingSoon ? (
                    <div className="flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
                        <span className="flex items-center text-white font-medium">
                          <Clock className="w-4 h-4 mr-2" />
                          Próximamente
                        </span>
                      </div>
                    </div>
                  ) : utility.path ? (
                    <HoverBorderGradient
                      as={Link}
                      to={utility.path}
                      className="bg-transparent"
                    >
                      <span>Conocer más →</span>
                    </HoverBorderGradient>
                  ) : utility.downloadPath ? (
                    <HoverBorderGradient
                      onClick={handleDownloadRates}
                      className="bg-transparent"
                    >
                      <span className="flex items-center">
                        <Download className="w-4 h-4 mr-2" />
                        {utility.downloadLabel}
                      </span>
                    </HoverBorderGradient>
                  ) : null}
                  
                  <div className="absolute inset-0 rounded-xl bg-white/5 group-hover:scale-105 transition-transform duration-300 -z-10"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CCU Section */}
        <section id="ccu" className="relative py-24 bg-gradient-to-br from-teal-900 to-blue-900 mt-16 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1920')] opacity-10 bg-cover bg-center"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Contrato de Condiciones Uniformes (CCU)
              </h2>
              <p className="text-2xl text-teal-200 mb-6">Nuestros Clientes son Primero</p>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-12">
                Podrá consultar los derechos y deberes de los usuarios y del prestador del servicio de recolección de residuos sólidos domiciliarios no aprovechables en el Área de Prestación del Servicio de San Vicente del Caguán, Caquetá.
              </p>
              <HoverBorderGradient
                onClick={handleDownloadCCU}
                className="bg-transparent"
              >
                <span className="flex items-center">
                  <FileText className="w-6 h-6 mr-2" />
                  Ver Documento CCU
                </span>
              </HoverBorderGradient>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300">
                <h3 className="text-2xl font-semibold text-white mb-4">Derechos del Usuario</h3>
                <p className="text-gray-200">Conozca sus derechos como usuario del servicio y cómo garantizamos un trato justo para todos los clientes.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300">
                <h3 className="text-2xl font-semibold text-white mb-4">Estándares de Servicio</h3>
                <p className="text-gray-200">Comprenda nuestro compromiso con el servicio de calidad y los estándares que mantenemos en la recolección de residuos.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300">
                <h3 className="text-2xl font-semibold text-white mb-4">Responsabilidades</h3>
                <p className="text-gray-200">Revise las responsabilidades tanto de los prestadores de servicios como de los usuarios para una óptima gestión de residuos.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-br from-teal-900 to-blue-900 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-6">¿Listo para Hacer la Diferencia?</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Únase a nuestra misión de crear un futuro sostenible a través de la gestión responsable de residuos.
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
          className="inline-flex items-center text-teal-600 hover:text-teal-700 text-lg font-semibold"
        >
          ← Volver al Inicio
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default MunicipalWaste;