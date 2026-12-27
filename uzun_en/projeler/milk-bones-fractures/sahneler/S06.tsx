import React from "react";
import { Baslik, BaslikBlok, Kamera, KaynakEtiketi, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Yeniden yapılanma: eski yama çıkar, yenisi gelir
const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEski = K(0, "removes"), tYeni = K(0, "lays down");
  const halka = (x: number, y: number, bas: number, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5));
    return a > 0 ? <circle cx={x} cy={y} r={90 - 20 * a} fill={renk} fillOpacity={0.22} stroke={renk} strokeWidth={8}
      strokeDasharray="18 12" opacity={a} /> : null;
  };
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {halka(330, 520, tEski, RENK.mercan)}
          {halka(700, 720, tYeni, RENK.yesil)}
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "All through")} satirlar={s.meta.baslik?.satirlar ?? ["ALWAYS", "REBUILDING"]} x={1480} y={220}
        boyut={120} hiza="orta" />
      <Liste t={t} x={1180} y={490} aralik={104} boyut={42} isaret="nokta" ogeler={[
        { bas: tEski, metin: "OLD BONE REMOVED", renk: RENK.mercan },
        { bas: tYeni, metin: "NEW BONE LAID DOWN", renk: RENK.yesil },
      ]} />
      <KaynakEtiketi t={t} bas={K(1, "National")} metin="National Institutes of Health" />
      <Baslik t={t} bas={K(1, "remodeling")} metin="REMODELING" x={1480} y={820} boyut={120} hiza="orta" renk={RENK.altin} />
    </>
  );
};

export default S06;
