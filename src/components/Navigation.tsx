import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, FileText, DollarSign, UserPlus } from 'lucide-react';
import { HoverBorderGradient } from './HoverBorderGradient';

const solutions = [
  {
    title: 'Residuos Industriales',
    path: '/industrial-waste',
    subItems: [
      { title: 'Tratamiento por Pirólisis', path: '/pyrolysistreatment' },
      { title: 'Biorremediación', path: '/bioremediationservice' },
      { title: 'Tratamiento de Aguas', path: '/watertreatment' },
      { title: 'Servicios de Transporte', path: '/transportationservice' },
      { title: 'Celda de Seguridad', path: '/securitycell' },
      { title: 'Servicio de Escombrera', path: '/escombreraservice' }
    ]
  },
  {
    title: 'Servicio Publico de Aseo',
    path: '/municipal-waste',
    subItems: [
      { title: 'Rutas de Recolección', path: '/collection-routes' },
      { title: 'Únete a Nuestro Equipo', path: '/join-our-team' },
      { title: 'Escribir PQR', path: '/write-request' },
      { 
        title: 'Contrato de Condiciones Uniformes',
        path: '/assets/CCU-SAIDA.pdf',
        isDownload: true
      },
      {
        title: 'Consultar Tarifas',
        path: '/assets/Metodologia-Tarifaria-SAIDA-Junio2025-Publicacion2.pdf',
        isDownload: true,
        icon: DollarSign
      },
      {
        title: 'Quiero afiliarme',
        path: '/affiliations',
        icon: UserPlus
      }
    ]
  },
  {
    title: 'Residuos Peligrosos',
    path: '/hazardous-waste'
  },
  {
    title: 'Aprovechamiento',
    path: '/recycling-programs'
  },
  {
    title: 'Consultoría Ambiental',
    path: '/environmental-consulting'
  }
];

interface NavigationProps {
  isScrolled?: boolean;
  forceScrolled?: boolean;
}

function Navigation({ isScrolled = false, forceScrolled = false }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false);
        setActiveSubMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSolutionsClick = () => {
    setIsSolutionsOpen(!isSolutionsOpen);
    setActiveSubMenu(null);
  };

  const handleSubMenuEnter = (title: string) => {
    setActiveSubMenu(title);
  };

  const handleSubMenuLeave = () => {
    setActiveSubMenu(null);
  };

  const handleMenuItemClick = () => {
    setIsSolutionsOpen(false);
    setActiveSubMenu(null);
    setIsMenuOpen(false);
  };

  const handleDownload = (path: string) => {
    const link = document.createElement('a');
    link.href = path;
    link.download = path.split('/').pop() || '';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleMenuItemClick();
  };

  const shouldShowScrolled = isScrolled || forceScrolled;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      shouldShowScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <img src="https://i.postimg.cc/SQnrrFn7/0547.png" alt="SAIDA S.A. E.S.P." className="h-16" />
            </Link>
            <span className={`text-2xl font-bold transition-colors duration-300 ${
              shouldShowScrolled ? 'text-gray-900' : 'text-white'
            } drop-shadow-md`}>SAIDA S.A. E.S.P.</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/about" className={`text-lg font-medium transition-colors duration-300 ${
              shouldShowScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-white/80'
            } drop-shadow-md`}>Nosotros</Link>
            
            {/* Solutions Dropdown */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={handleSolutionsClick}
                className={`flex items-center text-lg font-medium transition-colors duration-300 ${
                  shouldShowScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-white/80'
                } drop-shadow-md`}
              >
                <span>Soluciones</span>
                <ChevronDown className={`w-5 h-5 ml-1 transform transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isSolutionsOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2">
                  {solutions.map((solution) => (
                    <div
                      key={solution.title}
                      className="relative"
                      onMouseEnter={() => solution.subItems && handleSubMenuEnter(solution.title)}
                      onMouseLeave={handleSubMenuLeave}
                    >
                      <Link
                        to={solution.path}
                        className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600"
                        onClick={handleMenuItemClick}
                      >
                        {solution.title}
                        {solution.subItems && (
                          <ChevronDown className="absolute right-4 top-3 w-4 h-4 transform -rotate-90" />
                        )}
                      </Link>

                      {/* Nested Dropdown */}
                      {solution.subItems && activeSubMenu === solution.title && (
                        <div className="absolute left-full top-0 w-64 bg-white rounded-lg shadow-xl py-2">
                          {solution.subItems.map((subItem) => (
                            subItem.isDownload ? (
                              <button
                                key={subItem.path}
                                onClick={() => handleDownload(subItem.path)}
                                className="w-full text-left px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600 flex items-center"
                              >
                                {subItem.icon ? <subItem.icon className="w-4 h-4 mr-2" /> : <FileText className="w-4 h-4 mr-2" />}
                                {subItem.title}
                              </button>
                            ) : (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                className="block px-4 py-2 text-gray-800 hover:bg-blue-50 hover:text-blue-600 flex items-center"
                                onClick={handleMenuItemClick}
                              >
                                {subItem.icon && <subItem.icon className="w-4 h-4 mr-2" />}
                                {subItem.title}
                              </Link>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link 
              to="/request-quote"
              className="bg-[#324B7A] text-white px-8 py-3 rounded-full hover:bg-[#324B7A]/90 transition-colors text-lg font-medium shadow-md"
            >
              Solicitar Cotización
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`transition-colors duration-300 ${
                shouldShowScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-white/80'
              } drop-shadow-md`}
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                to="/about" 
                className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-blue-600"
                onClick={handleMenuItemClick}
              >
                Nosotros
              </Link>
              
              {/* Mobile Solutions Menu */}
              {solutions.map((solution) => (
                <div key={solution.title}>
                  <Link
                    to={solution.path}
                    className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-blue-600"
                    onClick={handleMenuItemClick}
                  >
                    {solution.title}
                  </Link>
                  {solution.subItems && (
                    <div className="pl-8">
                      {solution.subItems.map((subItem) => (
                        subItem.isDownload ? (
                          <button
                            key={subItem.path}
                            onClick={() => handleDownload(subItem.path)}
                            className="w-full text-left px-4 py-2 text-gray-600 hover:text-blue-600 flex items-center"
                          >
                            {subItem.icon ? <subItem.icon className="w-4 h-4 mr-2" /> : <FileText className="w-4 h-4 mr-2" />}
                            {subItem.title}
                          </button>
                        ) : (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className="block px-4 py-2 text-gray-600 hover:text-blue-600 flex items-center"
                            onClick={handleMenuItemClick}
                          >
                            {subItem.icon && <subItem.icon className="w-4 h-4 mr-2" />}
                            {subItem.title}
                          </Link>
                        )
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <Link 
                to="/request-quote"
                className="block px-4 py-3 text-lg font-medium text-blue-600"
                onClick={handleMenuItemClick}
              >
                Solicitar Cotización
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;