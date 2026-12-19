import { Fragment } from 'react';
import { MARQUEE_WORDS } from '../data/site.js';

export default function Marquee() {
  const sequence = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="marquee-wrap">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {sequence.map((word, i) => (
            <Fragment key={i}>
              <span>{word}</span>
              <span>
                <i>✦</i>
              </span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
