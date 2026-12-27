import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWidgets } from './components/layout/FloatingWidgets';
import { HomePage } from './pages/HomePage';
import { CareersPage } from './pages/CareersPage';
import { BlogPage } from './pages/BlogPage';
import { LegalPage } from './pages/LegalPage';
import { ThankYouPage } from './pages/ThankYouPage';

export function App() {
  const [brochureRequestedAt, setBrochureRequestedAt] = useState(0);

  const handleRequestBrochure = () => {
    setBrochureRequestedAt(Date.now());
  };

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              brochureRequestedAt={brochureRequestedAt}
              onRequestBrochure={handleRequestBrochure}
            />
          }
        />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers.html" element={<CareersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/" element={<BlogPage />} />
        <Route path="/privacy-policy" element={<LegalPage docKey="privacy" />} />
        <Route path="/privacy-policy.html" element={<LegalPage docKey="privacy" />} />
        <Route path="/terms-of-service" element={<LegalPage docKey="terms" />} />
        <Route path="/terms-of-service.html" element={<LegalPage docKey="terms" />} />
        <Route
          path="/data-processing-agreement"
          element={<LegalPage docKey="dpa" />}
        />
        <Route
          path="/data-processing-agreement.html"
          element={<LegalPage docKey="dpa" />}
        />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/thank-you.html" element={<ThankYouPage />} />
      </Routes>
      <Footer onRequestBrochure={handleRequestBrochure} />
      <FloatingWidgets />
    </BrowserRouter>
  );
}

export default App;
