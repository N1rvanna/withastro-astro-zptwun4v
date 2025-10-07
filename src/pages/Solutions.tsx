import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Building2, FlaskRound as Flask, Recycle, TreePine } from 'lucide-react';
import Navigation from '../components/Navigation';

const solutions = [
  {
    icon: Factory,
    title: 'Industrial Waste',
    description: 'Comprehensive industrial waste management solutions for manufacturing and processing facilities.',
    image: 'https://images.unsplash.com/photo-1542223616-9de9adb5e3e8?auto=format&fit=crop&q=80&w=1920',
    longDescription: 'Our industrial waste management solutions are tailored to meet the unique needs of manufacturing and processing facilities. We handle everything from hazardous materials to recyclable industrial byproducts, ensuring compliance with environmental regulations while maximizing efficiency.',
    path: '/industrial-waste'
  },
  {
    icon: Building2,
    title: 'Municipal Waste',
    description: 'Efficient municipal solid waste handling with advanced sorting and processing.',
    image: 'https://images.unsplash.com/photo-1616741051834-1855769e4c7b?auto=format&fit=crop&q=80&w=1920',
    longDescription: 'Our municipal waste services cover comprehensive collection, transportation, and processing of residential and commercial waste. We employ advanced sorting technologies to maximize recycling and minimize environmental impact.',
    path: '/municipal-waste'
  },
  {
    icon: Flask,
    title: 'Hazardous Waste',
    description: 'Safe disposal of hazardous materials following strict environmental guidelines.',
    image: 'https://images.unsplash.com/photo-1610555356070-d0efb6505f81?auto=format&fit=crop&q=80&w=1920',
    longDescription: 'We specialize in the safe handling and disposal of hazardous materials, following strict environmental guidelines and regulations. Our certified team ensures proper containment, transportation, and disposal of dangerous substances.',
    path: '/hazardous-waste'
  },
  {
    icon: Recycle,
    title: 'Recycling Programs',
    description: 'Innovative recycling and material recovery solutions for sustainable waste management.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1920',
    longDescription: 'Our recycling programs transform waste into valuable resources. We implement cutting-edge sorting and processing technologies to maximize material recovery and support a circular economy.',
    path: '/recycling-programs'
  },
  {
    icon: TreePine,
    title: 'Environmental Consulting',
    description: 'Expert environmental management advice and sustainability planning.',
    image: 'https://images.unsplash.com/photo-1464938769256-154096388f08?auto=format&fit=crop&q=80&w=1920',
    longDescription: 'Our environmental consulting services help organizations develop and implement sustainable waste management strategies. We provide expert guidance on regulatory compliance, sustainability planning, and environmental impact assessment.',
    path: '/environmental-consulting'
  }
];

function Solutions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation forceScrolled={true} />
      {/* Hero Section */}
      <div className="relative py-24 bg-gradient-to-br from-teal-900 to-blue-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1920')] opacity-10 bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Comprehensive Waste Management Solutions
          </h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            Discover how SAIDA S.A. E.S.P. ensures efficient and responsible waste management through our specialized services.
          </p>
        </div>
      </div>

      {/* Solutions Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-64">
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 flex items-center">
                  <solution.icon className="w-12 h-12 text-teal-300 mr-4" />
                  <h3 className="text-2xl font-bold text-white">{solution.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-lg mb-6">{solution.longDescription}</p>
                <Link
                  to={solution.path}
                  className="w-full bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 transition-colors text-lg font-semibold flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Back to Home */}
      <div className="text-center pb-20">
        <Link
          to="/"
          className="inline-flex items-center text-teal-600 hover:text-teal-700 text-lg font-semibold"
        >
          <span>← Back to Home</span>
        </Link>
      </div>
    </div>
  );
}

export default Solutions;