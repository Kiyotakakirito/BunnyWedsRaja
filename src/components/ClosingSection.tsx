import React from 'react';
import { MagicalAccents } from './MagicalAccents';

const complimentGroups = [
  ['Smt. Tirumella Durgabai,', 'Tirumella Venkat Trinadh & Family'],
  ['Smt. Muddana Varalakshmi,', 'Muddana Satya Sai Kiran & Family'],
  ['Nataraju & Family', 'and Near & Dear'],
];

export const ClosingSection: React.FC = () => (
  <section
    className="closing-section relative overflow-hidden px-4 py-14 md:py-20"
    aria-label="Wedding invitation compliments and family details"
  >
    <MagicalAccents />
    <div className="closing-paper mx-auto">
      <span className="closing-corner closing-corner-tl" aria-hidden="true">❧</span>
      <span className="closing-corner closing-corner-tr" aria-hidden="true">❧</span>
      <span className="closing-corner closing-corner-bl" aria-hidden="true">❧</span>
      <span className="closing-corner closing-corner-br" aria-hidden="true">❧</span>

      <div className="closing-content relative z-10 mx-auto text-center">
        <header className="closing-header">
          <span className="closing-header-rule" aria-hidden="true" />
          <p className="closing-eyebrow section-label">WITH BEST COMPLIMENTS FROM</p>
          <span className="closing-header-rule" aria-hidden="true" />
        </header>

        <div className="closing-compliment-list">
          {complimentGroups.map((group, index) => (
            <React.Fragment key={group[0]}>
              <div className="closing-compliment-group">
                {group.map((line) => <p key={line}>{line}</p>)}
              </div>
              {index < complimentGroups.length - 1 && <span className="closing-group-separator" aria-hidden="true">✦</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="closing-ornamental-rule" aria-hidden="true">
          <span /> <b>✦</b> <span />
        </div>

        <div className="closing-host-block">
          <p className="closing-host-name">Smt. &amp; Sri TIRUMELLA SITARAM DASARADHI (Bannu) A.G.M - HR &amp; Admin, BHANUPRIYA</p>
          <p className="closing-contact">Cell: 9849221999, 8374634600</p>
        </div>

        <div className="closing-ornamental-rule closing-signoff-rule" aria-hidden="true">
          <span /> <b>♡</b> <span />
        </div>

        <footer className="closing-signoff">
          <p>Raja <span aria-label="and">♡</span> Bunny <i>· 18.12.2026</i></p>
          <p className="closing-hashtag">#BunnyWedsRaja</p>
        </footer>
      </div>
    </div>
  </section>
);
