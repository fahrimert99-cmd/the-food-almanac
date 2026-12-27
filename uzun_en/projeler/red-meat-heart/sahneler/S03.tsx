// Sahne 3 — vaat: hangi değişimler kolesterole yarar, proteini korur.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "cholesterol"), metin: "HELP CHOLESTEROL", renk: RENK.yesil, x: 610 },
    { bas: K(0, "protect"), metin: "PROTECT PROTEIN", renk: RENK.altin, x: 1310 },
  ];
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 15, 1840])} />
      <Baslik t={t} bas={K(0, "which swaps")} metin="WHICH SWAPS?" x={1350} y={190} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(0, "swaps")} ad="ok" x={805} y={680} boyut={120} zemin={RENK.altin} />
      {haplar.map((h) => {
        const [sc, a] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 912, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
            <Hap metin={h.metin} renk={h.renk} boyut={36} />
          </div>
        );
      })}
    </>
  );
};

export default S03;
