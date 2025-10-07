import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <img src="https://i.postimg.cc/SQnrrFn7/0547.png" alt="SAIDA S.A. E.S.P." className="h-12" />
              <span className="text-xl font-bold text-white">SAIDA S.A. E.S.P.</span>
            </div>
            <p className="text-gray-300 text-lg mb-6">
              Liderando el camino en soluciones sostenibles de gestión de residuos para un futuro más limpio y verde.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-300 mt-1" />
                <p className="text-gray-300">Km 7.5 vía Puerto Rico - San Vicente del Caguan</p>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-gray-300 mt-1" />
                <a 
                  href="tel:3122805433" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  3122805433
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-gray-300 mt-1" />
                <a 
                  href="mailto:saidacaqueta@yahoo.com" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  saidacaqueta@yahoo.com
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-4">
              <li><Link to="/#about" className="text-gray-300 hover:text-white text-lg transition-colors">Nosotros</Link></li>
              <li><Link to="/#utilities" className="text-gray-300 hover:text-white text-lg transition-colors">Servicios</Link></li>
              <li><Link to="/#solutions" className="text-gray-300 hover:text-white text-lg transition-colors">Soluciones</Link></li>
              <li><Link to="/request-quote" className="text-gray-300 hover:text-white text-lg transition-colors">Cotización</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link to="/privacy-policy" className="text-gray-300 hover:text-white text-lg transition-colors">Política de Privacidad</Link></li>
              <li><Link to="/terms-of-service" className="text-gray-300 hover:text-white text-lg transition-colors">Términos de Servicio</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Síguenos</h4>
            <div className="flex space-x-6">
              <a 
                href="https://www.facebook.com/share/1ExuoVVZcA/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Facebook className="w-8 h-8" />
              </a>
              <a 
                href="https://www.instagram.com/saidasoluciones?igsh=aGtmeTYzeDlmNnp1&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Instagram className="w-8 h-8" />
              </a>
            </div>
            <a 
              href="https://wa.me/3122805433"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-300">&copy; {new Date().getFullYear()} SAIDA S.A. E.S.P. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;