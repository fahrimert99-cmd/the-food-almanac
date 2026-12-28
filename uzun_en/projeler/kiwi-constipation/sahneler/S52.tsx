// Sahne 52 — lateks ve polen alerjisi bağlantısı
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "ask your doctor"), 0.6);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* eldivende fazladan parmak var: en soldaki kâğıtla örtülüp kenar yeniden çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M350 262 L448 262 L466 330 L477 400 L481 478 C466 492 449 515 442 548 L405 556 L385 440 L358 330 Z" fill="#f6f6f0" filter="url(#yumusak52)" />
          <defs><filter id="yumusak52" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter></defs>
          <path d="M481 474 C466 490 449 515 442 548" fill="none" stroke="#3d3a33" strokeWidth={4} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={K(0, "Kiwi allergy")} capa={[1400, 760]} konum={[1690, 900]} metin="KIWI ALLERGY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "latex")} capa={[640, 760]} konum={[230, 640]} metin="LATEX" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "pollen")} capa={[1050, 215]} konum={[1540, 190]} metin="POLLEN" renk={RENK.yesil} />
      </Kamera>
      {al > 0 && (
        <div style={{ position: "absolute", left: 950, top: 910, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
          <Hap metin="ASK YOUR DOCTOR FIRST" renk={RENK.koyuYesil} boyut={30} />
        </div>
      )}
    </>
  );
};

export default S52;
