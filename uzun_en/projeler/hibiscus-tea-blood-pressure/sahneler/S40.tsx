// Sahne 40: BÖLÜM 7 kartı (ilaçlar).
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/41", kirp: [180, 200, 1100, 890] },
        { gorsel: "tam/42", kirp: [700, 300, 1520, 915] },
        { gorsel: "tam/45", kirp: [260, 220, 1140, 880] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex" }}>
        {t >= K(0, "medicine") && (
          <div style={{ opacity: eout(ilerle(t, K(0, "medicine"), 0.4)) }}><Hap metin="TAKE MEDICINE DAILY?" renk={RENK.mercan} boyut={32} /></div>
        )}
      </div>
    </>
  );
};

export default S40;
