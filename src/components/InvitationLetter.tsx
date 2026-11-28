import React from 'react';
import { weddingConfig } from '../config/wedding';
import { GoldDivider } from './Decorative';
import { MagicalAccents } from './MagicalAccents';
import { publicAsset } from '../utils/publicAsset';

export const InvitationLetter: React.FC = () => {
  return (
    <section
      id="invitation"
      className="invitation-section relative py-12 px-3 sm:px-4 md:py-20"
      aria-label="Wedding invitation letter"
    >
      <MagicalAccents />
      <div
        className="invitation-card relative max-w-2xl mx-auto px-7 py-8 sm:px-10 sm:py-10 md:px-16 md:py-12 paper-texture"
        style={{
          backgroundColor: 'var(--bg-paper)',
        }}
      >
        <span className="invitation-floral-corner invitation-floral-corner-tl" aria-hidden="true">❧</span>
        <span className="invitation-floral-corner invitation-floral-corner-tr" aria-hidden="true">❧</span>
        <span className="invitation-floral-corner invitation-floral-corner-bl" aria-hidden="true">❧</span>
        <span className="invitation-floral-corner invitation-floral-corner-br" aria-hidden="true">❧</span>
        <div className="invitation-watermark" aria-hidden="true">
          <img src={publicAsset('sri-pydithalli-ammavari.jpg')} alt="" />
        </div>

        <div className="relative z-10">
        <div className="inv-text text-center mb-5">
          <p className="invitation-mantra font-sans">
            SRIRASTHU · SUBHAMASTHU · AVIGHNAMASTHU
          </p>
        </div>

        <div className="inv-text text-center mb-4 space-y-1.5">
          <p className="font-serif italic" style={{ fontSize: '1rem', lineHeight: 1.5 }}>
            With the divine blessings of {weddingConfig.deity}
          </p>
          <p className="font-serif italic" style={{ fontSize: '1rem', lineHeight: 1.5 }}>
            {weddingConfig.blessings}
          </p>
        </div>

        <div className="inv-text invitation-divider">
          <GoldDivider text="✦" />
        </div>

        <p className="inv-text invitation-host font-serif text-center">
          {weddingConfig.bride.parents}
        </p>

        <div className="inv-text text-center my-5 space-y-2.5">
          <p className="font-serif leading-relaxed" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
            solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our only beloved daughter
          </p>

          <div className="space-y-0.5">
            <p className="invitation-name">{weddingConfig.bride.formalName}</p>
            <p className="invitation-qualification">{weddingConfig.bride.qualification}</p>
          </div>

          <p className="invitation-with font-serif italic">with</p>

          <div className="space-y-0.5">
            <p className="invitation-name">{weddingConfig.groom.formalName}</p>
            <p className="invitation-qualification">{weddingConfig.groom.qualification}</p>
          </div>

          <p className="font-serif leading-relaxed" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
            only son of {weddingConfig.groom.parents}, of Vizianagaram.
          </p>
        </div>

        <div className="inv-text invitation-divider">
          <GoldDivider text="◆ ◆ ◆" />
        </div>

        <p className="inv-text invitation-date section-label text-center">
          {weddingConfig.weddingDateDisplay}
        </p>

        <div className="inv-text text-center mt-6 space-y-1.5">
          <p className="invitation-signoff">With love,</p>
          <p className="invitation-host font-serif">
            Smt. &amp; Sri Dasaradhi (Bannu), Bhanupriya &amp; Family
          </p>
          <p className="invitation-signoff-role">A.G.M. · HR &amp; Admin</p>
        </div>
        </div>
      </div>
    </section>
  );
};
