// Sahne 37 — 2023 denemesi: 213 yetişkin, birer haftalık yüksek ve düşük sodyum diyeti.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "had high"), metin: "SOME: HIGH PRESSURE", renk: RENK.mercan },
    { bas: K(1, "some did not"), metin: "SOME: NO HIGH PRESSURE", renk: RENK.yesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "high sodium diet")} capa={[520, 470]} konum={[310, 225]} metin="HIGH SODIUM · 1 WEEK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "low sodium diet")} capa={[1330, 750]} konum={[1500, 455]} metin="LOW SODIUM · 1 WEEK" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <VurguRozet t={t} bas={K(0, "213")} vurgu="213" not="adults aged 50 to 75" x={1050} y={120} genislik={380} boyut={120} />
      {haplar.map((h, i) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 1600, top: 170 + i * 90, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
            <Hap metin={h.metin} renk={h.renk} boyut={24} />
          </div>
        );
      })}
    </>
  );
};

export default S37;
