import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Recycle, 
  Factory, 
  Building2, 
  FlaskRound as Flask, 
  TreePine,
  Calendar,
  Users,
  Award,
  Leaf,
  MapPin
} from 'lucide-react';
import LeafletMap from './components/LeafletMap';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import NewsCarousel from './components/NewsCarousel';
import { ImagesSliderDemo } from './components/ImagesSliderDemo';
import { HoverBorderGradient } from './components/HoverBorderGradient';

const solutions = [
  { 
    icon: Factory, 
    title: 'Residuos Industriales', 
    description: 'Soluciones integrales de gestión de residuos industriales para instalaciones de manufactura y procesamiento.',
    path: '/industrial-waste',
    image: 'https://plus.unsplash.com/premium_photo-1692299320441-f670e6c82ed8?q=80&w=5000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  { 
    icon: Building2, 
    title: 'Servicio Publico de Aseo', 
    description: 'Manejo eficiente de residuos sólidos municipales con clasificación y procesamiento avanzado.',
    path: '/municipal-waste',
    image: 'https://plus.unsplash.com/premium_photo-1663088881507-209dbbb1fbc7?q=80&w=5340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  { 
    icon: Flask, 
    title: 'Residuos Peligrosos', 
    description: 'Disposición segura de materiales peligrosos siguiendo estrictas pautas ambientales.',
    path: '/hazardous-waste',
    image: 'https://images.unsplash.com/photo-1635091238012-83fb7454e8bb?q=80&w=5187&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  { 
    icon: Recycle, 
    title: 'Aprovechamiento', 
    description: 'Soluciones innovadoras de reciclaje y recuperación de materiales para una gestión sostenible de residuos.',
    path: '/recycling-programs',
    image: 'https://images.unsplash.com/photo-1613792962823-946490e6fbd7?q=80&w=5340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  { 
    icon: TreePine, 
    title: 'Consultoría Ambiental', 
    description: 'Asesoramiento experto en gestión ambiental y planificación de sostenibilidad.',
    path: '/environmental-consulting',
    image: 'https://images.unsplash.com/photo-1622541228926-ead8a35fbdd7?q=80&w=2612&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
];

const metrics = [
  { icon: Calendar, value: '14+', label: 'Años de Experiencia' },
  { icon: Users, value: '1,000', label: 'Clientes Satisfechos' },
  { icon: Award, value: '#1', label: 'Sostenibilidad' },
  { icon: Leaf, value: '1,000', label: 'Toneladas Recicladas' },
];

const recentNews = [
  {
    id: 1,
    title: 'Nueva Tecnología de Pirólisis Implementada',
    excerpt: 'SAIDA S.A. E.S.P. ha implementado tecnología de pirólisis de última generación para el tratamiento más eficiente de residuos industriales.',
    date: '2024-12-15',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Tecnología',
    slug: 'pyrolysis-technology'
  },
  {
    id: 2,
    title: 'Expansión de Rutas de Recolección',
    excerpt: 'Ampliamos nuestro servicio de recolección a nuevas zonas rurales, mejorando la cobertura en San Vicente del Caguán.',
    date: '2024-12-10',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Servicios',
    slug: 'collection-expansion'
  },
  {
    id: 3,
    title: 'Certificación Ambiental ISO 14001',
    excerpt: 'Obtuvimos la certificación ISO 14001 por nuestro compromiso con la gestión ambiental y prácticas sostenibles.',
    date: '2024-12-05',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Certificaciones',
    slug: 'iso-certification'
  },
  {
    id: 4,
    title: 'Nuevo Centro de Tratamiento de Aguas',
    excerpt: 'Inauguramos una nueva planta de tratamiento con tecnología Gas Energy Mixing para mejorar la calidad del agua.',
    date: '2024-11-28',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Infraestructura',
    slug: 'water-treatment-center'
  },
  {
    id: 5,
    title: 'Programa de Educación Ambiental',
    excerpt: 'Lanzamos un programa educativo para concientizar a estudiantes sobre la importancia del manejo responsable de residuos.',
    date: '2024-11-20',
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Educación',
    slug: 'environmental-education'
  }
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const mapSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (mapSectionRef.current) {
      observer.observe(mapSectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={isScrolled} />

      {/* Hero Section */}
      <div className="relative h-screen">
        <ImagesSliderDemo />
      </div>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Sobre SAIDA S.A. E.S.P.</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Como empresa líder en gestión de residuos con más de 14 años de experiencia, estamos comprometidos con brindar soluciones innovadoras y sostenibles que protegen nuestro medio ambiente y sirven a nuestras comunidades. Nuestra experiencia abarca la gestión de residuos industriales, municipales y peligrosos, estableciendo estándares de excelencia y responsabilidad ambiental.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                <metric.icon className="w-16 h-16 text-teal-600 mx-auto mb-6" />
                <div className="text-5xl font-bold text-gray-900 mb-3">{metric.value}</div>
                <div className="text-gray-600 text-lg">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="relative py-24 overflow-hidden bg-[#324B7A]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1920')] opacity-5 bg-cover bg-fixed"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Nuestras Soluciones</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ofrecemos soluciones integrales y sostenibles para la gestión de residuos, adaptadas a las necesidades específicas de cada sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group relative bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
                </div>
                <div className="relative p-8 h-full flex flex-col justify-end">
                  <div className="flex items-center mb-4">
                    <solution.icon className="w-10 h-10 text-teal-300" />
                    <h3 className="text-2xl font-bold text-white ml-4">{solution.title}</h3>
                  </div>
                  <p className="text-gray-200 text-lg mb-6">{solution.description}</p>
                  <div className="mt-auto">
                    <HoverBorderGradient
                      as={Link}
                      to={solution.path}
                      className="bg-transparent"
                    >
                      <span>Conocer más →</span>
                    </HoverBorderGradient>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Carousel Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Noticias Recientes</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mantente al día con las últimas novedades, innovaciones y logros de SAIDA S.A. E.S.P.
            </p>
          </div>

          <NewsCarousel news={recentNews} />

          <div className="text-center mt-12">
            <HoverBorderGradient
              as={Link}
              to="/news"
              className="bg-transparent"
            >
              <span>Ver todas las noticias</span>
            </HoverBorderGradient>
          </div>
        </div>
      </section>

      {/* Leaflet Map Section with Jungle Background */}
      <section ref={mapSectionRef} className="relative py-20 overflow-hidden">
        {/* Jungle Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Jungle Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 via-green-800/70 to-green-900/80"></div>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">Nuestra Ubicación</h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto drop-shadow-md">
              Encuentre nuestras instalaciones en San Vicente del Caguán, donde ofrecemos servicios integrales de gestión de residuos para toda la región.
            </p>
          </div>
          <div className="relative">
            {showMap && (
              <LeafletMap 
                className="h-[500px] rounded-xl shadow-2xl mb-8 border-4 border-white/20"
                center={{ lat: 2.1133332, lng: -74.7698933 }}
                zoom={15}
                title="SAIDA S.A. E.S.P."
                description="Km 7.5 vía Puerto Rico - Caquetá, San Vicente del Caguán, Colombia"
              />
            )}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-6 max-w-lg mx-auto transform -translate-y-16 border border-white/30">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">SAIDA S.A. E.S.P.</h3>
                  <p className="text-gray-600">
                    Calle 5a - Carrera 5a - Caquetá<br />
                    San Vicente del Caguán, Colombia
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/Eu9pt3J4em74zDH76"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-green-600 hover:text-green-700 mt-3 font-medium"
                  >
                    <span className="mr-2">Cómo llegar</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default App;