"use client";

import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import replay from '@/content/rag-walkthrough.json';

const stages = ['Notes found', 'Best note', 'Sent to Gemini'];

export function RagWalkthrough() {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [step, setStep] = useState(0);
  const id = useId();
  const reduced = useReducedMotion();
  const sample = replay.samples[sampleIndex];
  return <section className="rag-walkthrough" aria-label="RAG retrieval walkthrough">
    <h2>How it finds an answer</h2>
    <p>A saved run of the keyword search. The live assistant also searches by meaning.</p>
    <label htmlFor={id}>Pick a question</label>
    <select id={id} value={sampleIndex} onChange={event => { setSampleIndex(Number(event.target.value)); setStep(0); }}>
      {replay.samples.map((item, index) => <option key={item.question} value={index}>{item.question}</option>)}
    </select>
    <ol className="rag-stages">{stages.map((stage, index) => <li key={stage}>
      <button type="button" aria-current={index === step ? 'step' : undefined} onClick={() => setStep(index)}><span>{index + 1}</span>{stage}</button>
    </li>)}</ol>
    <motion.div key={`${sampleIndex}-${step}`} className="rag-stage-content" initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: .18 }} aria-live="polite" aria-atomic="true">
      {step === 0 && <ol className="rag-source-list">{sample.sources.map((source, index) => <li key={source.title}>
        <span>{index + 1}. {source.title}</span>
        <span className="bar" aria-hidden="true"><i style={{ width: `${source.score * 100}%` }} /></span>
        <small>Match score {source.score.toFixed(2)}</small>
      </li>)}</ol>}
      {step === 1 && <div className="rag-evidence"><p><b>{sample.sources[0].title}</b></p><pre>{sample.sources[0].text}</pre></div>}
      {step === 2 && <><p>Gemini gets these notes along with the question, and has to say which ones it used.</p><ul className="rag-source-list">{sample.sources.map(source => <li key={source.title}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul></>}
    </motion.div>
    <div className="rag-controls">
      <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0}>Back</button>
      <button type="button" onClick={() => setStep(step + 1)} disabled={step === stages.length - 1}>Next</button>
    </div>
  </section>;
}
