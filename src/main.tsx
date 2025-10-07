import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './lib/auth';
import PrivateRoute from './components/PrivateRoute';
import App from './App.tsx';
import Login from './pages/Login.tsx';
import SignUp from './pages/SignUp.tsx';
import WriteRequest from './pages/WriteRequest.tsx';
import MunicipalWaste from './pages/MunicipalWaste.tsx';
import IndustrialWaste from './pages/IndustrialWaste.tsx';
import HazardousWaste from './pages/HazardousWaste.tsx';
import RecyclingPrograms from './pages/RecyclingPrograms.tsx';
import RequestQuote from './pages/RequestQuote.tsx';
import JoinOurTeam from './pages/JoinOurTeam.tsx';
import CollectionRoutes from './pages/CollectionRoutes.tsx';
import EnvironmentalConsulting from './pages/EnvironmentalConsulting.tsx';
import AboutUs from './pages/AboutUs.tsx';
import WaterTreatment from './pages/WaterTreatment.tsx';
import PyrolysisTreatment from './pages/PyrolysisTreatment.tsx';
import TransportationService from './pages/TransportationService.tsx';
import SecurityCell from './pages/SecurityCell.tsx';
import EscombreraService from './pages/EscombreraService.tsx';
import BioremediationService from './pages/BioremediationService.tsx';
import Affiliations from './pages/Affiliations.tsx';
import News from './pages/News.tsx';
import PyrolysisTechnology from './pages/news/PyrolysisTechnology.tsx';
import CollectionExpansion from './pages/news/CollectionExpansion.tsx';
import IsoCertification from './pages/news/IsoCertification.tsx';
import ChatButtons from './components/ChatButtons.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/write-request" element={<WriteRequest />} />
          <Route path="/municipal-waste" element={<MunicipalWaste />} />
          <Route path="/industrial-waste" element={<IndustrialWaste />} />
          <Route path="/hazardous-waste" element={<HazardousWaste />} />
          <Route path="/recycling-programs" element={<RecyclingPrograms />} />
          <Route path="/request-quote" element={<RequestQuote />} />
          <Route path="/join-our-team" element={<JoinOurTeam />} />
          <Route path="/collection-routes" element={<CollectionRoutes />} />
          <Route path="/environmental-consulting" element={<EnvironmentalConsulting />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/watertreatment" element={<WaterTreatment />} />
          <Route path="/pyrolysistreatment" element={<PyrolysisTreatment />} />
          <Route path="/transportationservice" element={<TransportationService />} />
          <Route path="/securitycell" element={<SecurityCell />} />
          <Route path="/escombreraservice" element={<EscombreraService />} />
          <Route path="/bioremediationservice" element={<BioremediationService />} />
          <Route path="/affiliations" element={<Affiliations />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/pyrolysis-technology" element={<PyrolysisTechnology />} />
          <Route path="/news/collection-expansion" element={<CollectionExpansion />} />
          <Route path="/news/iso-certification" element={<IsoCertification />} />
        </Routes>
        <ChatButtons />
      </AuthProvider>
    </Router>
  </StrictMode>
);