import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Calendar, Download, MapPin } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

function CollectionRoutes() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/dist/assets/collection-routes.pdf';
    link.download = 'rutas-de-recoleccion.pdf';
    link.target = '_blank';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Header Section */}
      <div className="relative pt-32 bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://i.postimg.cc/26Whvm50/BLU.png"
            alt="Rutas de Recolección"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>

        {/* Previous Page Button */}
        <div className="absolute top-24 left-8">
          <HoverBorderGradient
            as={Link}
            to="/municipal-waste"
            className="bg-transparent"
          >
            <span>Página anterior</span>
          </HoverBorderGradient>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 text-center py-16">
          <h1 className="text-4xl font-bold text-white mb-4">Rutas de Recolección</h1>
          <div className="flex items-center justify-center space-x-2 text-teal-100">
            <Calendar className="w-6 h-6" />
            <p className="text-xl">Horario de Recolección y Transporte</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Introduction Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-start justify-between gap-8">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Información de Rutas</h2>
                <p className="text-lg text-gray-600 mb-6">
                  La siguiente ruta de recolección y transporte está a cargo de SAIDA S.A. E.S.P. y cubre las zonas rurales de San Juan de Lozada, Los Pozos y Campohermoso.
                </p>
                <p className="text-lg text-gray-600">
                  Aquí podrá consultar el horario del recorrido que realizan los camiones compactadores desde su punto de inicio hasta la finalización de la ruta.
                </p>
              </div>
              <div className="flex-shrink-0">
                <HoverBorderGradient
                  onClick={handleDownload}
                  className="bg-transparent"
                >
                  <span className="flex items-center">
                    <Download className="w-5 h-5 mr-2" />
                    Descargar PDF
                  </span>
                </HoverBorderGradient>
              </div>
            </div>
          </div>
        </div>

        {/* Truck Image Section */}
        <div className="mb-16">
          <div className="relative h-[500px] rounded-2xl overflow-hidden">
            <img
              src="https://i.postimg.cc/Fzrrst5X/IMG-0568.png"
              alt="Flota de Vehículos"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-2xl font-bold mb-2">Flota de Vehículos</h2>
              <p className="text-lg">Camiones compactadores modernos para un servicio eficiente</p>
            </div>
          </div>
        </div>

        {/* Routes Section */}
        <div className="text-center space-y-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Ruta de Recolección</h2>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">San Juan de Lozada, Campohermoso y Los Pozos</h3>
            <a 
              href="https://www.google.com/maps/@15,-2.970703,17350720m/data=!3m1!1e3?hl=es&entry=ttu&g_ep=EgoyMDI1MDQwNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-64 h-64 mx-auto overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <img 
                src="https://images.unsplash.com/photo-1594935975218-a3596da034a3?q=80&w=3498&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Ruta Zonas Rurales"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform"
              />
            </a>
          </div>

          {/* Route Details */}
          <div className="max-w-md mx-auto mt-12">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Zonas Rurales</h3>
                  <p className="text-gray-600">
                    Servicio a las localidades de San Juan de Lozada, Campohermoso y Los Pozos, siguiendo un cronograma establecido.
                  </p>
                </div>
              </div>
            </div>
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

export default CollectionRoutes;