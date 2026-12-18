import Reveal from './Reveal.jsx';
import { flowSteps } from '../data/sample.js';

/** 制作の流れ（STEP1〜6） */
export default function FlowSteps() {
  return (
    <ol className="flow6">
      {flowSteps.map((s, i) => (
        <Reveal as="li" key={s.title} className={`flow6__item${i === 2 ? ' is-key' : ''}`} delay={(i % 3) * 90}>
          <span className="flow6__no">
            STEP<b>{i + 1}</b>
          </span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
