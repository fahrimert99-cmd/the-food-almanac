// Sahne 17 — bütün tavuk ve büyük dana parçalarında model büyüme öngörmedi; buz kalıbı benzetmesi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Yavaş eriyen buz kalıbı (şematik, sayı yok)
const Buz: React.FC<{ t: number; bas: number; erime: number }> = ({ t, bas, erime }) => {
  const a = eout(ilerle(t, bas, 0.6));
  if (a <= 0) return null;
  const p = ilerle(t, erime, 4);
  const h = 190 - 50 * p, y = 330 - h;
  return (
    <svg width={460} height={400} style={{ position: "absolute", left: 1330, top: 470, opacity: a }}>
      <ellipse cx={230} cy={332} rx={120 + 80 * p} ry={16 + 12 * p} fill="#A9CBDD" opacity={0.75} />
      <path d={`M 130 ${y} L 185 ${y - 45} L 355 ${y - 45} L 300 ${y} Z`} fill="#E4F2F8" stroke={RENK.lacivert} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M 300 ${y} L 355 ${y - 45} L 355 ${330 - 45} L 300 330 Z`} fill="#A9CBDD" stroke={RENK.lacivert} strokeWidth={4} strokeLinejoin="round" />
      <rect x={130} y={y} width={170} height={h} fill="#CBE3EF" stroke={RENK.lacivert} strokeWidth={4} />
      <path d={`M 150 ${y + 22} L 150 ${y + h * 0.6}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
    </svg>
  );
};

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.25;
  const satirlar = s.meta.baslik?.satirlar ?? ["BIG STAYS", "COLD LONGER"];
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(1, "big frozen mass")} capa={[640, 420]} konum={[640, 135]} metin="BIG FROZEN MASS" renk={RENK.lacivert} boyut={30} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "no growth")} bitis={gecis} vurgu="NO GROWTH" not="predicted by the computer model" x={1550} y={230}
        genislik={560} boyut={96} renk={RENK.koyuYesil} />
      <Liste t={t} x={1290} y={520} aralik={100} boyut={36} isaret="onay" genislik={600} ogeler={[
        { bas: K(0, "whole chickens"), metin: "Whole chickens", bitis: gecis },
        { bas: K(0, "larger portions"), metin: "Larger beef portions", bitis: gecis },
      ]} />
      <BaslikBlok t={t} bas={K(1, "stays cold") - 0.15} satirlar={satirlar} x={1550} y={230} boyut={104} hiza="orta" />
      <Buz t={t} bas={K(1, "block of ice") - 0.15} erime={K(1, "all day")} />
      <Not t={t} bas={K(1, "all day")} metin="like a block of ice: slow to melt" x={1550} y={860} boyut={30} hiza="orta" genislik={600}
          agirlik={800} renk={RENK.lacivert} />
    </>
  );
};

export default S17;
