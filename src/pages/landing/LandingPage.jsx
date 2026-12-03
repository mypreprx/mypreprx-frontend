import { useState } from 'react';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Features from './components/Features.jsx';
import SimulatorPreview from './components/SimulatorPreview.jsx';
import MindRx from './components/MindRx.jsx';
import Tools from './components/Tools.jsx';
import Comparison from './components/Comparison.jsx';
import Founder from './components/Founder.jsx';
import TryQuestion from './components/TryQuestion.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import FreeResources from './components/FreeResources.jsx';
import Journey from './components/Journey.jsx';
import Pricing from './components/Pricing.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import Popups from './components/Popups.jsx';
import QuestionPopup from './components/QuestionPopup.jsx';
import './landing.css';

export const LandingPage = () => {
  const [questionOpen, setQuestionOpen] = useState(false);

  return (
    <div className="preprx-landing">
      <div className="page">
        <Hero />
        <Marquee />
        <Features />
        <SimulatorPreview />
        <MindRx />
        <Tools />
        <Comparison />
        <Founder />
        <TryQuestion onNextQuestion={() => setQuestionOpen(true)} />
        <CaseStudy />
        <FreeResources />
        <Journey />
        <Pricing />
        <Faq />
        <Footer />

        {/* Floating button that opens the interactive question pop-up */}
        {!questionOpen && (
          <button className="float-question" onClick={() => setQuestionOpen(true)}>
            <span className="float-question-icon">?</span>
            Free NCLEX question
          </button>
        )}

        {questionOpen && <QuestionPopup onClose={() => setQuestionOpen(false)} />}
        <Popups blocked={questionOpen} />
      </div>
    </div>
  );
};

export default LandingPage;
