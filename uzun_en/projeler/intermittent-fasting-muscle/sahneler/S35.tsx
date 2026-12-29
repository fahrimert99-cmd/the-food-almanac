// Sahne 35 — yeme penceresi ~4 lb daha fazla kayıp; yazarlar daha uzun araştırma istedi.
import React from "react";
import { Etiket, Kamera, Liste, Ortu, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "The authors");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        {/* saat kadranındaki sahte yazı: akrebin iki yanı */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={675} cy={471} rx={13} ry={19} fill="#EFEBD6" />
          <ellipse cx={716} cy={470} rx={11} ry={20} fill="#F0E9D5" />
        </svg>
        <Etiket t={t} bas={K(0, "eating window")} capa={[470, 520]} renk={RENK.altin} konum={[210, 260]} metin="EATING WINDOW" bitis={t2 + 0.1} />
        <Etiket t={t} bas={K(0, "usual eating")} capa={[1470, 600]} renk={RENK.altin} konum={[1700, 780]} metin="USUAL EATING" bitis={t2 + 0.1} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "roughly four pounds")} vurgu="≈ 4 LB" not="more weight loss" x={1660} y={150}
        genislik={400} boyut={110} bitis={t2 + 0.1} />
      <Ortu a={0.82 * eout(ilerle(t, K(1, "longer research") - 0.45, 0.5))} />
      <Liste t={t} x={500} y={360} aralik={170} boyut={52} genislik={1100} isaret="nokta" ogeler={[
        { bas: K(1, "longer research"), metin: "Longer research is needed", renk: RENK.lacivert },
        { bas: K(1, "who might be at risk"), metin: "Including who might be at risk", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S35;
