import { useState } from 'react';
import GuidedOnboarding from './GuidedOnboarding';
import ConversationalOnboarding from './ConversationalOnboarding';

function App() {
  const [view, setView] = useState('home');
  const [guidedAnswers, setGuidedAnswers] = useState(null);

  return (
    <div className="main-container">
      <header className="main-header">
        <nav>
          <span style={{cursor:'pointer'}} onClick={()=>setView('home')}>Guided Questionnaire</span>
          <span style={{cursor:'pointer'}} onClick={()=>setView('home')}>Conversational AI</span>
        </nav>
      </header>
      <main>
        {view === 'home' && (
          <>
            <h1>Welcome to<br />Omendon AI Onboarding</h1>
            <p className="subtitle">Choose your preferred path to set up your global expansion strategy. We're here to guide you every step of the way.</p>
            <div className="options">
              <div className="option">
                <div className="icon">&#128221;</div>
                <h2>Guided Questionnaire</h2>
                <p>A structured, step-by-step process to define your expansion goals and market profiles with precision.</p>
                <button onClick={()=>setView('guided')}>Start Guided Onboarding</button>
              </div>
              <div className="option">
                <div className="icon">&#128172;</div>
                <h2>Conversational AI Assistant</h2>
                <p>An interactive chat experience where our AI bot guides you through the process, adapting to your responses.</p>
                <button onClick={()=>setView('conversational')}>Start Conversational Onboarding</button>
              </div>
            </div>
          </>
        )}
        {view === 'guided' && (
          <GuidedOnboarding onComplete={answers => { setGuidedAnswers(answers); setView('guidedDone'); }} />
        )}
        {view === 'guidedDone' && (
          <div className="guided-summary">
            <h2>Thank you for completing the Guided Onboarding!</h2>
            <ul>
              {guidedAnswers && guidedAnswers.map((ans, idx) => (
                <li key={idx}><strong>Step {idx+1}:</strong> {ans}</li>
              ))}
            </ul>
            <button onClick={()=>setView('home')}>Back to Home</button>
          </div>
        )}
        {view === 'conversational' && (
          <ConversationalOnboarding />
        )}
      </main>
      <footer>
        <div className="footer-left">
          <span>Company</span>
          <span>Legal</span>
        </div>
        <div className="footer-right">
          <span>Made with <a href="#">Visily</a></span>
          <span className="social">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Twitter">tw</a>
            <a href="#" aria-label="Facebook">fb</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
