// Sahne 42 — düzeltmenin sınırı: hafıza, alışkanlık, tek anlık ölçüm. Yumak = birbirine karışan etkenler.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGec = K(1, "Diet") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        {/* üstteki soluk leke örtülür */}
        <div style={{ position: "absolute", left: 1370, top: -60, width: 250, height: 190,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 65%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "differences")} bitis={tGec} capa={[520, 520]} konum={[520, 360]} metin="MANY DIFFERENCES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "adjust")} bitis={tGec} metin="ADJUST FOR MANY," x={90} y={160} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "never all")} bitis={tGec} metin="NEVER ALL" x={90} y={262} boyut={84} renk={RENK.mercan} />
      <Liste t={t} x={90} y={110} aralik={90} boyut={40} isaret="carpi" ogeler={[
        { bas: K(1, "memory"), metin: "Answers rely on memory", renk: RENK.mercan },
        { bas: K(1, "habits"), metin: "Habits change over the years", renk: RENK.mercan },
        { bas: K(2, "single snapshot"), metin: "One snapshot, no change over time", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S42;
