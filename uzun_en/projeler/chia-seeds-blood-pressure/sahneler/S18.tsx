// Sahne 18 — tip 2 diyabetli 42 yetişkin, günde 40 g; yalnızca üst sayı iyileşti; plasebo yoktu.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cipler = [
    { bas: K(1, "top number"), metin: "TOP NUMBER IMPROVED", renk: RENK.yesil, x: 640 },
    { bas: K(1, "nothing else"), metin: "NOTHING ELSE CHANGED", renk: RENK.gri, x: 1280 },
  ];
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1840])}>
        {/* cihazdaki sahte yazıları gövde rengiyle ört */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><filter id="yum18" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="2.5" /></filter></defs>
          <g filter="url(#yum18)">
            <rect x={1387} y={210} width={98} height={33} rx={12} fill="#77797a" transform="rotate(8 1436 227)" />
            <rect x={1164} y={761} width={88} height={34} rx={10} fill="#8b8d8d" transform="rotate(8 1208 778)" />
          </g>
        </svg>
        <Etiket t={t} bas={K(0, "40 grams")} capa={[760, 440]} konum={[175, 330]} metin="CHIA" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "42 adults")} vurgu="42" not="adults, type 2 diabetes" x={185} y={450} genislik={290} boyut={92} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "40 grams")} vurgu="40 g" not="of chia a day" x={185} y={680} genislik={290} boyut={92} />
      {cipler.map((c) => {
        const [sc, al] = pop(t, c.bas, 0.5);
        return (
          <div key={c.metin} style={{ position: "absolute", left: c.x, top: 108, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
            <Hap metin={c.metin} renk={c.renk} boyut={30} />
          </div>
        );
      })}
      {(() => {
        const [sc, al] = pop(t, K(2, "no placebo"), 0.5);
        const [s2, a2] = pop(t, K(2, "people knew"), 0.5);
        return (
          <>
            <div style={{ position: "absolute", left: 1740, top: 400, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
              <Hap metin="NO PLACEBO" renk={RENK.mercan} boyut={30} />
            </div>
            <div style={{ position: "absolute", left: 1740, top: 490, transform: `translateX(-50%) scale(${s2})`, opacity: a2 }}>
              <Hap metin="NOT BLINDED" renk={RENK.mercan} boyut={30} />
            </div>
          </>
        );
      })()}
    </>
  );
};

export default S18;
