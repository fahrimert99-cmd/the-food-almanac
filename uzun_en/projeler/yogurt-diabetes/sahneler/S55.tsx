// Sahne 55 — yaşam tarzı programı: –58%, 60 yaş üstünde –71%.
import React from "react";
import { BaslikBlok, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (x,y = merkez)
const Pil: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};
const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      {/* alt kenardaki imza pencere dışında */}
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1850], [20, 0, 1790])} />
      <Pil t={t} bas={K(0, "Modest weight loss")} metin="MODEST WEIGHT LOSS" x={1480} y={160} />
      <Pil t={t} bas={K(0, "150")} metin="~150 MIN ACTIVITY A WEEK" x={1480} y={250} />
      <VurguRozet t={t} bas={K(0, "58")} vurgu="–58%" not="diabetes risk" x={1280} y={340} genislik={340} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "71")} vurgu={b.vurgu!} not={b.not} x={1660} y={340} genislik={380} />
      <BaslikBlok t={t} bas={K(0, "people")} satirlar={b.satirlar} x={1480} y={640} boyut={92} hiza="orta" />
      <Pil t={t} bas={K(1, "Yogurt")} metin="YOGURT CAN JOIN, NOT REPLACE" renk={RENK.altin} x={1480} y={880} />
    </>
  );
};

export default S55;
