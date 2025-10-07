import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileEdit, Home, AlertCircle, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { submitPQRRequest } from '../lib/supabase';
import type { Database } from '../lib/database.types';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const requestTypes: Database['public']['Enums']['request_type'][] = [
  'petition',
  'complaint',
  'claim',
  'discount_vacant',
  'stratum_change',
  'service_connection',
  'other'
];

const requestTypeLabels: Record<string, string> = {
  petition: 'Petición',
  complaint: 'Queja',
  claim: 'Reclamo',
  discount_vacant: 'Descuento por Predio Desocupado',
  stratum_change: 'Cambio de estrato',
  service_connection: 'Conexión de Servicio',
  other: 'Otro'
};

function WriteRequest() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    request_type: '',
    full_name: '',
    email: '',
    phone: '',
    id_number: '',
    subscription_code: '',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      console.log('Submitting PQR with data:', formData);
      await submitPQRRequest(formData);
      setSubmitStatus('success');
      setFormData({
        request_type: '',
        full_name: '',
        email: '',
        phone: '',
        id_number: '',
        subscription_code: '',
        description: ''
      });
    } catch (error) {
      console.error('Error submitting PQR form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      <div className="relative h-[400px] bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1920"
            alt="Redacta un PQR"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="absolute top-24 left-8">
          <HoverBorderGradient
            as={Link}
            to="/municipal-waste"
            className="bg-transparent"
          >
            <span>Página anterior</span>
          </HoverBorderGradient>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl font-bold text-white mb-4">Redacta un PQR</h1>
            <p className="text-xl text-teal-100 max-w-2xl mx-auto">
              Envía tu petición, queja o reclamo. Estamos aquí para ayudarte con cualquier asunto relacionado con nuestros servicios.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="request_type" className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Solicitud *
              </label>
              <select
                id="request_type"
                name="request_type"
                value={formData.request_type}
                onChange={handleInputChange}
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                required
              >
                <option value="">Selecciona un tipo de solicitud</option>
                {requestTypes.map(type => (
                  <option key={type} value={type}>{requestTypeLabels[type]}</option>
                ))}
              </select>
            </div>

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
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono *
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
                <label htmlFor="id_number" className="block text-sm font-medium text-gray-700 mb-2">
                  Número de Cédula *
                </label>
                <input
                  type="text"
                  id="id_number"
                  name="id_number"
                  value={formData.id_number}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="subscription_code" className="block text-sm font-medium text-gray-700 mb-2">
                Código de Suscripción
              </label>
              <input
                type="text"
                id="subscription_code"
                name="subscription_code"
                value={formData.subscription_code}
                onChange={handleInputChange}
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
              />
              <p className="mt-1 text-sm text-gray-500">Ingresa si eres un suscriptor existente</p>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción *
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

            <div className="text-sm text-gray-600">
              Al enviar este formulario, aceptas nuestros{' '}
              <Link to="/terms-of-service" className="text-teal-600 hover:text-teal-500">
                Términos y Condiciones
              </Link>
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
                <FileEdit className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
              </span>
            </HoverBorderGradient>

            {submitStatus === 'success' && (
              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <p className="text-green-700">¡Tu solicitud ha sido enviada exitosamente!</p>
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="flex items-center p-4 bg-red-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                <p className="text-red-700">Ha ocurrido un error. Por favor, intenta nuevamente.</p>
              </div>
            )}
          </form>
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Glosario</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Petición:</h3>
              <p className="text-gray-600">
                Solicitud respetuosa dirigida a la autoridad para obtener el reconocimiento de un derecho o para solicitar una gracia o favor.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Queja:</h3>
              <p className="text-gray-600">
                Manifestación de protesta, censura, descontento o inconformidad que formula una persona en relación con una conducta que considera irregular de uno o varios servidores públicos en desarrollo de sus funciones.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Reclamo:</h3>
              <p className="text-gray-600">
                Manifestación de inconformidad relativa a la prestación indebida de un servicio, a la actuación irregular de un funcionario o empleado, o a la no atención de una petición.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Solicitud de Servicio:</h3>
              <p className="text-gray-600">
                Manifestación formal para solicitar servicios como descuentos por predio desocupado, cambios de estrato, conexiones de servicio u otros asuntos relacionados con nuestros servicios.
              </p>
            </div>
          </div>
        </div>
      </div>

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

export default WriteRequest;