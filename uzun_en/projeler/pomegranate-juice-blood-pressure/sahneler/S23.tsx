// Sahne 23 — ACE enzimi: hormon üretimine yardım eder, damarı sıkar, basıncı yükseltir.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSik = K(1, "tightens");
  const a = eout(ilerle(t, tSik, 0.4));
  const it = eout(ilerle(t, tSik + 0.1, 1.2)) * 26;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1880], [40, 30, 1780])}>
        <Etiket t={t} bas={K(1, "blood vessels")} capa={[330, 420]} konum={[330, 190]} metin="BLOOD VESSEL" renk={RENK.mercan} />
        {/* sıkışma okları: damarın üstünden ve altından içeri */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {[560, 820].map((x) => (
            <g key={x} opacity={a} fill="none" stroke={RENK.mercan} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">
              <path d={`M ${x} ${285 + it} v 75 m -28 -30 l 28 30 l 28 -30`} />
              <path d={`M ${x} ${845 - it} v -75 m -28 30 l 28 -30 l 28 30`} />
            </g>
          ))}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "ACE")} satirlar={s.meta.baslik?.satirlar ?? []} x={1560} y={270} boyut={190} hiza="orta"
        renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "angiotensin")} metin="angiotensin converting enzyme" x={1560} y={405} hiza="orta" boyut={38} agirlik={800} genislik={700} />
      <Not t={t} bas={K(0, "angiotensin") + 0.8} metin={s.meta.baslik?.not ?? ""} x={1560} y={470} hiza="orta" boyut={30} genislik={700} />
      <AdimAkisi t={t} x={960} y={900} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "It helps"), metin: "ACE", renk: RENK.koyuYesil },
        { bas: K(1, "hormone"), metin: "HORMONE", renk: RENK.altin },
        { bas: tSik, metin: "TIGHTER VESSELS", renk: RENK.mercan },
        { bas: K(1, "raises pressure"), metin: "HIGHER PRESSURE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S23;
