import React, { useState } from 'react';
import './App.css';

const steps = [
  {
    title: 'Expansion Goals',
    question: 'What are your main goals for global expansion?',
    placeholder: 'Enter your goals...'
  },
  {
    title: 'Market Profiles',
    question: 'Which markets are you interested in?',
    placeholder: 'List countries or regions...'
  },
  {
    title: 'Team Requirements',
    question: 'What talent or team profiles do you need?',
    placeholder: 'Describe required skills, roles...'
  }
];

function GuidedOnboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(Array(steps.length).fill(''));

  const handleChange = (e) => {
    const newAnswers = [...answers];
    newAnswers[step] = e.target.value;
    setAnswers(newAnswers);
  };

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  };

  return (
    <div className="guided-onboarding">
      <h2>{steps[step].title}</h2>
      <p>{steps[step].question}</p>
      <textarea
        value={answers[step]}
        onChange={handleChange}
        placeholder={steps[step].placeholder}
        rows={4}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <button onClick={nextStep}>
        {step < steps.length - 1 ? 'Next' : 'Finish'}
      </button>
    </div>
  );
}

export default GuidedOnboarding;
