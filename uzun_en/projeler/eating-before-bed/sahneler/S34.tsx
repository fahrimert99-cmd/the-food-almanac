// Sahne 34 — gece belirtileri için yatak başını yükseltme; bacak altına takoz.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tYuk = K(0, "raising");
  const p = eout(ilerle(t, tYuk + 0.2, 0.9));
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [0, 80, 1760])}>
        {/* baş ucunda yukarı ok */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: p }}>
          <line x1={80} y1={620} x2={80} y2={620 - 250 * p} stroke={RENK.altin} strokeWidth={16} strokeLinecap="round" />
          <polyline points={`48,${660 - 250 * p} 80,${610 - 250 * p} 112,${660 - 250 * p}`} fill="none" stroke={RENK.altin}
            strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "head of your bed")} capa={[300, 450]} konum={[330, 200]} metin="HEAD END" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Blocks")} capa={[180, 775]} konum={[250, 895]} metin="BLOCKS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "bed legs")} capa={[512, 850]} konum={[870, 895]} metin="UNDER THE LEGS" renk={RENK.yesil} />
      </Kamera>
      <Not t={t} bas={K(0, "nighttime symptoms")} metin="FOR NIGHTTIME SYMPTOMS" x={1820} y={260} hiza="sag" boyut={30}
        renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={tYuk} satirlar={b.satirlar} x={1820} y={390} boyut={120} hiza="sag" />
      <Not t={t} bas={K(1, "one common way")} metin="One common way" x={1820} y={610} hiza="sag" boyut={40} />
    </>
  );
};

export default S34;
