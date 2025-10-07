import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Clock, ArrowRight, Calendar } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const allNews = [
  {
    id: 1,
    title: 'Nueva Tecnología de Pirólisis Implementada',
    excerpt: 'SAIDA S.A. E.S.P. ha implementado tecnología de pirólisis de última generación para el tratamiento más eficiente de residuos industriales.',
    content: 'En un paso significativo hacia la innovación en gestión de residuos, SAIDA S.A. E.S.P. ha implementado tecnología de pirólisis de última generación en sus instalaciones. Esta tecnología avanzada permite la descomposición térmica de residuos orgánicos e industriales a altas temperaturas en ausencia de oxígeno, transformando los desechos en productos útiles como aceite pirolítico y gas combustible. La implementación de esta tecnología refuerza nuestro compromiso con la economía circular y la sostenibilidad ambiental.',
    date: '2024-12-15',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Tecnología',
    featured: true,
    slug: 'pyrolysis-technology'
  },
  {
    id: 2,
    title: 'Expansión de Rutas de Recolección',
    excerpt: 'Ampliamos nuestro servicio de recolección a nuevas zonas rurales, mejorando la cobertura en San Vicente del Caguán.',
    content: 'SAIDA S.A. E.S.P. anuncia la expansión de sus rutas de recolección para incluir nuevas zonas rurales en San Vicente del Caguán. Esta ampliación del servicio beneficiará a más de 500 familias en las veredas de Los Pozos, Campohermoso y San Juan de Lozada. La expansión incluye la incorporación de nuevos vehículos compactadores y la optimización de horarios para garantizar un servicio eficiente y puntual.',
    date: '2024-12-10',
    image: 'https://images.unsplash.com/photo-1574974671999-24b7dfbb0d53?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Servicios',
    featured: false,
    slug: 'collection-expansion'
  },
  {
    id: 3,
    title: 'Certificación Ambiental ISO 14001',
    excerpt: 'Obtuvimos la certificación ISO 14001 por nuestro compromiso con la gestión ambiental y prácticas sostenibles.',
    content: 'SAIDA S.A. E.S.P. ha obtenido la prestigiosa certificación ISO 14001, reconociendo nuestro sistema de gestión ambiental y nuestro compromiso con las mejores prácticas ambientales. Esta certificación valida nuestros esfuerzos continuos por minimizar el impacto ambiental de nuestras operaciones y promover la sostenibilidad en todos los aspectos de nuestro negocio.',
    date: '2024-12-05',
    image: 'https://images.unsplash.com/photo-1585871746932-e133d3fedf4d?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Certificaciones',
    featured: false,
    slug: 'iso-certification'
  },
  {
    id: 4,
    title: 'Nuevo Centro de Tratamiento de Aguas Residuales',
    excerpt: 'Inauguramos una nueva planta de tratamiento con tecnología Gas Energy Mixing para mejorar la calidad del agua.',
    content: 'SAIDA S.A. E.S.P. inaugura su nuevo centro de tratamiento de aguas residuales equipado con la innovadora tecnología Gas Energy Mixing (GEM®). Esta nueva instalación permitirá tratar hasta 1,000 metros cúbicos de agua residual por día, mejorando significativamente la calidad del agua tratada y reduciendo el impacto ambiental en la región.',
    date: '2024-11-28',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Infraestructura',
    featured: false,
    slug: 'water-treatment-center'
  },
  {
    id: 5,
    title: 'Programa de Educación Ambiental en Escuelas',
    excerpt: 'Lanzamos un programa educativo para concientizar a estudiantes sobre la importancia del manejo responsable de residuos.',
    content: 'SAIDA S.A. E.S.P. lanza su programa de educación ambiental dirigido a estudiantes de primaria y secundaria en San Vicente del Caguán. El programa incluye talleres interactivos, visitas guiadas a nuestras instalaciones y material educativo sobre separación de residuos, reciclaje y cuidado del medio ambiente.',
    date: '2024-11-20',
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Educación',
    featured: false,
    slug: 'environmental-education'
  },
  {
    id: 6,
    title: 'Alianza Estratégica con Universidades',
    excerpt: 'Establecemos alianzas con universidades locales para investigación en tecnologías de tratamiento de residuos.',
    content: 'SAIDA S.A. E.S.P. firma convenios de cooperación con la Universidad de la Amazonia y otras instituciones académicas para desarrollar proyectos de investigación en tecnologías avanzadas de tratamiento de residuos. Estas alianzas fortalecerán la innovación y el desarrollo de soluciones más eficientes y sostenibles.',
    date: '2024-11-15',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Alianzas',
    featured: false,
    slug: 'university-partnerships'
  }
];

function News() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const featuredNews = allNews.filter(news => news.featured);
  const regularNews = allNews.filter(news => !news.featured);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      
      {/* Hero Section */}
      <div className="relative pt-32 bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Noticias SAIDA"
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

        <div className="relative max-w-4xl mx-auto px-4 text-center py-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Noticias y Actualizaciones</h1>
          <p className="text-xl text-teal-100">
            Mantente informado sobre las últimas novedades, innovaciones y logros de SAIDA S.A. E.S.P.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Featured News */}
        {featuredNews.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Noticia Destacada</h2>
            {featuredNews.map((news) => (
              <article
                key={news.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {news.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      <Clock className="w-4 h-4 mr-2" />
                      {formatDate(news.date)}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {news.excerpt}
                    </p>
                    <Link
                      to={`/news/${news.slug}`}
                      className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium transition-colors"
                    >
                      Leer artículo completo
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* All News Grid */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Todas las Noticias</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularNews.map((news) => (
              <article
                key={news.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-48">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {news.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <Clock className="w-4 h-4 mr-2" />
                    {formatDate(news.date)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {news.excerpt}
                  </p>
                  <Link
                    to={`/news/${news.slug}`}
                    className="inline-flex items-center text-teal-600 hover:text-teal-700 font-medium transition-colors"
                  >
                    Leer más
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="mt-16">
          <div className="bg-gradient-to-br from-teal-900 to-blue-900 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Mantente Informado</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Suscríbete a nuestro boletín para recibir las últimas noticias y actualizaciones directamente en tu correo.
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-teal-300"
              />
              <HoverBorderGradient
                as="button"
                className="bg-transparent"
              >
                <span>Suscribirse</span>
              </HoverBorderGradient>
            </div>
          </div>
        </section>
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

export default News;