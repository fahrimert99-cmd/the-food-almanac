// 2025 Kore denemesi: parayı kolajen üreticisi ödedi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Madeni paraların üstündeki sahte harfleri örter
const PARA: [number, number][] = [[531, 753], [674, 675], [816, 716]];

const Kisi: React.FC<{ t: number; bas: number; x: number }> = ({ t, bas, x }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <svg width={110} height={130} viewBox="0 0 110 130" style={{ position: "absolute", left: x, top: 420, opacity: al, transform: `scale(${sc})` }}>
      <circle cx={55} cy={38} r={30} fill={RENK.lacivert} />
      <path d="M8 128 C8 66 102 66 102 128 Z" fill={RENK.lacivert} />
    </svg>
  );
};

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tA = K(1, "two of its authors");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {PARA.map(([x, y]) => (
            <g key={x}>
              <ellipse cx={x} cy={y} rx={56} ry={20} fill="#C9C8C2" />
              <ellipse cx={x} cy={y} rx={42} ry={14} fill="none" stroke="#6E6C68" strokeWidth={2} />
            </g>
          ))}
        </svg>
        <Etiket t={t} bas={K(1, "paid for")} capa={[560, 800]} konum={[220, 690]} metin="TRIAL FUNDING" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "made the collagen")} capa={[1380, 640]} konum={[1690, 420]} metin="COLLAGEN MAKER" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "money")} satirlar={["THE MONEY"]} x={70} y={230} boyut={120} />
      <Not t={t} bas={K(1, "2025")} metin="2025 Korean trial" x={74} y={320} boyut={40} agirlik={800} renk={RENK.koyuYesil} />
      <Kisi t={t} bas={tA} x={74} />
      <Kisi t={t} bas={tA + 0.2} x={204} />
      <Not t={t} bas={K(1, "tied to")} metin="2 authors tied to the company or its subsidiary" x={350} y={430} genislik={520} boyut={34} agirlik={800} />
    </>
  );
};

export default S36;
