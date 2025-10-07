import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Home, AlertCircle, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { submitQuoteRequest } from '../lib/supabase';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const services = [
  'Gestión de Residuos Industriales',
  'Gestión de Residuos Municipales',
  'Gestión de Residuos Peligrosos',
  'Programas de Reciclaje',
  'Consultoría Ambiental',
  'Otro'
];

function RequestQuote() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    position: '',
    company_name: '',
    identification: '',
    services: [] as string[],
    description: ''
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServicesChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(option => option.value);
    setFormData(prev => ({
      ...prev,
      services: selectedOptions
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await submitQuoteRequest(formData);
      setSubmitStatus('success');
      setFormData({
        full_name: '',
        phone: '',
        email: '',
        position: '',
        company_name: '',
        identification: '',
        services: [],
        description: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Header Section */}
      <div className="relative py-16 bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1920')] opacity-10 bg-cover bg-center"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Solicitar Cotización</h1>
          <p className="text-xl text-teal-100">
            Complete el formulario a continuación para recibir una cotización detallada de nuestros servicios.
          </p>
        </div>

        {/* Return to Main Page Button */}
        <div className="absolute top-8 left-8">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-white/90 backdrop-blur-sm text-teal-900 rounded-full hover:bg-white transition-all duration-300 shadow-lg"
          >
            <Home className="w-5 h-5 mr-2" />
            <span className="font-semibold">Volver a la Página Principal</span>
          </Link>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono Celular *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-2">
                  Cargo en la Empresa
                </label>
                <input
                  type="text"
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                />
              </div>

              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la Empresa *
                </label>
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="identification" className="block text-sm font-medium text-gray-700 mb-2">
                  CC o NIT *
                </label>
                <input
                  type="text"
                  id="identification"
                  name="identification"
                  value={formData.identification}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="services" className="block text-sm font-medium text-gray-700 mb-2">
                Servicios a Cotizar *
              </label>
              <select
                id="services"
                name="services"
                multiple
                value={formData.services}
                onChange={handleServicesChange}
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                required
                size={4}
              >
                {services.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
              <p className="mt-1 text-sm text-gray-500">
                Mantenga presionada la tecla Ctrl (Windows) o Command (Mac) para seleccionar múltiples servicios
              </p>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción del Servicio a Cotizar *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                required
              ></textarea>
            </div>

            <HoverBorderGradient
              as="button"
              type="submit"
              disabled={isSubmitting}
              className={`bg-transparent w-full ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <span className="flex items-center justify-center">
                <ClipboardList className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Enviando...' : 'Solicitar Cotización'}
              </span>
            </HoverBorderGradient>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <p className="text-green-700">¡Su solicitud ha sido enviada exitosamente!</p>
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="flex items-center p-4 bg-red-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                <p className="text-red-700">Ha ocurrido un error. Por favor, intente nuevamente.</p>
              </div>
            )}
          </form>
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

export default RequestQuote;