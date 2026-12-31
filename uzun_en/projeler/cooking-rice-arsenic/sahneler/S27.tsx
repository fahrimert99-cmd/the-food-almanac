// Sahne 27 — gerçekçi beklenti: iki yöntem de kabaca yarısını uzaklaştırır.
import React from "react";
import { ANTON, AdimAkisi, BaslikBlok, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = eout(ilerle(t, K(1, "roughly"), 0.9));
  const [sc, al] = pop(t, K(1, "roughly"), 0.5);
  const cevre = 2 * Math.PI * 100;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1820])} />
      <Not t={t} bas={K(0, "biggest number")} metin="Not always the biggest number" x={1150} y={140} boyut={40} agirlik={800} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "fair expectation")} satirlar={s.meta.baslik!.satirlar} x={1150} y={270} boyut={116} />
      <Liste t={t} x={1150} y={480} aralik={80} boyut={36} genislik={700} isaret="onay"
        ogeler={[{ bas: K(1, "either"), metin: "Extra water" }, { bas: K(1, "method"), metin: "Parboil + absorb" }]} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(1500 770) scale(${sc})`} opacity={al}>
          <circle r={130} fill={RENK.kagitAcik} />
          <circle r={100} fill="none" stroke={RENK.murekkep} strokeOpacity={0.15} strokeWidth={34} />
          <circle r={100} fill="none" stroke={RENK.koyuYesil} strokeWidth={34} strokeDasharray={`${cevre * 0.5 * p} ${cevre}`} transform="rotate(-90)" />
          <text textAnchor="middle" y={16} style={{ fontFamily: ANTON, fontSize: 46, fill: RENK.koyuYesil }}>≈ HALF</text>
        </g>
      </svg>
      <AdimAkisi t={t} x={520} y={900} boyut={32} numarali={false}
        adimlar={[{ bas: K(2, "practical part"), metin: "PRACTICAL PART", renk: RENK.altin }, { bas: K(2, "exact steps"), metin: "EXACT STEPS", renk: RENK.koyuYesil }]} />
    </>
  );
};

export default S27;
