// Sahne 56 — önce doktora danış: koşullar listesi, kreatin ve kan testi uyarısı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "before any blood test"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 40, 1760])}>
        {/* ilaç kutusundaki sahte yazıyı örten yama */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="1213,611 1278,585 1284,612 1221,641" fill="#939f80" stroke="#939f80" strokeWidth={4} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "mention creatine")} capa={[1590, 610]} konum={[1610, 330]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={1000} y={120} aralik={84} boyut={36} isaret="nokta" genislik={520} ogeler={[
        { bas: K(0, "kidney disease"), metin: "KIDNEY DISEASE", renk: RENK.mercan },
        { bas: K(0, "another health condition"), metin: "OTHER CONDITIONS", renk: RENK.mercan },
        { bas: K(0, "medicines"), metin: "MEDICINES", renk: RENK.mercan },
      ]} />
      {/* kan testi uyarısı: kavanozun altında tek hap */}
      <div style={{ position: "absolute", left: 1460, top: 890, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="BEFORE ANY BLOOD TEST" renk={RENK.mercan} boyut={32} />
      </div>
      <BaslikBlok t={t} bas={K(0, "talk with your doctor")} satirlar={["ASK YOUR", "DOCTOR", "FIRST"]} x={76} y={190} boyut={96} />
    </>
  );
};

export default S56;
