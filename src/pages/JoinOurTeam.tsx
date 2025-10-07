import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Home, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';
import { submitJobApplication, uploadResume } from '../lib/supabase';
import { HoverBorderGradient } from '../components/HoverBorderGradient';

const positions = [
  'broom',
  'affiliate',
  'administrative_coordinator',
  'operational_coordinator',
  'driver',
  'general_administrator'
];

const positionLabels: Record<string, string> = {
  broom: 'Escobita',
  affiliate: 'Afiliado',
  administrative_coordinator: 'Coordinador Administrativo y Comercial',
  operational_coordinator: 'Coordinador Operativo',
  driver: 'Conductor',
  general_administrator: 'Administrador General'
};

const educationLevels = [
  'primary',
  'secondary',
  'technical',
  'professional',
  'postgraduate',
  'other'
];

const educationLabels: Record<string, string> = {
  primary: 'Educación Primaria',
  secondary: 'Educación Secundaria',
  technical: 'Grado Técnico',
  professional: 'Grado Profesional',
  postgraduate: 'Postgrado',
  other: 'Otro'
};

function JoinOurTeam() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    full_name: '',
    date_of_birth: '',
    position: '',
    phone: '',
    email: '',
    education_level: '',
    resume_url: '',
    acceptTerms: false
  });

  const [file, setFile] = useState<File | null>(null);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === 'application/pdf') {
        if (selectedFile.size <= 5 * 1024 * 1024) { // 5MB limit
          setFile(selectedFile);
        } else {
          alert('El archivo debe ser menor a 5MB');
        }
      } else {
        alert('Por favor, sube un archivo PDF');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert('Por favor, sube tu hoja de vida');
      return;
    }

    if (!formData.acceptTerms) {
      alert('Debes aceptar los términos y condiciones');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const resumeUrl = await uploadResume(file);
      
      // Exclude acceptTerms from the data sent to Supabase
      const { acceptTerms, ...submissionData } = formData;
      
      await submitJobApplication({
        ...submissionData,
        resume_url: resumeUrl
      });

      setSubmitStatus('success');
      setFormData({
        full_name: '',
        date_of_birth: '',
        position: '',
        phone: '',
        email: '',
        education_level: '',
        resume_url: '',
        acceptTerms: false
      });
      setFile(null);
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
      <div className="relative pt-32 bg-gradient-to-br from-teal-900 to-blue-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1920"
            alt="Join Our Team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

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
          <h1 className="text-4xl font-bold text-white mb-4">Únete a Nuestro Equipo</h1>
          <p className="text-xl text-teal-100">
            Sé parte de una empresa líder en gestión ambiental y contribuye a un futuro más sostenible.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="prose prose-lg text-gray-600 mb-8">
            <p>
              Si deseas expresar tu interés en trabajar en SAIDA S.A. E.S.P., por favor completa el siguiente formulario.
              Si es posible, adjunta tu hoja de vida en el cuadro "Subir archivo".
            </p>
            <p>
              Recuerda que completar el formulario no es garantía de contratación.
              Al enviar tu información, aceptas que SAIDA S.A. E.S.P. pueda utilizarla en cualquier proceso interno de selección de personal.
            </p>
          </div>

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
                <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Nacimiento *
                </label>
                <input
                  type="date"
                  id="date_of_birth"
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-2">
                  Cargo de Interés *
                </label>
                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                >
                  <option value="">Selecciona un cargo</option>
                  {positions.map(position => (
                    <option key={position} value={position}>{positionLabels[position]}</option>
                  ))}
                </select>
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
                <label htmlFor="education_level" className="block text-sm font-medium text-gray-700 mb-2">
                  Nivel Educativo *
                </label>
                <select
                  id="education_level"
                  name="education_level"
                  value={formData.education_level}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500"
                  required
                >
                  <option value="">Selecciona un nivel educativo</option>
                  {educationLevels.map(level => (
                    <option key={level} value={level}>{educationLabels[level]}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hoja de Vida (PDF) *
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-teal-600 hover:text-teal-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-teal-500"
                    >
                      <span>Subir un archivo</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        accept=".pdf"
                        onChange={handleFileChange}
                        required
                      />
                    </label>
                    <p className="pl-1">o arrastra y suelta</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF hasta 5MB</p>
                </div>
              </div>
              {file && (
                <p className="mt-2 text-sm text-gray-600">
                  Archivo seleccionado: {file.name}
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="acceptTerms"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleInputChange}
                className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                required
              />
              <label htmlFor="acceptTerms" className="ml-2 block text-sm text-gray-900">
                Acepto los{' '}
                <Link to="/terms-of-service" className="text-teal-600 hover:text-teal-500">
                  Términos y Condiciones
                </Link>{' '}
                y la{' '}
                <Link to="/privacy-policy" className="text-teal-600 hover:text-teal-500">
                  Política de Privacidad
                </Link>
              </label>
            </div>

            {/* Submit Button */}
            <HoverBorderGradient
              as="button"
              type="submit"
              disabled={isSubmitting}
              className={`bg-transparent w-full ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <span className="flex items-center justify-center">
                <UserPlus className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
              </span>
            </HoverBorderGradient>

            {/* Status Messages */}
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

export default JoinOurTeam;