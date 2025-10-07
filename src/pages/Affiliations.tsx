import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Phone, AlertCircle, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { HoverBorderGradient } from '../components/HoverBorderGradient';
import { submitAffiliation } from '../lib/supabase';

function Affiliations() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    address: '',
    email: ''
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      await submitAffiliation({
        full_name: formData.full_name,
        phone: formData.phone,
        address: formData.address,
        email: formData.email
      });
      
      setSubmitStatus('success');
      setFormData({
        full_name: '',
        phone: '',
        address: '',
        email: ''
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
      
      {/* Main Content with Responsive Background */}
      <div className="relative pt-20 min-h-[calc(100vh-5rem)] flex flex-col">
        {/* Responsive Background Images */}
        <div className="absolute inset-0">
          {/* Mobile Background */}
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="https://images.unsplash.com/photo-1651996378349-4b76df4a2dc6?q=80&w=5340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
            {/* Tablet Background */}
            <source
              media="(max-width: 1024px)"
              srcSet="https://images.unsplash.com/photo-1651996378349-4b76df4a2dc6?q=80&w=5340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
            {/* Desktop Background */}
            <img
              src="https://images.unsplash.com/photo-1651996378349-4b76df4a2dc6?q=80&w=5340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Afiliaciones"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </picture>
          {/* Enhanced Gradient Overlay for Better Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80"></div>
        </div>

        {/* Back to Home Button */}
        <div className="absolute top-24 left-4 sm:left-8 z-20">
          <HoverBorderGradient
            as={Link}
            to="/"
            className="bg-transparent"
          >
            <span>Volver al inicio</span>
          </HoverBorderGradient>
        </div>

        {/* Content Container with Better Responsive Spacing */}
        <div className="relative z-10 flex-grow flex flex-col items-center px-4 mt-8 sm:mt-12">
          {/* Hero Text with Responsive Typography */}
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 text-white leading-tight">
              ¿Tienes problemas con la basura?
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-blue-100 mb-4 sm:mb-8">
              Nosotros nos encargamos.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-blue-50 max-w-2xl mx-auto">
              Nuestros asesores están esperando para contactarte.
            </p>
          </div>

          {/* Form with Enhanced Responsive Design */}
          <div className="w-full max-w-4xl">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-white/20">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="full_name" className="block text-sm font-medium text-white mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                      placeholder="Ingresa tu nombre completo"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                      placeholder="Número de teléfono"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-white mb-2">
                      Dirección *
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                      placeholder="Dirección completa"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                      placeholder="correo@ejemplo.com"
                      required
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <HoverBorderGradient
                    as="button"
                    type="submit"
                    disabled={isSubmitting}
                    className={`bg-transparent w-full ${
                      isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <span className="flex items-center justify-center text-base sm:text-lg">
                      <Phone className="w-5 h-5 mr-2" />
                      {isSubmitting ? 'Enviando...' : 'Agenda tu llamada'}
                    </span>
                  </HoverBorderGradient>
                </div>

                {/* Status Messages with Better Styling */}
                {submitStatus === 'success' && (
                  <div className="flex items-center p-4 bg-green-500/20 backdrop-blur-sm rounded-lg border border-green-400/30">
                    <CheckCircle className="w-5 h-5 text-green-300 mr-2 flex-shrink-0" />
                    <p className="text-green-100 font-medium">¡Tu solicitud ha sido enviada exitosamente!</p>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="flex items-center p-4 bg-red-500/20 backdrop-blur-sm rounded-lg border border-red-400/30">
                    <AlertCircle className="w-5 h-5 text-red-300 mr-2 flex-shrink-0" />
                    <p className="text-red-100 font-medium">Ha ocurrido un error. Por favor, intenta nuevamente.</p>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Bottom Spacing for Mobile */}
          <div className="h-8 sm:h-16"></div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Affiliations;